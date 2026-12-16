import { getSiteProvider } from './config.js';

const bodyLimit = 6 * 1024 * 1024;

function failure(status, message, headers = {}) {
  return Response.json({ error: { message } }, {
    status, headers: { 'Cache-Control': 'no-store', ...headers }
  });
}

async function readBody(request) {
  if (!request.body) throw new SyntaxError('请求内容为空');
  if (Number(request.headers.get('Content-Length')) > bodyLimit) throw new RangeError('请求内容过大');
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > bodyLimit) throw new RangeError('请求内容过大');
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

function isChatMessage(message) {
  if (message?.role === 'tool') {
    return typeof message.tool_call_id === 'string' && Boolean(message.tool_call_id) && typeof message.content === 'string';
  }
  if (message?.role === 'assistant' && message.tool_calls != null) {
    return Array.isArray(message.tool_calls) && (message.content == null || typeof message.content === 'string') && message.tool_calls.length > 0 &&
      message.tool_calls.every(call => typeof call?.id === 'string' && Boolean(call.id) && call.type === 'function' &&
        typeof call.function?.name === 'string' && typeof call.function?.arguments === 'string');
  }
  return ['system', 'user', 'assistant'].includes(message?.role) &&
    (typeof message.content === 'string' || (message.role === 'user' && Array.isArray(message.content) &&
      message.content.length > 0 && message.content.length <= 4 &&
      message.content.every(part => (part?.type === 'text' && typeof part.text === 'string') ||
        (part?.type === 'image_url' && typeof part.image_url?.url === 'string'))));
}

function claudeMessageContent(content) {
  if (typeof content === 'string') return content;
  return content.map(part => {
    if (part.type === 'text') return { type: 'text', text: part.text };
    const image = part.image_url.url.match(/^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!image) throw new TypeError('Claude 不支持这张预览图的输入格式');
    return { type: 'image', source: { type: 'base64', media_type: image[1], data: image[2] } };
  });
}

function claudeAssistantBlocks(message) {
  if (message.claude_content?.length) return message.claude_content;
  const blocks = message.content ? [{ type: 'text', text: message.content }] : [];
  for (const call of message.tool_calls) {
    let input;
    try { input = JSON.parse(call.function.arguments); } catch {}
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      throw new TypeError('工具调用参数必须是 JSON 对象');
    }
    blocks.push({ type: 'tool_use', id: call.id, name: call.function.name, input });
  }
  return blocks;
}

