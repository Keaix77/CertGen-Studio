<p align="center">
  <img src="../docs/images/certgen-readme-icon.svg" width="112" height="112" alt="CertGen Studio 图标">
</p>

<h1 align="center">CertGen Studio v2</h1>

<p align="center"><strong>整批统一排版，个别奖状单独调整。</strong></p>

<p align="center">导入名单、逐张校对、按原尺寸批量导出。<br>草稿留在浏览器里，小助手可按需参与排版。</p>

<p align="center">
  <a href="#用途"><img src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-v2%20%E6%8C%81%E7%BB%AD%E7%BB%B4%E6%8A%A4-644B9B?style=flat" alt="版本 · v2 持续维护"></a>
  <a href="#小助手"><img src="https://img.shields.io/badge/%E5%B0%8F%E5%8A%A9%E6%89%8B-%E6%89%B9%E9%87%8F%E5%AF%B9%E9%BD%90-32677A?style=flat" alt="小助手 · 批量对齐"></a>
  <a href="#使用"><img src="https://img.shields.io/badge/%E5%AF%BC%E5%87%BA-%E5%9B%BE%E7%89%87%E4%B8%8E%20ZIP-4D576D?style=flat" alt="导出 · 图片与 ZIP"></a>
</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><strong>打开在线版 ↗</strong></a> &nbsp;·&nbsp; <a href="#本地运行"><strong>本地运行</strong></a> &nbsp;·&nbsp; <a href="#使用"><strong>使用指南</strong></a> &nbsp;·&nbsp; <a href="#部署"><strong>部署</strong></a> &nbsp;·&nbsp; <a href="../"><strong>项目首页</strong></a>
</p>

<br>

## 用途

单张模板可以搭配整份名单，多张模板也可以搭配一个或多个姓名。每个姓名在每张模板上各生成一份奖状。支持自适应排版、单独调整、浏览器草稿、自动分包及可选的小助手。

## 本地运行

在仓库中直接打开本目录的 `index.html`，或在仓库根目录执行：

```sh
cd v2
python -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/`。Python 仅用于启动本地静态服务器。Word 与 Excel 导入组件在首次需要时联网加载。网站默认的聊天接口需要单独部署。

## 使用

1. 上传或拖入一张或多张模板。粘贴名单，或导入 TXT、CSV、DOCX、XLSX。Excel 有多张可见工作表时，可以选名单所在的表。
2. 默认用左右箭头切换姓名。上传多张模板后，可用箭头旁的切换按钮改为切模板。
3. 点击「自适应调整」，软件会尝试沿模板的姓名横线居中，并在文字放不下时逐号缩小字号。批量调整会保留已单独调整的奖状。开启「单独调整」后，自适应只作用于当前奖状。横线不明确时会跳过并记录提示，可手动定位。
4. 拖动姓名、用方向键或 WASD 微调，也可以直接填写原图坐标。已单独调整的奖状会保留独立设置，继续移动它时自动进入单独调整。点击撤销按钮可恢复该张的统一设置。
5. 点「批量生成」，再点「下载」。JPG、PNG、WebP 保持各模板原尺寸。单张直接下载，多张打包为 ZIP，大批次自动分包。多模板的成品按姓名分文件夹。
6. 模板和名单齐备后会保存到当前浏览器的草稿。下次打开时点「恢复编辑」，可恢复模板、名单、排版、聊天和 AI 操作记录。

![CertGen Studio v2 工作区，左侧为名单与排版控件，右侧为奖状预览。](../docs/images/certgen-studio-v2-workspace.webp)

## 小助手

连接支持工作台工具的模型后，可以让小助手切换模板和姓名、执行同一套自适应调整、检查边框或只缩小超界的姓名。也可以指定模板和姓名进行精细修改，再请它生成或发起下载。恢复草稿后，可以请它查找并撤销指定的 AI 改动，例如「撤销上次把第 2 张字号改成 35 的操作，保留颜色和位置」。

模板、名单和编辑草稿在当前浏览器中处理。发送聊天时，当前消息会提交给模型。调用工具后，相关名单、文字参数、历史或操作记录可能随工具结果发送。支持图像的连接可以按需发送单张奖状预览，范围只到奖状本身。「站点默认」经网站后端转发，「使用我的 Key」直接请求所选平台。

## 部署

### 纯静态网站

将本目录的 `index.html` 放到静态站点的根目录。同时保留同目录的 `favicon.png` 与 `apple-touch-icon.png`。奖状预览、生成和下载由浏览器完成。

### Cloudflare Pages

在 Cloudflare Pages 连接仓库，设置框架预设为 None，项目根目录为 `v2`，构建输出目录为 `.`。没有前端构建步骤。保留项目根目录下的 `functions/api/`，供 Pages Functions 路由到 `/api/config`、`/api/chat`。 [Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Functions 目录说明](https://developers.cloudflare.com/pages/functions/get-started/)

要提供站点默认模型，在实际部署使用的 Production 或 Preview 环境配置下列变量。

| 环境变量 | 用途 |
| --- | --- |
| `DEFAULT_API_KEY` | 上游模型的 API Key，设为 Secret |
| `DEFAULT_PROVIDER` | 平台键，例如 `glm`、`deepseek`、`openai` |
| `DEFAULT_MODEL` | 上游的实际模型 ID |
| `CLOUDFLARE_ACCOUNT_ID` | Workers AI 的账户 ID，仅该平台使用 |
| `AZURE_OPENAI_RESOURCE` | Azure OpenAI 的资源名，仅该平台使用 |
| `BEDROCK_REGION` | Amazon Bedrock 的区域，仅该平台使用 |

部署后打开 `/api/config`，核对 `available`、`provider`、`model`。再在小助手连接设置里选「站点默认」，验证连接并发送一条消息。浏览器直连失败时，确认平台是否允许当前网站发起跨域请求。

## 常见问题

- **导入 Office 文件失败。** 确认能加载解析组件，也可以把名单另存为 TXT 后导入。
- **下载前修改了设置。** 可以按当前排版重新生成，也可以点「下载」并确认保留上一批成品。状态显示「已发起下载」时，可以到浏览器下载列表查看保存结果。
- **站点默认模型无法使用。** 先检查 `/api/config` 是否可访问，再核对部署环境、模型 ID 和站点凭证。

