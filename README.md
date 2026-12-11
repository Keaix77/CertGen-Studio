<p align="center"><img src="./docs/images/certgen-readme-icon.svg" width="88" height="88" alt=""></p>

<h1 align="center">CertGen Studio</h1>

<p align="center">在浏览器里排版、预览和批量导出奖状。</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><strong>打开工作台 ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#快速开始">使用指南</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#部署">自建部署</a>
</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><img src="./docs/images/certgen-studio-v2-workspace.webp" width="940" alt="CertGen Studio V2 工作区，左侧编辑校区名单和排版，右侧实时预览荣誉证书。"></a>
</p>

## 从名单到成品

| 导入 | 排版 | 导出 |
| :--- | :--- | :--- |
| 上传模板，粘贴名单，或导入 Excel、CSV、Word、TXT。 | 沿姓名横线居中，长名称按需缩小，个别奖状可单独调整。 | 按模板原尺寸输出 JPG、PNG 或 WebP。多张打包为 ZIP，大批次自动分包。 |

单张模板可以与整份名单组合。上传多张模板时，每个姓名会在每张模板上各生成一份奖状。浏览器会保存草稿，回来后可以接着编辑。

## 选择版本

| 版本 | 适用场景 | 文档 |
| :--- | :--- | :--- |
| **V2 · 当前维护** | 多模板、自适应排版、独立调整与 AI 工具 | [V2 使用与部署](./v2/) |
| **V1 · 历史版本** | 用一张模板套印整份名单，沿用旧版界面 | [V1 使用与部署](./v1/) |

## 本地使用

下载并解压仓库，打开所选版本目录下的 `index.html`。浏览器直接完成排版、生成和下载。Word、Excel 导入组件在首次需要时联网加载。使用站点默认小助手时，按版本手册部署 Cloudflare Pages Functions。[下载项目 ZIP](https://github.com/Keaix77/CertGen-Studio/archive/refs/heads/main.zip)

遇到问题时，可在 Issues 提供版本、浏览器和复现步骤。示例模板和名单请先脱敏。[反馈问题](https://github.com/Keaix77/CertGen-Studio/issues)
