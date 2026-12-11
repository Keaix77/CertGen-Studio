<p align="center">
  <img src="./docs/images/certgen-readme-icon.svg" width="112" height="112" alt="CertGen Studio 图标">
</p>

<h1 align="center">CertGen Studio</h1>

<p align="center"><strong>单张或多张模板，搭配一份名单批量制作奖状。</strong></p>

<p align="center">自适应调整可沿姓名横线居中，长名称放不下时按需缩小字号。<br>也可逐张微调，成品按各模板的原尺寸导出。</p>

<p align="center">
  <a href="./v2/"><img src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-v2%20%E6%8C%81%E7%BB%AD%E7%BB%B4%E6%8A%A4-644B9B?style=flat" alt="版本 · v2 持续维护"></a>
  <a href="#本地运行与部署"><img src="https://img.shields.io/badge/%E8%BF%90%E8%A1%8C-%E6%B5%8F%E8%A7%88%E5%99%A8-32677A?style=flat" alt="运行 · 浏览器"></a>
  <a href="#批量制作"><img src="https://img.shields.io/badge/%E5%AF%BC%E5%87%BA-%E5%9B%BE%E7%89%87%E4%B8%8E%20ZIP-4D576D?style=flat" alt="导出 · 图片与 ZIP"></a>
</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><strong>打开在线版 ↗</strong></a> &nbsp;·&nbsp; <a href="#批量制作"><strong>批量制作</strong></a> &nbsp;·&nbsp; <a href="#本地运行与部署"><strong>本地运行与部署</strong></a> &nbsp;·&nbsp; <a href="#版本与文档"><strong>版本手册</strong></a>
</p>

<br>

## 工作区预览

<p align="center">
  <img src="./docs/images/certgen-studio-v2-workspace.webp" width="900" alt="CertGen Studio v2 工作区。左侧是名单与排版控件，右侧是长校名已居中的奖状预览。">
</p>

<p align="center"><sub>阅读活动奖状 · 共用一张模板 · 第二张长校名可单独微调</sub></p>

## 批量制作

| 导入 | 排版 | 导出 |
| :--- | :--- | :--- |
| 上传或拖入一张或多张底图，再导入 Excel、CSV、Word、TXT，或直接粘贴名单。 | 每个姓名在每张模板上各生成一份。左右键可切换姓名或模板，个别奖状可单独调整。 | JPG、PNG、WebP 保持各模板原尺寸，多张自动打包，大批次自动分包。 |

名单、模板和排版会保存为浏览器草稿。下次点「恢复编辑」，可以接着检查逐张排版，也可以继续上次的小助手对话。

## 小助手

连接支持工作台工具的模型后，小助手可以切换模板、执行自适应调整、检查文字是否碰到边框，也可以只改指定奖状。核对排版后，可继续请它生成或发起下载。

> 全部自适应调整一下，再把第三张模板上的张三往上移 5 像素。

## 本地运行与部署

下载仓库后，打开所选版本目录下的 `index.html` 即可使用基本功能，无需安装依赖。也可以在版本目录下启动本地 HTTP 服务。

自建网站时，以相应版本目录为入口部署静态页面。要让访客使用站点默认的小助手，再按该版本手册配置 Cloudflare Pages Functions。

## 版本与文档

| 版本 | 在线使用 | 手册 |
| --- | --- | --- |
| **v2** · 持续维护 | [打开新版 ↗](https://keaix7.pages.dev/) | [安装、使用与部署](./v2/) |
| **v1** · 停止维护，仍可使用 | [打开旧版 ↗](https://certgen-studio.pages.dev/) | [旧版使用与部署](./v1/) |
