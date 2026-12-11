<p align="center"><img src="../docs/images/certgen-readme-icon.svg" width="72" height="72" alt=""></p>

<h1 align="center">CertGen Studio V1</h1>

<p align="center">用一张奖状模板套印整份名单。</p>

<p align="center">
  <a href="https://certgen-studio.pages.dev/"><strong>打开旧版 ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="../v2/">V2 指南</a>
  &nbsp;&nbsp;·&nbsp;&nbsp; <a href="../">项目首页</a>
</p>

> [!NOTE]
> V1 停止维护，旧站仍可使用。多模板、自适应排版和逐张独立调整请使用 [V2 工作台](https://keaix7.pages.dev/)。

## 快速开始

1. 选择一张模板图片，或将图片拖入实时预览。
2. 粘贴名单，或导入 TXT、DOCX、XLSX。Excel 读取第一张工作表，建议先将姓名整理成一列。
3. 设置整批共用的字体、字号、颜色和位置。用预览箭头逐张检查。
4. 批量生成后下载。JPG、PNG、WebP 保留模板原尺寸，单张下载图片，多张下载 ZIP。

小帮手支持文字聊天和浏览器语音输入。可使用站点默认连接或自己的 API Key，后者取决于平台是否允许浏览器直连。

## 本地运行

直接打开 [`v1/index.html`](./index.html)。也可在仓库根目录执行以下命令，再打开 [本地工作台](http://127.0.0.1:8000/)。

```sh
python -m http.server 8000 --directory v1
```

Word 与 Excel 解析组件在首次需要时联网加载。纯静态托管可直接部署 `v1/index.html`。

## 旧版部署

<details>
<summary><strong>Cloudflare Pages 设置与环境变量</strong></summary>

| 设置 | 值 |
| :--- | :--- |
| 项目根目录 | `v1` |
| 框架预设 | None |
| 构建命令 | 留空 |
| 构建输出目录 | `.` |

要提供站点默认模型，在 `v1/` 中保留 `functions/api/`，并在对应的部署环境设置变量。

| 变量 | 用途 |
| :--- | :--- |
| `DEFAULT_API_KEY` | 上游 API Key，设为 Secret |
| `DEFAULT_MODEL` | 默认模型 ID |
| `DEFAULT_API_URL` | 模型名前缀未匹配内置路由时使用的可选地址 |

部署后访问 `/api/config`，核对 `available`、`model`，再从小帮手发送消息验证。[Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)

</details>

<details>
<summary><strong>常见问题</strong></summary>

- **导入 Office 文件失败。** 检查解析组件能否联网加载，也可另存为 TXT 后导入。
- **下载前改了排版。** 重新生成可导出最新设置。旧批次按页面提示确认后仍可下载。
- **小帮手无法连接。** 检查平台、模型和 Key。自建站点还需核对部署环境变量。

</details>