function upstreamRequest(site, messages, maxTokens, env, tools) {
  const headers = { 'Content-Type': 'application/json' };
  const { provider, key, model } = site;
  if (provider === 'claude') {
    headers['x-api-key'] = key;
    headers['anthropic-version'] = '2023-06-01';
    if (env.ANTHROPIC_WORKSPACE_ID) headers['anthropic-workspace-id'] = String(env.ANTHROPIC_WORKSPACE_ID);
    const body = { model, max_tokens: maxTokens, messages: [] };
    const system = messages.filter(message => message.role === 'system').map(message => message.content).join('\n');
    if (system) body.system = system;
    if (tools) body.tools = tools.map(({ function: tool }) => ({
      name: tool.name, description: tool.description, input_schema: tool.parameters
    }));
    for (const message of messages.filter(message => message.role !== 'system')) {
      if (message.role === 'tool') {
        const block = { type: 'tool_result', tool_use_id: message.tool_call_id, content: message.content };
        const last = body.messages.at(-1);
        if (last?.role === 'user' && last.content?.[0]?.type === 'tool_result') last.content.push(block);
        else body.messages.push({ role: 'user', content: [block] });
      } else {
        const content = message.tool_calls ? claudeAssistantBlocks(message) : claudeMessageContent(message.content);
        body.messages.push({ role: message.role, content });
      }
    }
    return { headers, body };
  }
  if (provider === 'azure' || provider === 'mimo') headers['api-key'] = key;
  else headers.Authorization = 'Bearer ' + key;
  const body = { model, messages, max_tokens: maxTokens };
  if (tools) body.tools = tools;
  body.messages = messages.map(({ claude_content, ...message }) => message);
  const connectionCheck = messages.length === 1 && messages[0].role === 'user' &&
    messages[0].content === 'Reply OK.' && maxTokens <= 256;
  const groqThinking = provider === 'groq' && /^openai\/gpt-oss-/.test(model);
  const openAICompletion = provider === 'openai' && /^(?:o[134](?:-|$)|gpt-[56](?:[.-]|$))/i.test(model);
  if (openAICompletion || groqThinking || provider === 'mimo' || provider === 'azure' || provider === 'cerebras') {
    delete body.max_tokens;
    body.max_completion_tokens = maxTokens;
  }
  if (groqThinking && connectionCheck) body.reasoning_effort = 'low';
  if (provider === 'minimax' && /^MiniMax-M3/i.test(model)) body.reasoning_split = true;
  if (connectionCheck && ((provider === 'deepseek' && /^deepseek-(?:flash|v[4-9])/i.test(model)) ||
      (provider === 'mimo' && /^mimo-v2\.6-/i.test(model)))) {
    body.thinking = { type: 'disabled' };
  }
  return { headers, body };
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return failure(405, '仅支持 POST 请求', { Allow: 'POST' });
  const site = getSiteProvider(env);
  if (!site) return failure(503, '站点尚未配置聊天服务');
  let data;
  try {
    data = await readBody(request);
  } catch (error) {
    return error instanceof RangeError ? failure(413, error.message) : failure(400, '请求格式错误');
  }
  if (!Array.isArray(data?.messages) || !data.messages.length || data.messages.length > 96 ||
      !data.messages.every(isChatMessage) || !data.messages.some(message => message.role === 'user')) {
    return failure(400, '消息格式错误');
  }
  const tools = data.tools;
  if (tools !== undefined && (!Array.isArray(tools) || tools.length !== 1 ||
      tools[0]?.type !== 'function' || tools[0].function?.name !== 'certgen_workspace' ||
      typeof tools[0].function.description !== 'string' || tools[0].function.parameters?.type !== 'object')) {
    return failure(400, '工具格式错误');
  }
  const requested = data.max_completion_tokens ?? data.max_tokens;
  const maxTokens = Number.isInteger(requested) ? Math.max(1, Math.min(4096, requested)) : 1800;
  const messages = data.messages.map(message => {
    const { role, content, tool_call_id, tool_calls, reasoning_content, claude_content } = message;
    if (role === 'tool') return { role, content, tool_call_id };
    if (role === 'assistant' && tool_calls) {
      return { role, content: content ?? null, tool_calls,
        ...(typeof reasoning_content === 'string' && { reasoning_content }),
        ...(Array.isArray(claude_content) && claude_content.every(block =>
          ['text', 'tool_use', 'thinking', 'redacted_thinking'].includes(block?.type)) && { claude_content })
      };
    }
    return { role, content };
  });
  let upstream;
  try {
    upstream = upstreamRequest(site, messages, maxTokens, env, tools);
  } catch (error) {
    return failure(415, error.message);
  }
  const timeout = AbortSignal.timeout(40000);
  try {
    const response = await fetch(site.url, {
      method: 'POST', headers: upstream.headers, body: JSON.stringify(upstream.body),
      redirect: 'manual', signal: timeout
    });
    if (response.status >= 300 && response.status < 400) {
      if (response.body) response.body.cancel().catch(() => {});
      return failure(502, '上游模型接口返回了重定向');
    }
    if (site.provider === 'claude' && response.ok) {
      let data;
      try {
        data = await response.json();
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        return failure(502, '模型回复格式有误');
      }
      if (!Array.isArray(data?.content)) return failure(502, '模型回复格式有误');
      const content = data.content.filter(part => part?.type === 'text' && typeof part.text === 'string')
        .map(part => part.text).join('\n');
      const uses = data.content.filter(part => part?.type === 'tool_use');
      if (uses.some(part => typeof part.id !== 'string' || !part.id || typeof part.name !== 'string' ||
          !part.name || !part.input || typeof part.input !== 'object' || Array.isArray(part.input))) {
        return failure(502, '模型返回的工具调用不完整');
      }
      const calls = uses.map(part => ({
        id: part.id, type: 'function', function: { name: part.name, arguments: JSON.stringify(part.input) }
      }));
      return Response.json({ choices: [{
        message: data.stop_reason === 'refusal' ? { refusal: content } : calls.length
          ? { content, tool_calls: calls, claude_content: data.content } : { content },
        finish_reason: data.stop_reason === 'max_tokens' ? 'length' : (data.stop_reason === 'refusal' ? 'refusal' : 'stop')
      }] }, { headers: { 'Cache-Control': 'no-store' } });
    }
    const headers = new Headers({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    for (const name of ['Content-Type', 'Retry-After']) {
      const value = response.headers.get(name);
      if (value) headers.set(name, value);
    }
    if (/^(?:text\/html|application\/xhtml\+xml)\b/i.test(headers.get('Content-Type') || '')) {
      if (response.body) response.body.cancel().catch(() => {});
      return failure(response.ok ? 502 : response.status, '模型接口返回了网页，请检查接口地址或服务状态', {
        ...(headers.has('Retry-After') && { 'Retry-After': headers.get('Retry-After') })
      });
    }
    return new Response(response.body, { status: response.status, headers });
  } catch (error) {
    if (timeout.aborted || error?.name === 'TimeoutError') return failure(504, '上游模型响应超时');
    return failure(502, '暂时无法连接上游模型');
  }
}
