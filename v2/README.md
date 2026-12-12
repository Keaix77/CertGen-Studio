<p align="center"><img src="../docs/images/certgen-readme-icon.svg" width="72" height="72" alt=""></p>

<h1 align="center">CertGen Studio V2</h1>

<p align="center">多模板批量排版、自适应居中与原尺寸导出</p>

<p align="center">
  <a href="https://keaix7.pages.dev/"><strong>打开工作台 ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="#快速开始">快速开始</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="#部署">部署</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="../">项目首页</a>
</p>

## 快速开始

1. **准备模板和名单。** 上传或拖入一张或多张奖状图片，再粘贴名单，或导入 TXT、CSV、DOCX、XLSX。Excel 有多张可见工作表时，可以选择一张。
2. **排版并校对。** 左右箭头默认翻姓名，上传多张模板后可切换为翻模板。点击「自适应调整」，软件会尝试找到姓名横线并居中，放不下时逐号缩小。横线不明确时会跳过并提示。
3. **生成并下载。** 单张直接下载图片，多张打包成 ZIP。多模板结果按姓名分文件夹，大批次自动分包。JPG、PNG、WebP 均保留各模板的原始分辨率。

> [!TIP]
> 两张模板和三个姓名会生成六张奖状。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../docs/images/certgen-studio-v2-workspace.webp">
    <img src="../docs/images/certgen-studio-v2-workspace-light.webp" width="940" alt="V2 实际工作区，左侧为演示名单与坐标设置，右侧为证书预览及模板和姓名切换工具栏。">
  </picture>
</p>

## 排版范围

| 操作 | 作用范围 |
| :--- | :--- |
| 统一调整 | 修改位置或文字样式时，当前奖状恢复统一，其他已单独调整的奖状保留原设置。 |
| 单独调整 | 只改当前奖状。切换姓名或模板后再回来，有独立设置的奖状会自动开启「单独调整」。 |
| 自适应调整 | 开启「单独调整」时只处理当前奖状。关闭后批量处理，当前奖状自适应成功后恢复统一，其他独立奖状保持原样。 |
| 预览区撤销 | 立即清除当前奖状的独立设置，同时关闭「单独调整」。 |

关闭「单独调整」后，如果撤销键仍可用，说明本张的独立设置还在。此时可以翻页检查，或重新开启「单独调整」继续微调。

可以直接拖动姓名，也可用方向键、`WASD` 或 X／Y 坐标微调。统一移动时，只改 X 会保留各模板原有的 Y，只改 Y 也会保留各模板原有的 X。

## 下载与草稿

- **下载上一批。** 生成后如果改过排版，可以重新生成，也可以确认下载上一批成品。
- **恢复编辑。** 模板与名单齐备后，浏览器会保存草稿。重新打开时可恢复模板、名单、排版、聊天与 AI 操作记录。草稿存于当前浏览器，清理站点数据会一同清除。

## 小助手

连接支持工作台工具的模型后，可以请它切换模板或姓名、自适应调整、检查边框、调整指定奖状、撤销 AI 改动及发起生成和下载。

> 全部自适应调整，再把第三张模板上的张三往上移 5 像素。

工作台在浏览器里处理模板和名单。使用小助手时，聊天和工具所需的名单、排版或预览数据可能提交给模型。「站点默认」经网站后端转发，「使用我的 Key」由浏览器直接请求所选平台。

## 本地运行

直接打开 [`v2/index.html`](./index.html)。也可在仓库根目录执行以下命令，再打开 [本地工作台](http://127.0.0.1:8000/)。

```sh
python -m http.server 8000 --directory v2
```

Python 用于启动这条命令里的静态服务器。Word 与 Excel 解析组件在首次需要时联网加载。

## 部署

纯静态托管时，将 `v2/` 内的 `index.html`、`favicon.png` 和 `apple-touch-icon.png` 一起部署。使用站点默认小助手时，按下面的方式保留 `v2/functions/api/`。

<details>
<summary><strong>Cloudflare Pages 设置与环境变量</strong></summary>

| 设置 | 值 |
| :--- | :--- |
| 项目根目录 | `v2` |
| 框架预设 | None |
| 构建命令 | 留空 |
| 构建输出目录 | `.` |

在实际部署使用的 Production 或 Preview 环境配置变量。

| 变量 | 用途 |
| :--- | :--- |
| `DEFAULT_API_KEY` | 上游 API Key，设为 Secret |
| `DEFAULT_MODEL` | 上游模型 ID |
| `DEFAULT_PROVIDER` | 平台键，如 `glm`、`deepseek`、`openai` |
| `CLOUDFLARE_ACCOUNT_ID` | Workers AI 账户 ID，仅该平台使用 |
| `AZURE_OPENAI_RESOURCE` | Azure OpenAI 资源名，仅该平台使用 |
| `BEDROCK_REGION` | Amazon Bedrock 区域，仅该平台使用 |

部署后访问 `/api/config`，核对 `available`、`provider`、`model`，再在小助手里选「站点默认」测试连接。[Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)

</details>

<details>
<summary><strong>常见问题</strong></summary>

- **Word 或 Excel 无法导入。** 检查网络，或把名单另存为 TXT、CSV。
- **下载分包时只收到一部分。** 查看浏览器下载列表，检查站点的多文件下载权限。
- **小助手无法连接。** 先检查 `/api/config` 和部署环境变量。使用个人 Key 时，也要确认平台允许浏览器直连。

</details>
