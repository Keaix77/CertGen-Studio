<p align="center">
  <img src="./v2/apple-touch-icon.png" width="72" height="72" alt="CertGen Studio 图标">
</p>

<h1 align="center">CertGen Studio</h1>

<p align="center"><strong>一张模板，一份名单，做出一批奖状。</strong><br>统一排版、逐张微调，按模板原尺寸导出。</p>

<p align="center">
  <a href="./v2/"><img alt="版本 v2 持续维护" src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-v2%20%E6%8C%81%E7%BB%AD%E7%BB%B4%E6%8A%A4-6D4CA0?style=flat-square"></a>
  <a href="#批量制作"><img alt="排版 统一与单张" src="https://img.shields.io/badge/%E6%8E%92%E7%89%88-%E7%BB%9F%E4%B8%80%E4%B8%8E%E5%8D%95%E5%BC%A0-2F6872?style=flat-square"></a>
  <a href="#小助手"><img alt="小助手 批量对齐" src="https://img.shields.io/badge/%E5%B0%8F%E5%8A%A9%E6%89%8B-%E6%89%B9%E9%87%8F%E5%AF%B9%E9%BD%90-4B5874?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://keaix7.pages.dev/">打开在线版 ↗</a> &nbsp;·&nbsp; <a href="#批量制作">快速上手</a> &nbsp;·&nbsp; <a href="#本地运行与部署">本地运行与部署</a> &nbsp;·&nbsp; <a href="#版本与文档">版本手册</a>
</p>

---

## 工作区预览

<p align="center">
  <img src="./docs/images/certgen-studio-v2-workspace.webp" width="900" alt="CertGen Studio v2 工作区。左侧是名单与排版控件，右侧是长校名已居中的奖状预览。">
</p>

<p align="center"><sub>阅读活动奖状 · 共用一张模板 · 第二张长校名可单独微调</sub></p>

## 批量制作

| 导入 | 排版 | 导出 |
| :--- | :--- | :--- |
| 上传一张底图，再导入 Excel、CSV、Word、TXT，或直接粘贴名单。 | 一套字体和位置用于整批，翻到例外的那张再单独调整。 | JPG、PNG、WebP 保持原尺寸，多张自动打包，大批次自动分包。 |

名单、模板和排版存进浏览器草稿。下次恢复时，单张调过的字号和位置也一起回来。

## 小助手

连接支持工具调用的模型后，小助手可以查找姓名横线、对齐整批文字，也可以只改指定奖状的字号、颜色或位置。看完预览，可继续请它生成或发起下载。

> 找到姓名横线，把整批名称放到横线上方居中。保持字号，告诉我哪些名称超出了横线。

## 本地运行与部署

下载仓库后，打开所选版本目录下的 `index.html` 即可使用基本功能，无需安装依赖。也可以在版本目录下启动本地 HTTP 服务。

自建网站时，以相应版本目录为入口部署静态页面。要让访客使用站点默认的小助手，再按该版本手册配置 Cloudflare Pages Functions。

## 版本与文档

| 版本 | 在线使用 | 手册 |
| --- | --- | --- |
| **v2** · 持续维护 | [打开新版 ↗](https://keaix7.pages.dev/) | [安装、使用与部署](./v2/) |
| **v1** · 停止维护，仍可使用 | [打开旧版 ↗](https://certgen-studio.pages.dev/) | [旧版使用与部署](./v1/) |
