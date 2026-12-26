<p align="center"><img src="./docs/images/certgen-readme-icon.svg" width="88" height="88" alt=""></p>

<h1 align="center">CertGen Studio</h1>

<p align="center"><strong>批量奖状与证书工作台</strong></p>

<p align="center">一份名单套用多张模板，姓名或单位名称沿横线自动居中，逐张校对后按原尺寸导出。</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><strong>打开工作台 ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#快速开始">使用指南</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#排版范围">排版与键盘操作</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#小助手">小助手</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="./v2/#部署">自建部署</a>
</p>

<p align="center">
  <a href="https://keaix7.pages.dev/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./docs/images/certgen-studio-v2-workspace.webp">
      <img src="./docs/images/certgen-studio-v2-workspace-light.webp" width="940" alt="CertGen Studio V2 实际操作界面，左侧为三条演示名单和排版设置，右侧为荣誉证书及预览工具栏。">
    </picture>
  </a>
</p>

## 从名单到成品

| 导入 | 排版 | 导出 |
| :--- | :--- | :--- |
| 粘贴名单或导入 Excel、CSV、Word、TXT。Excel 支持多选工作表和数据列。 | 姓名、班级或学校名称沿横线居中，长名称按需缩小，个别奖状可单独调整。 | 按模板原尺寸输出 JPG、PNG 或 WebP。超过 5000 条记录自动分批生成，ZIP 按需分包。 |

**两张模板 × 三条记录 = 六张奖状。** 同名记录会分别生成，导出时自动给重名的文件或文件夹加上编号。生成中断时，可在当前页面[下载已保存的分包](./v2/#下载与草稿)。

合并多张 Excel 工作表时，V2 按列号读取数据。如果姓名或单位名称在不同表中位于不同列，请根据提示核对选列。草稿保存在当前浏览器中，重新打开后可以继续编辑。

使用透明模板时，V2 的 JPG 预览和导出均采用白底。需要保留透明背景时，建议选择 PNG。

## 选择版本

| 版本 | 适用场景 | 文档 |
| :--- | :--- | :--- |
| **V2 · 当前维护** | 多模板、多表多列导入、自适应排版、单独调整与 AI 工具 | [V2 使用与部署](./v2/) |
| **V1 · 历史版本** | 用一张模板套印整份名单，沿用旧版界面 | [V1 使用与部署](./v1/) |

## 本地使用

下载并解压仓库，打开所选版本目录下的 `index.html`。浏览器直接完成排版、生成和下载。Word、Excel 导入组件在首次需要时联网加载。使用站点默认小助手时，按版本手册部署 Cloudflare Pages Functions。[下载项目 ZIP](https://github.com/Keaix77/CertGen-Studio/archive/refs/heads/main.zip)

遇到问题时，可在 Issues 提供版本、浏览器和复现步骤。示例模板和名单请先脱敏。[反馈问题](https://github.com/Keaix77/CertGen-Studio/issues)
