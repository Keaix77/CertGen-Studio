<p align="center">
  <img src="../docs/images/certgen-readme-icon.svg" width="112" height="112" alt="CertGen Studio 图标">
</p>

<h1 align="center">CertGen Studio v1</h1>

<p align="center"><strong>给整份名单做一批奖状。</strong></p>

<p align="center">同一张模板套用统一排版，逐张预览后导出图片或 ZIP。<br>这是初代版本，旧站仍可在线使用。</p>

<p align="center">
  <a href="#用途"><img src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-v1%20%E5%81%9C%E6%AD%A2%E7%BB%B4%E6%8A%A4-4D576D?style=flat" alt="版本 · v1 停止维护"></a>
  <a href="#本地运行"><img src="https://img.shields.io/badge/%E8%BF%90%E8%A1%8C-%E6%B5%8F%E8%A7%88%E5%99%A8-32677A?style=flat" alt="运行 · 浏览器"></a>
  <a href="#使用"><img src="https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD-%E5%9B%BE%E7%89%87%E4%B8%8E%20ZIP-4D576D?style=flat" alt="下载 · 图片与 ZIP"></a>
</p>

<p align="center">
  <a href="https://certgen-studio.pages.dev/"><strong>打开旧版 ↗</strong></a> &nbsp;·&nbsp; <a href="#本地运行"><strong>本地运行</strong></a> &nbsp;·&nbsp; <a href="#使用"><strong>使用指南</strong></a> &nbsp;·&nbsp; <a href="#部署"><strong>部署</strong></a> &nbsp;·&nbsp; <a href="../"><strong>项目首页</strong></a>
</p>

<br>

## 用途

第一代 CertGen Studio。用同一张模板批量制作奖状和证书，每张换一个名称，字体、字号和位置在整批共用。v1 已停止维护，旧版站点仍可使用。

## 本地运行

在仓库中直接打开本目录的 `index.html`，或在仓库根目录执行：

```sh
cd v1
python -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/`。Python 仅用于启动本地静态服务器。Word 与 Excel 导入组件在首次需要时联网加载。网站默认的聊天接口需要单独部署。

## 使用

1. 选择一张图片作为模板，也可以拖进实时预览。
2. 粘贴名单，或导入 TXT、DOCX、XLSX。Excel 使用第一张工作表，建议先把名单整理成一列。
3. 设置字体、字号、颜色和位置，使用预览箭头检查各张成品。
4. 点「批量生成」，完成后点「下载」。单张下载图片，多张下载 ZIP。支持 JPG、PNG、WebP，按模板原尺寸生成。

小帮手支持文字聊天及浏览器语音输入，可使用站点默认连接或填写平台 API Key。自带 Key 的连接取决于平台是否允许浏览器直连。

## 部署

### 纯静态网站

将本目录的 `index.html` 放到静态站点的根目录。奖状预览、生成和下载由浏览器完成。

### Cloudflare Pages

在 Cloudflare Pages 连接仓库，设置框架预设为 None，项目根目录为 `v1`，构建输出目录为 `.`。没有前端构建步骤。保留项目根目录下的 `functions/api/`，供 Pages Functions 路由到 `/api/config`、`/api/chat`。 [Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Functions 目录说明](https://developers.cloudflare.com/pages/functions/get-started/)

要提供站点默认模型，在实际部署使用的 Production 或 Preview 环境配置下列变量。

| 环境变量 | 用途 |
| --- | --- |
| `DEFAULT_API_KEY` | 上游模型的 API Key，设为 Secret |
| `DEFAULT_MODEL` | 默认模型 ID |
| `DEFAULT_API_URL` | 可选。用于模型名前缀没有命中内置路由时 |

v1 按模型名称前缀识别上游平台。部署后打开 `/api/config` 检查 `available` 和 `model`，再从小帮手发送一条消息验证。

## 常见问题

- **导入 Office 文件失败。** 确认能加载解析组件，也可以把名单另存为 TXT 后导入。
- **下载前修改了设置。** 按当前排版重新生成，再点「下载」。
- **站点默认模型无法使用。** 先检查 `/api/config` 是否可访问，再核对部署环境、模型 ID 和站点凭证。

