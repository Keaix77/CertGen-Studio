# CertGen Studio v2

用同一张模板批量制作奖状和证书。编辑、预览、草稿和图片生成都在浏览器里完成。小助手可按需连接模型，读取工作区并执行排版或导出操作。

[打开在线版 ↗](https://keaix7.pages.dev/) · [返回项目首页](../)

[开始使用](#开始使用) · [界面与操作](#界面与操作) · [实现参考](#实现参考) · [部署](#部署) · [重建验收](#重建验收)

## 开始使用

1. 点「选择图片」，或把一张模板拖进实时预览区。
2. 在名单框里每行写一个名称，或点「导入名单」读取 TXT、CSV、DOCX、XLSX。Excel 有多张可见工作表时，选择实际存放名单的表。
3. 设置字体、字号、颜色和位置。用预览上方的箭头翻页。若只改第二张，先翻到第二张，再开启「单独调整」。
4. 选好输出格式和质量，点「批量生成」，然后点「下载」。单张是图片，多张是 ZIP。达到分包条件时，一次点击会依次发起各包的下载请求。
5. 下次打开时，如果有可用草稿，数据源上方会出现「恢复上次编辑？」。选择「恢复编辑」或「丢弃草稿」。

试用名单可直接粘贴到编辑框。

```text
松风校区
青岚市望川区云桥实验学校
栖禾书院校区
```

![v2 工作区，左侧是名单、文字与导出设置，右侧是已经排好长校名的奖状。](../docs/images/certgen-studio-v2-workspace.webp)

接通小助手后，可以试一句「找到模板上的姓名横线，把所有名称放到横线上方居中。保持字号，并告诉我哪些名称超出了横线。」无图像输入能力的模型仍能通过横线扫描和字体测量工具处理这类请求。

## 界面与操作

### 页面结构与响应式

| 区域 | 内容 | 行为 |
| --- | --- | --- |
| 项目与主题 | 项目名、五种主题、深浅模式 | 修改主题后立即应用，刷新保留 |
| 数据源 | 草稿提示、模板按钮、名单框、导入入口 | 加载失败保留已经成功载入的内容 |
| 文字样式 | 字体、加粗、斜体、字号、颜色、X/Y | 控件显示当前编辑范围，画布显示该张的实际结果 |
| 导出设置 | 格式、质量、生成、下载、当前状态 | PNG 不用有损质量参数。更改设置后可确认下载上一批 |
| 运行日志 | 时间、状态和记录 | 正文内滚动独立于外页。时间和状态灯给出首行定位，详细内容允许换行 |
| 实时预览 | 画布、翻页、单独调整、重置、分辨率 | 显示原图分辨率。窄屏保留数字和翻页箭头 |
| 小助手 | 浮动气泡、对话、连接设置 | 只读查询留在聊天窗口。开始修改时收起窗口并点亮流光，执行后回到聊天查看结果 |

桌面用左侧控制列、右侧预览。布局在 1024 CSS px 及以下转为纵向，预览在前。600 px 及以下收紧尺寸，420 px 及以下草稿提示换行，375 px 及以下进一步压缩窄屏控件。触摸区域按指针能力处理，避免用窗口宽度推断所有设备能力。名单框保留原生选字和光标定位，运行日志内容区吸收触摸滚动。桌面菜单、日志和聊天可用滚轮和拖动，名单框用滚轮及原生文本交互。粗指针保留原生文本选择和触摸滚动。

### 颜色、尺寸与反馈

界面使用系统无衬线字体栈和内联 SVG 图标。顺序为 Apple 系统字体、Segoe UI、Roboto、Helvetica Neue、Arial、Noto Sans SC、PingFang SC、Microsoft YaHei、sans-serif。卡片、预览和菜单取主题色变量，状态用文字与状态灯共同表达。深色主题的选中项有更明显的主题底色，小标题保持弱层级。按钮瞬态回弹和选中态分开，操作耗时状态由进度和文案负责。

<details>
<summary>展开主题色与尺寸基准</summary>

| 主题 | 页底／卡片／下沉 | 主字／次字／弱字 | 强调／悬停 |
| --- | --- | --- | --- |
| `light` | `#e9f0f5` / `#f8fbfd` / `#dfe8ef` | `#233343` / `#455d70` / `#586e80` | `#38648e` / `#285477` |
| `dark` | `#141c25` / `#202c39` / `#17222e` | `#eaf1f7` / `#b8c8d7` / `#9baec1` | `#8eb3da` / `#aeccea` |
| `light-pink` | `#f3e8ea` / `#fbf7f8` / `#eddee3` | `#392d36` / `#624d59` / `#755e6b` | `#9b4f6c` / `#803b58` |
| `dark-pink` | `#241b23` / `#332630` / `#291e28` | `#f5eaf1` / `#dcc5d0` / `#bda6b4` | `#dda3b9` / `#eabacb` |
| `light-green` | `#e7f0ea` / `#f7fbf8` / `#dcebe1` | `#253831` / `#445e53` / `#546d62` | `#317259` / `#255d47` |
| `dark-green` | `#15241e` / `#21342b` / `#1a2a23` | `#eaf5ee` / `#bcd3c6` / `#9ebcaf` | `#8ec5a7` / `#b1d9bf` |
| `light-yellow` | `#f3ebdb` / `#fcf8ef` / `#ebe1cc` | `#392f23` / `#655540` / `#75644d` | `#89632c` / `#735022` |
| `dark-yellow` | `#251f17` / `#352c21` / `#2b241a` | `#f7efe0` / `#e0d0b5` / `#c1ae91` | `#dfbf83` / `#ead3a4` |
| `light-purple` | `#eee9f5` / `#faf7fc` / `#e7def0` | `#352d43` / `#5b4d70` / `#6f6183` | `#7453a3` / `#614184` |
| `dark-purple` | `#211b2b` / `#30263e` / `#281f35` | `#f3edf9` / `#d4c6e2` / `#b4a4c8` | `#b79ad9` / `#cdb6e8` |

基础圆角变量为 16、10、6、9999 px，分别用于大、中、小及全圆形控件的基础样式。快速、常规、弹性过渡基准分别为 150、300、400 ms。后续覆盖可改变特定组件的尺寸。复刻截图应使用最终计算尺寸，不能只读取最早出现的 CSS 声明。

桌面 1320 × 1060 与窄屏 390 × 844 的 CSS px 实测如下。窄屏为桌面浏览器的缩窄视口。运行日志编辑后的高度可随内容变化。

| 元素 | 桌面 | 窄屏 | 共同规格 |
| --- | --- | --- | --- |
| 控制列与间距 | 360 宽，列间距 16 | 374 宽，列间距 16 | 外侧水平留白 40／8，控制卡之间 14 |
| `.glass-card` | 360 × 115 | 374 × 115 | 圆角 20px，内边距 14px |
| `#nameText` | 330 × 100 | 344 × 100 | 圆角 11px，内边距 10px 14px |
| `#genBtn` | 160 × 50 | 167 × 50 | 圆角 18px，内边距 6px 9px |
| `.preview-header` | 862 × 31 | 372 × 31 | 圆角 0px，内边距 2px 18px |
| `#logContainer` | 326 × 92 | 340 × 92 | 圆角 0px，内边距 0px 2px 4px |
| `#chatBubble` | 48 × 48 | 48 × 48 | 圆角 50%，内边距 0px |

主题在首屏绘制前初始化。URL 的 `#theme=dark-purple` 等合法值优先于 `localStorage.appTheme`。基础主题的属性为 `light` 或 `dark`，其余拼成 `<模式>-<色系>`。切换同时更新页面属性、色块选中态和模式按钮，本地存储不可用时仍可切换，主题读取可回退到 Cookie，最后跟随系统深浅模式。支持 `prefers-reduced-motion`，减少装饰性的位移、呼吸和流光。可悬停的工具提示等待 2 秒才显示，滚动、离开、按键或切换焦点时收起。

</details>

### 单独调整

统一样式是默认值，单张只保存发生覆盖的字段。画布和最终生成都用覆盖合并结果。设置区在退出单独调整后显示可编辑的统一值，画布仍显示该页已经保存的特殊值。

| 事件 | 写入范围 | 预览及导出 |
| --- | --- | --- |
| 统一模式改当前张没有覆盖的字段 | 统一设置 | 继承该字段的所有张同时更新 |
| 开启「单独调整」后改字号或位置 | 当前张覆盖 | 只有该张改变 |
| 关闭「单独调整」或翻页 | 结束当前单张编辑范围 | 已保存的覆盖继续生效 |
| 在有覆盖的张上关闭模式后改统一设置 | 更新统一字段，移除该张对应字段的覆盖 | 其余覆盖字段仍生效 |
| 「取消当前单独调整」 | 删除该张全部覆盖 | 当前张回到统一设置 |
| 用文件导入一份新名单，或成功更换模板 | 清理原有单张覆盖 | 重新按当前名单和模板计算 |

例如把第二张的字号从 28 调到 26，并设置自己的 X。关闭模式和翻页后，第二张仍然是 26。回到第二张，在统一模式修改字号到 30，该张的专属字号被冲掉，X 仍保存。手动清除单独调整后，两项都继承统一设置。

## 实现参考

### 版本基线与文件

前端及资源与提交 `d4695a7ede1afd9e4d0208efcc11bf0e39ce905d` 中的五个 v2 文件逐一进行了 Git blob 比对。

```text
v2/
├── index.html
├── favicon.png
├── apple-touch-icon.png
└── functions/
    └── api/
        ├── config.js
        └── chat.js
```

| 文件 | 职责 |
| --- | --- |
| `index.html` | 无构建入口。内含主题、DOM、SVG 图标、CSS、导入、预览、ZIP、草稿、连接设置和模型工具 |
| `favicon.png` | 48 × 48 标签页图标 |
| `apple-touch-icon.png` | 180 × 180 收藏图标，也作为粗指针浏览器的备用 favicon |
| `functions/api/config.js` | 解析站点配置，为前端返回可用状态、平台键和模型 ID |
| `functions/api/chat.js` | 校验站点聊天请求、构造上游请求并转发回复 |

<details>
<summary>展开源码与资源校验值</summary>

| 相对路径 | SHA-256 |
| --- | --- |
| `index.html` | `6ef5ac4ce2d40174367ac3f36a05e0108139ea3e2b5fe0501057d3ff89312f6a` |
| `favicon.png` | `c812489c13b702a86f244b6ecefef3ce52c82ac3b439a3c43130b92ed4709f49` |
| `apple-touch-icon.png` | `39e3f54cf9777eb08fb66e59f32f134ca2bd52ff30eb6d85b7a51ea810890071` |
| `functions/api/chat.js` | `9f523d8e273f4f0f82dfad6d62af70de2e87c567c0fe2b6fa74ba637a04c884d` |
| `functions/api/config.js` | `a55f49eaedc66f5d3ef051a28bed4130d03c60c9477205bf278c1478a85e60eb` |

以提交内原始字节核对。自动改换行符会改变哈希。若需要逐字节找回历史版本，从 Git 保存精确归档，并另外保留归档副本。

```sh
git archive --format=zip -o certgen-studio-v2-baseline.zip d4695a7ede1afd9e4d0208efcc11bf0e39ce905d v2
```

</details>

初始化顺序为预设主题、DOM 与 CSS、基础 UI 控件、编辑器、草稿恢复、聊天和连接检查、提示与滚动增强。静态主功能不需要 npm。DOCX 和 XLSX 的解析器仅在对应文件导入时按需加载，分别为 Mammoth 1.13.0 和 SheetJS 0.20.3。ZIP、下载、CSV 及文本处理均在页内实现。

### 模板和名单

| 限制 | 值 |
| --- | --- |
| 模板文件 | `image/*` 选择或拖入，依赖浏览器解码，大于零且不超过 32 MiB |
| 模板解码超时 | 15 秒 |
| 名单文件 | TXT、CSV、DOCX、XLSX，最多 5 MiB |
| Office 压缩文件 | 按 ZIP 中央目录检查，累计解包量最多 32 MiB |
| Excel 有效工作表区域 | 10,000 行、256 列，隐藏表不进入选择 |
| 名单编辑框 | 300,000 字符，每批保留最多 500 项 |

模板从本地 File 建立临时对象 URL。每次选择拿新请求号，取消前一读取。图像成功解码并生成新预览底图后才替换当前模板，同时增加 `templateVersion`。删除定时器、事件与对象 URL。第一次载入时，合法已存坐标继续使用，超出新图时重置到 `(round(W/2), round(H×0.45))`。更换底图清除旧单张调整。格式能否输入与设备解码有关，高清图能预览也要另过导出内存检查。

文件解码遇到 UTF-16 BOM 使用对应字节序，其余严格尝试 UTF-8，失败后尝试 GB18030。拒绝不可打印控制字符。纯文本先规范换行、去 BOM 和零宽字符，保留机构、班级和带空格的完整名称。先按换行读，再识别整行双引号。其它行先按逗号、顿号、分号、竖线切分，其次处理制表符，再判断弱空格。弱空格各段至少两字、仅含常见汉字或间隔号且无学校或机构尾缀时才按姓名拆分。制表符行不像名单时只保留首个非空单元格。引号内允许保留可被普通分隔器拆开的原值，双引号转义为两个双引号。剥去成对外壳及编号碎片，保留重名，先统计重名再截断。名单同名实例用 `JSON.stringify([name, occurrence])` 标识，occurrence 从 1 起。重名数量变化时清除该名称的旧覆盖，避免把位置挪到错误的张。

CSV 支持逗号、制表符和分号。分别解析前 20 行，选择列宽匹配数加上表头奖励 20 后得分最高的分隔符。以双引号包裹的单元格支持分隔符、转义引号和换行。XLSX 读取选定工作表的格式化文本，DOCX 调用 `extractRawText` 后走纯文本分支。两种表格的列选择规则如下。

1. 从首个非空行起检查最多 10 行，遇到「获奖对象／获奖单位」或明确的「姓名／学生姓名／人员姓名」表头就用该列。名称、英文 `name` 等宽泛表头需要结合说明行和旁列判断。「学校名称／校区名称／单位名称」可作为候选。
2. CSV 无表头时优先使用包含非序号内容的第一列。仍无列时为每列累计分数。纯序号记 −3，组织标记记 −2，像中文人名记 +2，其余记 0。并列选数组中较前的一列。
3. 从表头下一行或首行读取选定列。删零宽字符并归一化空白。单元格以完整名称入名单，再按可逆的文本格式写回编辑框。
4. 导入失败、取消、空表或结果过长时保留旧名单；只有成功替换才清理旧覆盖。若读取过程中用户手动改名单，以新编辑为准。

<details>
<summary>展开延迟加载地址及完整性校验</summary>

| 类型 | URL | Subresource Integrity |
| --- | --- | --- |
| DOCX | `https://cdn.jsdelivr.net/npm/mammoth@1.13.0/mammoth.browser.min.js` | `sha256-kpFKNwjP3x5iy1U9GFan/tqyHag9jugoRd4viXs2jKs=` |
| XLSX | `https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js` | `sha256-zAFRMKqFIefwiPiImOupSczcv7ON8L0Sm0S3Jzw6b0E=` |

用 Promise 去重并行加载。单地址超时 8 秒，失败后可重试，加载失败时保留旧名单。离线时可以继续用手动名单、TXT 和 CSV。

</details>

### 坐标、文字和输入事件

| 默认项目 | 值 |
| --- | --- |
| 字体与字号 | `Microsoft YaHei`，28 |
| 初始坐标 | X 1882，Y 1287 |
| 颜色和样式 | `#000000`，常规，非斜体 |
| 导出 | JPEG、1.0 |
| 字号输入范围 | 1–4096 |
| 质量选项 | 1、0.95、0.92、0.85、0.7、0.6、0.5 |
| 方向键位移 | 每步 2 个原图像素 |

原点在左上角，原图像素是坐标的唯一存储单位。显示字号 `s` 换算为 `F = clamp(round(s × W / 900), 1, 131072)`。预览缓冲区最长边限制为触屏小视口 1280、其他 3072，缩放因子 `P = min(1, maxEdge / max(W,H))`。DOM 矩形与预览缓冲区的最小宽高比为 `R`。拖动点换算为 `((clientX-rect.left)/(P×R),(clientY-rect.top)/(P×R))`，手动位置和拖动最后都经过位置约束。双指缩放和拖动分开处理，手势中可延后重绘，结束后重算比例。

字串按 `textAlign=center`、`textBaseline=middle` 绘制。用同字族正常字形的「国」测量偏移 `G = (descent-ascent)/2`。不可用时 G 为 0。导出在 `(x, y-G)` 绘制；预览同步缩放字号、坐标和 G。粗体、斜体进入 Canvas font 字串。字体本机缺失时走浏览器字形回退，跨系统或字体文件版本会有字形差异。取色器正在编辑的颜色只做预览，点击「应用」才持久化。浏览器能提供本机字库时可请求更多字体。

预览区域及预览工具栏允许方向键微调。输入框、下拉菜单、运行日志和聊天争用时保留控件自己的键盘行为。改名、失焦、翻页或放开按键时结束持续移动。名单内的插入光标可定位对应预览张，翻页后反过来同步对应名单行。

### 生成、分包与下载

1. 生成开始时固定模板版本、名单和每张的最终 X/Y、字体、颜色及字形偏移。生成期间修改设置，输出依然属于开始时的批次。生成签名序列化名单、格式、有效质量和最终排版，另核对模板版本。
2. 导出逐张复用一块原图尺寸画布。透明区域交由浏览器的对应 Canvas 编码器处理。单张编码异步并有 20 秒超时。用实际 MIME 类型核对编码结果，避免把浏览器回退的 PNG 误标为 WebP。
3. 原图与导出画布以 `8 × W × H` 字节估算。粗指针上限 160 MiB，其他 384 MiB。5025 × 3456 的估算为约 132.5 MiB，可过应用这一道门槛；设备仍需有能力解码和编码该尺寸。
4. 一张成品超过单包预算会报错。粗指针单包预算 192 MiB，其他 384 MiB。添加下一张前若累计编码字节将超预算，先完成当前 ZIP 并把 Blob 存入 `certgen-export-parts` IndexedDB 的 `parts`，然后创建下一包。各包的 ZIP 开销不计入累计编码字节。包的索引用生成 ID 和包序号，过期清理使用 24 小时。
5. ZIP 按 ZIP32 的 STORE 方式写本地头、中央目录和尾记录，启用 UTF-8 文件名并计算 CRC-32。使用名单顺序，非法字符替换为下划线，名称主体最多 60 个码点，清理尾点和空格，系统保留名加前缀。按 NFC 和大小写无关比较，冲突时追加 `_1`、`_2`。
6. 只有一张且未分包时直接下载图片文件，多张未分包时下载 `奖状_YYYY-MM-DD.zip`。分包命名为 `奖状_YYYY-MM-DD_1-N.zip` 等。下载旧批次时先确认。分包中途失败时可重试剩余包；生成失败时若已有完整分包，状态指出能下载哪部分。
7. 网页能确认的是「已发起下载」。由浏览器处理保存位置、多文件下载权限及用户是否取消。下载后草稿仍可恢复。

### 草稿和跨标签页

| 数据 | 位置及形状 |
| --- | --- |
| 主题 | `localStorage.appTheme`，主题色和模式 |
| 常用编辑设置 | `localStorage.certgen_settings_v8`，统一坐标、字体和导出偏好 |
| 自定义连接 | `localStorage.kkdw_config_v1`，仅在浏览器保存自带 Key；站点默认的凭证留在服务器 |
| 工作区草稿 | IndexedDB `certgen-edit-recovery` v1，store `workspace`，键 `template` 与 `draft` |
| 大批次临时结果 | IndexedDB `certgen-export-parts` v1，store `parts`，每个值含 Blob 与创建时间 |

`draft` 记录 `owner`、`templateToken`、`previewIndex`、`count`、`namesText`、`settings`、`overrides` 和 `assistant`；模板原始 File 单存，仅在模板 token 改变时重写。聊天快照保留当前工作区的对话及操作记录，恢复后将匹配的模板操作记录映射到当前模板版本。暂存色、当前按钮是否按下、打开的聊天界面及 API Key 不属于工作草稿。

模板和至少一个可解析名称齐备才有可恢复内容。普通编辑合并写入约 350 ms，`pagehide` 和文档转不可见时尝试尽快保存。事务读写共享记录。已取得所有权的旧页发现后来有另一个页取得所有权，会保留自己的现场编辑并记一条冲突日志。恢复前后都校验模板和编辑签名，恢复期间用户修改时保留当前编辑。拒绝恢复时用事务检查 owner 后删记录和模板。未做选择前，下一次打开仍会询问。浏览器存储被清理、容量不足或写入被终止时，恢复需要以写入实际结果为准。

### 小助手与工具

连接设置同时提供「站点默认」和「使用我的 Key」。后者需要选择平台、模型及填写凭证，平台有额外参数时再显示相应字段。模型允许手动填写 ID。变更顺序不应使输入的 Key 消失。站点模式先读 `/api/config`，再从同源 `/api/chat` 请求。在自带 Key 模式下，请求直接发到该平台。能否浏览器直连还取决于提供方权限和跨域支持。

语音输入使用浏览器 SpeechRecognition 或 webkitSpeechRecognition，语言为 zh-CN，实时结果进入输入框。发送以点击当时输入框的文字为准。

普通对话首轮只发送简短称呼说明和当前用户消息，并声明一个原生函数工具 `certgen_workspace`。完整工具帮助由模型通过 `readTools` 按需读取。请求进入工具循环后，附加本轮 tool call 及结果。每次最多 6 轮，每轮最多 12 项操作。历史保存在本地，对话界面按 50 轮分页加载。旧消息和操作记录只能通过显式历史工具加入上下文。已知不支持图像的模型走文字工具，按需预览请求最多生成最长边 1024 的奖状图片。预览工具在白底上重绘奖状和当前文字，按 0.82 质量请求 JPEG。画面范围限单张奖状。若上游拒绝图像，按相应错误回退文字；明确拒绝工具调用时用纯聊天重试一次，并告知本次无法执行工作区操作。

| 工具 | 核心参数及行为 |
| --- | --- |
| `readTools`、`readWorkspace` | 用 `ops` 过滤说明；读取名单数量、当前张、统一和当前样式、字体、质量档及模板尺寸 |
| `readNames`、`preview` | `start`、`count` 读指定名单区间；`target` 取页码、精确名称或 `current` 的奖状像素 |
| `findLines`、`align` | `topPct`、`bottomPct`、`limit` 查询候选；按 `line` 编号或端点对齐，`target` 或 `pages` 限定范围 |
| `inspect`、`fit` | `leftPct`、`rightPct`、`pages` 控制检查或缩小超宽文字，两种操作分别执行 |
| `text` | `scope` 可为 `shared`、`all`、`current`、页码或精确名称。`values` 支持 family、fontIndex、fontSize、color、bold、italic、x/y、dx/dy、xPct/yPct |
| `select`、`single`、`reset` | 按 `target` 翻页；`enabled` 开关单独调整；`fields` 指定清除的覆盖字段，省略即清除全部 |
| `names`、`output`、`theme` | 名单 `append/replace/remove`；设置格式和质量；按颜色键及 `light/dark` 设置主题 |
| `generate`、`download` | 生成当前签名，下载只操作与请求对应的批次，失败或内容变化如实返回 |
| `readHistory`、`readEdits`、`undo` | 分页搜索对话和操作记录；撤销按 `turn`、`target`、`fields` 恢复实际旧值 |

发送时保存模板版本和当前奖状身份。等待期间手动翻页，`current` 仍对应发送时的奖状；助手调用翻页后它的后续操作指向新张。重名时用页码避免歧义。读操作不改变界面。写操作等待当前拖动或生成落定，同项冲突由该次 AI 提交值优先，其余用户改动仍按字段合并。状态校验避免对被替换的模板写入。执行器区分成功、失败和跳过，重复计划和不完整工具结果不能直接输出到聊天界面充当执行报告。撤销根据模板版本、名单键和字段记录恢复旧值。

<details>
<summary>展开此版本的平台与模型目录</summary>

模型菜单按「付费」「免费额度」「免费」分组，空组隐藏。未单独注明的模型沿用平台目录标记，仍无标记时放进「付费」组。组内依次为旗舰、推理、通用、快速、专项、旧型号。同一家族优先较新版本和修订日期，DeepSeek V4 系列另有能力排序。这里记录的是页面随版本发布的目录，实际接入和计费由平台决定。

| 平台键与名称 | 默认模型 ID | 分组 |
| --- | --- | --- |
| `deepseek` · DeepSeek | `deepseek-flash` | 厂商平台 |
| `kimi` · Kimi · 月之暗面 | `kimi-k3.1-pro` | 厂商平台 |
| `minimax` · MiniMax · 国内站 | `MiniMax-M4` | 厂商平台 |
| `stepfun` · 阶跃星辰 · StepFun | `step-3.5-flash` | 厂商平台 |
| `hunyuan` · 腾讯混元 | `hy4-flash` | 聚合平台 |
| `glm` · 智谱 | `glm-5.3-flash` | 厂商平台 |
| `spark` · 讯飞星火 | `4.0Ultra` | 厂商平台 |
| `openai` · OpenAI | `gpt-6-luna` | 厂商平台 |
| `gemini` · Gemini | `gemini-3.5-flash-lite` | 厂商平台 |
| `xai` · xAI · Grok | `grok-4.7` | 厂商平台 |
| `nvidia` · NVIDIA NIM | `meta/llama-3.3-70b-instruct` | 聚合平台 |
| `groq` · Groq | `openai/gpt-oss-20b` | 聚合平台 |
| `mistral` · Mistral AI | `mistral-small-latest` | 厂商平台 |
| `workers` · Cloudflare Workers AI | `@cf/meta/llama-3.1-8b-instruct-fast` | 需额外配置 |
| `cohere` · Cohere | `command-a-03-2025` | 厂商平台 |
| `cerebras` · Cerebras | `gpt-oss-120b` | 聚合平台 |
| `claude` · Anthropic · Claude | `claude-haiku-5-5` | 厂商平台 |
| `azure` · Azure OpenAI | `—` | 需额外配置 |
| `bedrock` · Amazon Bedrock | `—` | 需额外配置 |
| `doubao` · 火山方舟 · 豆包 | `doubao-seed-2-1-lite-260915` | 聚合平台 |
| `qwen` · 通义千问 · 百炼 | `qwen3.8-flash` | 聚合平台 |
| `openrouter` · OpenRouter | `deepseek/deepseek-v4.1-flash-1017` | 聚合平台 |
| `baidu` · 百度千帆 · 文心 | `ernie-4.5-turbo-128k` | 聚合平台 |
| `huggingface` · Hugging Face · 推理 API | `moonshotai/Kimi-K3.1-Pro` | 聚合平台 |
| `together` · Together AI | `deepseek-ai/DeepSeek-V4.1-Flash-1017` | 聚合平台 |

模型各行依次记录模型 ID、显示名、能力组、计费标记、图像能力标记和简介。图像能力以短横标记时代表目录没有声明。下线名单单独过滤，手动 ID 同样经过校验。

`deepseek`

```text
deepseek-v4-pro	DeepSeek V4 Pro	flagship	付费	false	推理模型 · 复杂分析与任务拆解
deepseek-flash	DeepSeek V4.1 Flash 1017	fast	付费	true	多模态模型 · 快速图文分析与多步指令
```

`kimi`

```text
kimi-k3.1-pro	Kimi K3.1 Pro	flagship	付费	-	推理模型 · 长文分析与多步任务
kimi-k3	Kimi K3	flagship	付费	-	推理模型 · 长文推理与工具调用
kimi-k3.1-pro-highspeed	Kimi K3.1 Pro 高速版	fast	付费	-	推理模型 · 高速处理长文与多步指令
```

`minimax`

```text
MiniMax-M4	MiniMax M4	flagship	付费	true	多模态旗舰 · 图文理解与长程编码
MiniMax-M3.1-Flash	MiniMax M3.1 Flash	fast	付费	true	高速多模态模型 · 图文分析与日常问答
```

`stepfun`

```text
step-3.7-flash	Step 3.7 Flash	fast	—	true	视觉理解 · 图文分析与版面判断
step-3.5-flash	Step 3.5 Flash	fast	—	false	推理模型 · 分析问题与拆解指令
```

`hunyuan`

```text
glm-5.4	GLM-5.4	flagship	付费	true	多模态推理 · 图文分析与复杂任务
hy4	混元 Hy4	flagship	免费额度	true	多模态模型 · 图文理解与复杂任务
hy4-flash	混元 Hy4 Flash	fast	免费额度	true	多模态模型 · 快速分析文档与图表
```

`glm`

```text
glm-5.4	GLM-5.4	flagship	付费	true	多模态旗舰 · 图文推理与复杂任务
glm-5.3	GLM-5.3	flagship	付费	false	推理模型 · 长程任务与工具调用
glm-5.3-flash	GLM-5.3 Flash	fast	付费	true	多模态模型 · 图文理解与日常问答
glm-5.3-flashx	GLM-5.3 FlashX	fast	付费	true	高速多模态模型 · 快速图文分析
glm-5.3-flashx-legal	GLM-5.3 FlashX Legal	special	付费	true	法律专用模型 · 合同与法律材料分析
glm-5.2	GLM-5.2	flagship	付费	-	长文本模型 · 长材料与代码整理
glm-5.1	GLM-5.1	flagship	付费	-	推理模型 · 连续指令与多步任务
glm-5	GLM-5	reasoning	付费	-	推理模型 · 复杂分析与操作规划
glm-5-turbo	GLM-5 Turbo	reasoning	付费	false	推理模型 · 长程任务拆解与工具调用
glm-5v-turbo	GLM-5V Turbo	reasoning	付费	true	视觉推理 · 图文分析与代码生成
glm-4.7	GLM-4.7	reasoning	付费	-	推理模型 · 文本分析与指令拆解
glm-4.6	GLM-4.6	reasoning	—	-	推理模型 · 长文阅读与信息归纳
glm-4.6v	GLM-4.6V	special	付费	true	视觉推理 · 分析图片和版面
glm-4.6v-flashx	GLM-4.6V FlashX	fast	付费	true	轻量多模态模型 · 快速图文分析
glm-4.5	GLM-4.5	reasoning	—	-	推理模型 · 复杂指令与多步任务
glm-4.5v	GLM-4.5V	special	付费	true	视觉推理 · 文档、图片与版面分析
glm-4.5-air	GLM-4.5 Air	general	付费	-	轻量模型 · 简短问答与基础指令
glm-4.5-airx	GLM-4.5 AirX	fast	—	false	高速推理 · 多步指令与代码问答
glm-4-air-250414	GLM-4 Air 250414	general	付费	false	轻量模型 · 信息整理与日常问答
glm-4-airx	GLM-4 AirX	fast	付费	false	高速模型 · 简短问答与格式转换
glm-4-plus	GLM-4 Plus	general	付费	-	推理模型 · 复杂指令与多步任务
glm-4	GLM-4	general	—	-	指令模型 · 信息提取与格式转换
glm-4.7-flashx	GLM-4.7 FlashX	fast	付费	-	轻量模型 · 快速问答与短指令
glm-4.7-flash	GLM-4.7 Flash	fast	免费	false	推理模型 · 文本分析与指令拆解
glm-4.6v-flash	GLM-4.6V Flash	fast	免费	true	视觉理解 · 检查图片文字与版面
glm-4.1v-thinking-flash	GLM-4.1V Thinking Flash	fast	免费	true	视觉推理 · 分析布局与图文关系
glm-4.1v-thinking-flashx	GLM-4.1V Thinking FlashX	fast	付费	true	高速视觉推理 · 复杂场景与图文分析
glm-4-flashx-250414	GLM-4 FlashX 250414	fast	付费	false	轻量模型 · 快速问答与短指令
glm-4-flash-250414	GLM-4 Flash 250414	fast	免费	false	轻量模型 · 简短问答与格式转换
glm-4-flash	GLM-4 Flash	legacy	—	false	兼容旧型号 · 文本对话与整理
glm-4v-flash	GLM-4V Flash	fast	免费	true	视觉理解 · 单图问答与文字识别
glm-4-long	GLM-4 Long	special	付费	-	长文本模型 · 长文档问答与信息归纳
```

`spark`

```text
4.0Ultra	星火 Ultra	flagship	—	-	通用模型 · 复杂问答与写作
generalv3	星火 Pro	general	—	-	通用模型 · 文本生成与智能问答
pro-128k	星火 Pro 128K	special	—	-	长文本模型 · 长文阅读与总结
lite	星火 Lite	fast	免费	false	轻量模型 · 简短问答与文字改写
```

`openai`

```text
gpt-6.2-astra	GPT-6.2 Astra	flagship	付费	-	推理模型 · 复杂分析与任务规划
gpt-6.2-sol	GPT-6.2 Sol	flagship	付费	-	通用模型 · 编程与多步指令
gpt-6.1-terra	GPT-6.1 Terra	flagship	付费	-	视觉理解 · 图文分析与版面判断
o3	o3	reasoning	付费	-	推理模型 · 数学、代码与复杂分析
gpt-6-luna	GPT-6 Luna	general	付费	-	轻量模型 · 批量提取与短指令
gpt-5.6-luna	GPT-5.6 Luna	general	付费	-	轻量模型 · 简短问答与基础指令
gpt-4.1	GPT-4.1	general	付费	-	指令模型 · 按要求改写与代码处理
gpt-4o	GPT-4o	general	付费	-	多模态模型 · 图片问答与通用对话
gpt-4.1-mini	GPT-4.1 Mini	fast	付费	-	轻量模型 · 信息抽取与短指令
gpt-4o-mini	GPT-4o Mini	fast	付费	-	轻量多模态模型 · 图片问答与文字提取
```

`gemini`

```text
gemini-4-carbon	Gemini 4 Carbon	flagship	付费	true	多模态推理 · 复杂图文分析与工程任务
gemini-4-neon	Gemini 4 Neon	flagship	付费	true	多模态模型 · 图文分析与复杂问答
gemini-4-hydrogen	Gemini 4 Hydrogen	flagship	免费额度	true	多模态推理 · 多步任务与图文理解
gemini-3.8-flash	Gemini 3.8 Flash	fast	免费额度	true	多模态模型 · 图文理解与长程任务
gemini-3.5-flash-lite	Gemini 3.5 Flash-Lite	fast	免费额度	true	轻量多模态模型 · 批量提取与图片问答
gemini-3.1-flash-lite	Gemini 3.1 Flash-Lite	fast	免费额度	true	轻量多模态模型 · 快速识图与短文本处理
gemma-4-31b-it	Gemma 4 31B	general	免费额度	true	多模态模型 · 图文问答与分析
gemma-4-26b-a4b-it	Gemma 4 26B A4B	fast	免费额度	true	轻量多模态模型 · 图文提取与指令处理
```

`xai`

```text
grok-4.7	Grok 4.7	flagship	付费	true	多模态推理 · 图文分析与复杂任务
```

`nvidia`

```text
nvidia/nemotron-3-ultra-550b-a55b	Nemotron 3 Ultra 550B	flagship	免费额度	false	通用模型 · 复杂问答与写作
mistralai/mistral-large-4-1t-a52b	Mistral Large 4	flagship	免费额度	-	通用模型 · 复杂问答与写作
moonshotai/kimi-k3.1-pro	Kimi K3.1 Pro	flagship	免费额度	-	推理模型 · 长文分析与多步任务
deepseek-ai/deepseek-v4-pro	DeepSeek V4 Pro	flagship	免费额度	false	推理模型 · 复杂分析与任务规划
nvidia/nemotron-3.5-super-vl-120b-a12b	Nemotron 3.5 Super VL 120B	flagship	免费额度	true	多模态模型 · 图文理解与视觉问答
moonshotai/kimi-k3	Kimi K3	flagship	免费额度	-	推理模型 · 长文分析与多步任务
nvidia/nemotron-3-super-120b-a12b	Nemotron 3 Super 120B	flagship	免费额度	false	通用模型 · 复杂问答与写作
stepfun-ai/step-5-preview	Step 5 Preview	flagship	免费额度	true	视觉理解 · 图文分析与版面判断
openai/gpt-oss-120b	GPT OSS 120B	reasoning	免费额度	false	推理模型 · 数学、代码与复杂问题
nvidia/nemotron-3-nano-omni-30b-a3b-reasoning	Nemotron 3 Nano Omni 30B	reasoning	免费额度	-	推理模型 · 复杂指令与多步任务
qwen/qwen3-next-80b-a3b-thinking	Qwen3 Next 80B Thinking	reasoning	免费额度	false	推理模型 · 分析问题与拆解指令
moonshotai/kimi-k2-thinking	Kimi K2 Thinking	reasoning	免费额度	false	推理模型 · 长文分析与多步任务
qwen/qwq-32b	QwQ 32B	reasoning	免费额度	false	推理模型 · 分析问题与拆解指令
openai/gpt-oss-20b	GPT OSS 20B	reasoning	免费额度	false	推理模型 · 轻量分析与简短代码任务
microsoft/phi-4-mini-flash-reasoning	Phi-4 Mini Flash Reasoning	reasoning	免费额度	false	推理模型 · 分析问题与拆解指令
nvidia/nemotron-3.5-lightning-30b-a3b	Nemotron 3.5 Lightning 30B	general	免费额度	false	推理模型 · 复杂指令与多步任务
meta/llama-3.3-70b-instruct	Llama 3.3 70B	general	免费额度	false	指令模型 · 多语言问答与结构化提取
meta/llama-3.1-70b-instruct	Llama 3.1 70B	general	免费额度	false	指令模型 · 多语言问答与结构化提取
google/gemma-3-4b-it	Gemma 3 4B	general	免费额度	true	视觉理解 · 图片问答与文字识别
google/gemma-3-12b-it	Gemma 3 12B	general	免费额度	true	视觉理解 · 图片问答与文字识别
minimaxai/minimax-m2.7	MiniMax M2.7	general	免费额度	false	轻量模型 · 快速问答与短指令
mistralai/mistral-nemotron	Mistral Nemotron	general	免费额度	false	轻量模型 · 快速问答与短指令
moonshotai/kimi-k2-instruct	Kimi K2 Instruct	general	免费额度	false	指令模型 · 信息提取与格式转换
qwen/qwen3.5-122b-a10b	Qwen3.5 122B	general	免费额度	-	推理模型 · 复杂指令与多步任务
nvidia/nemotron-3-nano-30b-a3b	Nemotron 3 Nano 30B	general	免费额度	false	推理模型 · 轻量分析与工具调用
nvidia/nemotron-nano-12b-v2-vl	Nemotron Nano 12B V2 VL	general	免费额度	true	视觉理解 · 图片问答与文字识别
thinkingmachines/inkling-2-small	Inkling 2 Small	general	免费额度	-	推理模型 · 复杂指令与多步任务
nvidia/deepseek-v4.1-flash	DeepSeek V4.1 Flash	fast	免费额度	true	视觉理解 · 图文分析与版面判断
stepfun-ai/step-3.7-flash	Step 3.7 Flash	fast	免费额度	true	视觉理解 · 图文分析与版面判断
minimaxai/minimax-m3.1-flash	MiniMax M3.1 Flash	fast	免费额度	true	视觉理解 · 图文分析与版面判断
deepseek-ai/deepseek-v4-flash-0731	DeepSeek V4 Flash 0731	fast	免费额度	false	长文本模型 · 阅读长材料与提炼要点
deepseek-ai/deepseek-v4-flash	DeepSeek V4 Flash	fast	免费额度	false	通用模型 · 日常对话与内容整理
stepfun-ai/step-3.5-flash	Step 3.5 Flash	fast	免费额度	false	推理模型 · 分析问题与拆解指令
nvidia/nemotron-3.5-bolt-e4b	Nemotron 3.5 Bolt E4B	fast	免费额度	false	轻量模型 · 简短问答与基础指令
meta/llama-3.1-8b-instruct	Llama 3.1 8B	fast	免费额度	false	轻量模型 · 文本分类与简短对话
meta/llama-3.2-1b-instruct	Llama 3.2 1B	fast	免费额度	false	轻量模型 · 文本分类与简短对话
meta/llama-3.2-3b-instruct	Llama 3.2 3B	fast	免费额度	false	轻量模型 · 文本分类与简短对话
z-ai/glm-5.3-flash	GLM-5.3 Flash	fast	免费额度	-	通用模型 · 日常对话与内容整理
qwen/qwen3-next-80b-a3b-instruct	Qwen3 Next 80B Instruct	fast	免费额度	false	指令模型 · 信息提取与格式转换
microsoft/phi-4-mini-instruct	Phi-4 Mini Instruct	fast	免费额度	false	轻量模型 · 简短问答与基础指令
poolside/laguna-xs-2.1	Laguna XS 2.1	special	免费额度	-	代码模型 · 编写、理解与修改代码
```

`groq`

```text
openai/gpt-oss-120b	GPT OSS 120B	reasoning	免费额度	-	推理模型 · 数学、代码与复杂问题
openai/gpt-oss-20b	GPT OSS 20B	reasoning	免费额度	-	推理模型 · 轻量分析与简短代码任务
qwen/qwen3.8-27b	Qwen3.8 27B	general	免费额度	true	多模态模型 · 图文推理与结构化输出
meta-models/muse-spark-open	Muse Spark Open	general	付费	-	通用模型 · 问答与文字整理
minimaxai/minimax-m2.7	MiniMax M2.7	reasoning	付费	-	推理模型 · 复杂指令与多步任务
```

`mistral`

```text
mistral-large-4-0	Mistral Large 4	flagship	付费	true	视觉理解 · 图文分析与版面判断
zai-glm-5-4	GLM-5.4	flagship	付费	true	视觉理解 · 图文分析与版面判断
zai-glm-5-3	GLM-5.3	reasoning	付费	false	推理模型 · 长程任务与工具调用
zai-glm-5-3-flash	GLM-5.3 Flash	fast	付费	true	多模态模型 · 图文理解与日常问答
mistral-small-latest	Mistral Small 4	general	付费	true	多模态模型 · 日常问答与图文理解
deepseek-v4-1-flash-1017	DeepSeek V4.1 Flash 1017	fast	付费	true	视觉理解 · 图文分析与版面判断
ministral-14b-latest	Ministral 14B	fast	付费	-	指令模型 · 信息提取与格式转换
ministral-8b-latest	Ministral 8B	fast	付费	-	指令模型 · 信息提取与格式转换
ministral-3b-latest	Ministral 3B	fast	付费	-	轻量模型 · 简短问答与基础指令
mistral-medium-latest	Mistral Medium 3.5	legacy	付费	-	通用模型 · 复杂问答与文档分析
```

`workers`

```text
@cf/zai-org/glm-5.3	GLM-5.3	flagship	付费	-	通用模型 · 复杂问答与写作
@cf/deepseek-ai/deepseek-v4-pro-0813	DeepSeek V4 Pro 0813	flagship	付费	false	通用模型 · 复杂问答与写作
@cf/zai-org/glm-5.2	GLM-5.2	flagship	付费	false	通用模型 · 复杂问答与写作
@cf/openai/gpt-oss-120b	GPT OSS 120B	reasoning	免费额度	false	推理模型 · 数学、代码与复杂问题
@cf/openai/gpt-oss-20b	GPT OSS 20B	reasoning	免费额度	false	推理模型 · 轻量分析与简短代码任务
@cf/zai-org/glm-4.7-flash	GLM-4.7 Flash	reasoning	免费额度	false	通用模型 · 日常对话与内容整理
@cf/google/gemma-4-26b-a4b-it	Gemma 4 26B	general	免费额度	true	多模态模型 · 图文理解与视觉问答
@cf/meta/llama-4-scout-17b-16e-instruct	Llama 4 Scout	general	免费额度	true	多模态模型 · 图文理解与视觉问答
@cf/qwen/qwen3.8-27b	Qwen3.8 27B	general	免费额度	-	指令模型 · 信息提取与格式转换
@cf/meta/llama-3.3-70b-instruct-fp8-fast	Llama 3.3 70B FP8	general	免费额度	false	指令模型 · 多语言问答与结构化提取
@cf/deepseek-ai/deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017	fast	付费	true	多模态模型 · 快速图文分析与代码问答
@cf/meta/llama-3.1-8b-instruct-fast	Llama 3.1 8B Fast	fast	免费额度	false	轻量模型 · 快速问答与文本分类
```

`cohere`

```text
command-a-plus-05-2026	Command A Plus	flagship	免费额度	true	多模态模型 · 图片理解与复杂指令
command-a-03-2025	Command A	special	免费额度	false	长文本模型 · 阅读文档与多语言问答
command-a-reasoning-08-2025	Command A Reasoning	reasoning	免费额度	false	推理模型 · 复杂问答与工具调用
command-a-vision-07-2025	Command A Vision	special	免费额度	true	视觉理解 · 图表分析与文档问答
command-a-translate-08-2025	Command A Translate	special	免费额度	false	翻译模型 · 多语言翻译
command-r-plus-08-2024	Command R+	general	免费额度	false	指令模型 · 基于参考资料回答问题
command-r-08-2024	Command R	general	免费额度	false	指令模型 · 资料问答与文本整理
command-r7b-12-2024	Command R7B	fast	免费额度	false	轻量模型 · 简短问答与工具调用
north-mini-code-1.0	North Mini Code	special	免费额度	true	代码模型 · 多文件代码修改与工具调用
north-small-translate-1.0	North Small Translate	special	免费额度	false	翻译模型 · 多语言翻译与术语处理
c4ai-aya-expanse-32b	Aya Expanse 32B	general	免费额度	false	多语言模型 · 跨语言问答与改写
c4ai-aya-vision-32b	Aya Vision 32B	special	免费额度	true	视觉理解 · 多语言图文问答
```

`cerebras`

```text
gpt-oss-120b	GPT OSS 120B	reasoning	免费额度	false	推理模型 · 数学、代码与复杂问题
qwen-3.8-27b	Qwen 3.8 27B	general	免费额度	true	视觉理解 · 图文问答与结构化提取
```

`claude`

```text
claude-fable-5-2	Claude Fable 5.2	flagship	付费	true	多模态推理 · 长程分析与复杂任务
claude-opus-5-5	Claude Opus 5.5	flagship	付费	true	多模态推理 · 复杂编程与资料分析
claude-sonnet-5-5	Claude Sonnet 5.5	general	付费	true	多模态模型 · 写作、编程与图文问答
claude-haiku-5-5	Claude Haiku 5.5	fast	付费	true	轻量多模态模型 · 快速摘要与图文提取
```

`doubao`

```text
glm-5-4-261123	GLM-5.4	flagship	—	true	多模态推理 · 图文分析与复杂任务
doubao-seed-2-1-pro-260915	豆包 Seed 2.1 Pro	flagship	免费额度	true	多模态模型 · 图文理解与长程操作
doubao-seed-2-1-turbo-260628	豆包 Seed 2.1 Turbo	reasoning	免费额度	true	多模态模型 · 快速图文分析与批量任务
doubao-seed-evolving	豆包 Seed Evolving	reasoning	免费额度	-	推理模型 · 代码与长程任务规划
doubao-seed-2-0-lite-260428	豆包 Seed 2.0 Lite 260428	fast	—	-	通用模型 · 日常对话与内容整理
doubao-seed-2-1-lite-260915	豆包 Seed 2.1 Lite	fast	—	true	轻量多模态模型 · 图文理解与日常问答
doubao-seed-2-0-mini-260428	豆包 Seed 2.0 Mini	fast	—	true	轻量多模态模型 · 快速问答与图文提取
```

`qwen`

```text
qwen4-max	Qwen4 Max	flagship	免费额度	true	多模态模型 · 复杂推理与图文分析
qwen3.8-max	Qwen3.8 Max	flagship	免费额度	-	推理模型 · 多步规划与复杂问答
qwen3.8-2.4t-a95b	Qwen3.8 2.4T A95B	flagship	免费额度	-	推理模型 · 长上下文分析与多步指令
qwen3.7-max	Qwen3.7 Max	flagship	付费	-	推理模型 · 复杂问答与多步规划
qwen3.8-27b	Qwen3.8 27B	general	免费额度	-	指令模型 · 信息提取与结构化输出
qwen3.7-plus	Qwen3.7 Plus	general	免费额度	true	多模态模型 · 文档问答与图片理解
qwen3.6-plus	Qwen3.6 Plus	general	付费	true	多模态模型 · 文档处理与图文问答
qwen3.6-35b-a3b	Qwen3.6 35B A3B	general	付费	true	多模态模型 · 图文分析与结构化输出
qwen3.5-plus	Qwen3.5 Plus	general	付费	-	通用模型 · 文档处理与常用指令
qwen3-plus	Qwen3 Plus	general	—	-	通用模型 · 文档处理与常用指令
qwen3.8-flash	Qwen3.8 Flash	fast	免费额度	true	轻量多模态模型 · 快速问答与图片提取
qwen3.7-flash	Qwen3.7 Flash	fast	付费	-	轻量模型 · 批量分类与短指令
qwen3.6-flash	Qwen3.6 Flash	fast	付费	true	轻量多模态模型 · 快速图文问答
qwen3.5-flash	Qwen3.5 Flash	fast	付费	-	轻量模型 · 批量分类与短指令
qwen3-flash	Qwen3 Flash	fast	—	-	轻量模型 · 批量分类与短指令
qwen-long	Qwen Long	special	—	-	长文本模型 · 多文档问答与摘要
```

`openrouter`

```text
anthropic/claude-fable-5.2	Claude Fable 5.2	flagship	付费	true	多模态推理 · 长程分析与复杂任务
anthropic/claude-opus-5.5	Claude Opus 5.5	flagship	付费	true	多模态推理 · 长程分析与复杂任务
anthropic/claude-sonnet-5.5	Claude Sonnet 5.5	flagship	付费	true	多模态模型 · 写作、编程与图文问答
openai/gpt-6.2-astra	GPT-6.2 Astra	flagship	付费	true	多模态推理 · 图文分析与任务规划
openai/gpt-6.2-sol	GPT-6.2 Sol	flagship	付费	true	多模态模型 · 编程与多步指令
google/gemini-4-carbon	Gemini 4 Carbon	flagship	付费	true	多模态推理 · 复杂图文分析与工程任务
z-ai/glm-5.4	GLM-5.4	flagship	付费	true	多模态旗舰 · 图文推理与复杂任务
google/gemini-4-neon	Gemini 4 Neon	flagship	付费	-	通用模型 · 复杂问答与写作
moonshotai/kimi-k3.1-pro	Kimi K3.1 Pro	flagship	付费	-	推理模型 · 长文分析与多步任务
anthropic/claude-sonnet-4.6	Claude Sonnet 4.6	flagship	付费	-	通用模型 · 写作、编程与指令执行
openai/gpt-6-luna	GPT-6 Luna	general	付费	-	轻量模型 · 批量提取与短指令
deepseek/deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017	fast	付费	-	轻量模型 · 快速问答与短指令
z-ai/glm-5.3-flash	GLM-5.3 Flash	fast	付费	true	多模态模型 · 图文理解与日常问答
minimax/minimax-m3.1-flash	MiniMax M3.1 Flash	fast	付费	-	通用模型 · 日常对话与内容整理
anthropic/claude-haiku-5.5	Claude Haiku 5.5	fast	付费	true	轻量多模态模型 · 快速摘要与图文提取
z-ai/glm-5.3-flashx	GLM-5.3 FlashX	fast	付费	true	高速多模态模型 · 快速图文分析
z-ai/glm-5.3-flashx-legal	GLM-5.3 FlashX Legal	special	付费	true	法律专用模型 · 合同与法律材料分析
nvidia/nemotron-3-ultra-550b-a55b:free	Nemotron 3 Ultra	flagship	免费	false	推理模型 · 复杂分析与任务规划
baidu/ernie-5.5-flash-preview:free	文心 5.5 Flash	reasoning	免费	-	推理模型 · 复杂指令与多步任务
nvidia/nemotron-3.5-super-vl:free	Nemotron 3.5 Super VL	reasoning	免费	true	多模态模型 · 图文理解与视觉问答
nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free	Nemotron 3 Nano Omni	reasoning	免费	true	多模态模型 · 分析图像、音频与视频
nvidia/nemotron-3.5-lightning:free	Nemotron 3.5 Lightning	fast	免费	false	推理模型 · 快速拆解任务与工具调用
google/gemma-4-31b-it:free	Gemma 4 31B	general	免费	true	多模态模型 · 图文分析与复杂问答
google/gemma-4-26b-a4b-it:free	Gemma 4 26B A4B	fast	免费	true	轻量多模态模型 · 图文提取与指令处理
particle-ai/particle-1:free	Particle-1	special	免费	true	代码模型 · 看图分析与软件工程任务
recursive/flint-v1.1:free	Flint 1.1	special	免费	false	代码模型 · 多轮编程与工具调用
liquid/lfm-3-1.7b:free	Liquid LFM3 1.7B	fast	免费	false	轻量模型 · 结构化输出与简单工具调用
openrouter/free	OpenRouter 免费路由	special	免费	-	免费路由 · 自动选择可用模型
```

`baidu`

```text
ernie-5.5-flash-preview	文心 5.5 Flash	flagship	付费	false	推理模型 · 快速分析与多步指令
ernie-light-dt-1.0	文心 Light DT 1.0	special	—	false	长文本模型 · 长文分析与资料归纳
ernie-4.5-turbo-128k	文心 4.5 Turbo 128K	special	—	-	长文本模型 · 阅读长材料与提炼要点
ernie-speed-128k	文心 ERNIE Speed 128K	special	免费	false	长文本模型 · 文档问答与内容归纳
ernie-speed-8k	文心 ERNIE Speed 8K	fast	免费	false	轻量模型 · 快速问答与短文本改写
ernie-lite-8k	文心 ERNIE Lite 8K	fast	免费	false	轻量模型 · 日常对话与内容整理
ernie-tiny-8k	文心 ERNIE Tiny 8K	fast	免费	false	轻量模型 · 短文本分类与简单提取
```

`huggingface`

```text
moonshotai/Kimi-K3.1-Pro	Kimi K3.1 Pro	flagship	付费	-	推理模型 · 长文分析与多步任务
deepseek-ai/DeepSeek-V4.1-Flash	DeepSeek V4.1 Flash	fast	付费	-	推理模型 · 图文分析与多步指令
```

`together`

```text
zai-org/GLM-5.3	GLM-5.3	flagship	付费	false	推理模型 · 长程任务与工具调用
moonshotai/Kimi-K3.1-Pro	Kimi K3.1 Pro	flagship	付费	-	推理模型 · 长文分析与多步任务
moonshotai/Kimi-K3	Kimi K3	flagship	付费	-	推理模型 · 长文推理与工具调用
tencent/Hy4	混元 Hy4	flagship	付费	-	多模态模型 · 图文理解与复杂任务
stepfun-ai/Step-5	Step 5	flagship	付费	-	推理模型 · 复杂分析与多步指令
zai-org/GLM-5.2	GLM-5.2	reasoning	付费	false	推理模型 · 代码与长程任务
meta-models/Muse-Spark-Open-816B-A42B	Muse Spark Open	reasoning	付费	-	通用模型 · 长文问答与工具调用
nvidia/NVIDIA-Nemotron-3.5-Super-VL	Nemotron 3.5 Super VL	reasoning	付费	true	多模态模型 · 图文理解与视觉问答
meta-models/Muse-Glimmer-30B	Muse Glimmer 30B	general	付费	-	通用模型 · 内容整理与多步指令
deepseek-ai/DeepSeek-V4.1-Flash	DeepSeek V4.1 Flash	fast	付费	-	推理模型 · 长文分析与多步指令
deepseek-ai/DeepSeek-V4.1-Flash-1017	DeepSeek V4.1 Flash 1017	fast	付费	-	推理模型 · 复杂指令与多步任务
deepseek-ai/DeepSeek-V4.1-Flash-1017-fast	DeepSeek V4.1 Flash 1017 高速版	fast	付费	-	高速推理 · 快速执行多步指令
zai-org/GLM-5.3-Flash	GLM-5.3 Flash	fast	付费	-	多模态模型 · 图文理解与日常问答
MiniMaxAI/MiniMax-M3.1-Flash	MiniMax M3.1 Flash	fast	付费	-	多模态模型 · 快速图文分析与代码问答
Qwen/Qwen3.5-9B	Qwen3.5 9B	fast	付费	-	轻量模型 · 简短问答与基础指令
thinkingmachines/Inkling-2-Small	Inkling 2 Small	general	付费	-	推理模型 · 复杂指令与多步任务
elorian-labs/glimpse-1.0	Glimpse 1.0	general	付费	-	长文本模型 · 阅读资料与提取信息
ricursive-ai/Ripple-65B-Preview	Ripple 65B	general	付费	-	推理模型 · 复杂问答与结构化输出
Prism-ML/Ternary-Bonsai-27B	Ternary Bonsai 27B	general	免费	-	指令模型 · 多步问答与结构化输出
```

</details>

<details>
<summary>展开一次工具调用的最小可测回复</summary>

下面是模拟上游的一次成功响应。测试环境准备三条示例名单并上传固定模板，将此响应作为带工具定义的聊天请求的回复。

```json
{
  "choices": [
    {
      "finish_reason": "tool_calls",
      "message": {
        "content": null,
        "tool_calls": [
          {
            "id": "fixture-edit-2",
            "type": "function",
            "function": {
              "name": "certgen_workspace",
              "arguments": "{\"actions\":[{\"op\":\"text\",\"scope\":2,\"values\":{\"fontSize\":26,\"x\":930}}]}"
            }
          }
        ]
      }
    }
  ]
}
```

下一轮应收到先前的 assistant tool call 和对应的 tool 消息。检查 `tool_call_id` 为 `fixture-edit-2`，并返回一个常规 `choices[0].message.content` 答复结束循环。此时统一字号仍为 28，第二张为 26、X 930。需要测试只读时，把参数换成 `{"actions":[{"op":"readWorkspace"}]}`，发送后聊天窗口应保持打开。

</details>

### 横线扫描与字形对齐

1. 从原始模板绘制白底 RGB 采样图，最长边最多 1440。逐像素计算与上下各 1 像素的较小色差，以及与上下最多 4 像素的较小色差，取两组的较大值。每次色差取 RGB 三个通道绝对差值的最大值。
2. 把同一行对比不低于 18 的像素聚成线段，允许的间断为 `max(2, round(水平像素数 × 0.005))`。最短线段 `max(12, ceil(宽 × 0.09))`，覆盖率至少 0.72。去掉贯穿左右 7% 边区的线，以及上下 11.5% 中宽度至少 62% 的候选。
3. 用长度、覆盖、对比度预排序。相邻 ±3 行且重叠达较短段 80% 的候选合并，保留靠上的顶部行。再结合线上空白、平行装饰线与边框距离重新排序。线上边缘密度取约 4.5% 图高的取样带；装饰可能性会把评分乘 0.23。
4. 每端最多修剪全段 4%。每一步比较端点邻近 3 个像素的平均对比，低于 `max(18, 0.4 × 线段平均对比)` 才向内移动。可见左端、可见右端加 1 再分别映射回原图并四舍五入；顶部行映射后向下取整。按模板版本缓存结果，候选编号排序后全局分配。`limit` 默认 8、上限 12；首位非装饰且比第二条分数高 15%，或第二条不存在／为装饰时，给出首选编号。
5. `align` 对选定名单逐项测量。中心 `M=(left+right)/2` 。按实际字形左右外延 `L、R` 修正 `X=clamp(round(M+(L-R)/2),0,W)`。明确提供 `lineY` 时算字底间距，默认 `gap=clamp(round((ascent+descent)×0.055),2,24)`。位置 `Y=max(0,floor(lineY-gap-descent+G))`。字顶部会越过模板上边缘时返回失败。省略 `lineY` 时只改 X。`align` 在当前字号下执行，超宽返回页码，`fit` 才按指定范围另算更小字号。
6. 整批默认把 `round(M)` 写入统一 X，将各页 Y 的下中位数写入统一 Y。每张的差异容忍量为 `max(1,round(F×0.06))`。X 偏差在容忍量内且统一位置满足边界（或两个位置都超出）时继承统一值。Y 合并判定使用原图坐标，`Y >= sharedY` 且差值在容忍量内时继承。其余仅给单张写偏差字段，保留无关覆盖。指定部分奖状时只写目标张。

常见问题可用三点定位。检测报告给的是原图坐标，字号输入用 900 px 参考宽度，字底由字形测量决定。把这三者统一当 CSS 像素会导致手机、预览和导出的位置不一致。

## 部署

### 本地与纯静态

从 v2 目录启动 HTTP 服务器，打开浏览器。浏览器也能直接打开 HTML 使用基本功能，由本地文件协议引起的存储、字体和权限差异按实际浏览器处理。

```sh
cd v2
python -m http.server 8000
```

访问 `http://127.0.0.1:8000/`。常规预览、草稿和导出可本地验证。此方式只提供静态文件，自带 Key 的连接仍取决于模型平台是否允许当前浏览器发请求。

### Cloudflare Pages

保持 Pages 项目根目录为 `v2`，把 `index.html` 与图标发布到站点根，同时让 Pages 读取同级 `functions/api`。不需要前端构建命令。部署后请求 `/api/config`，核对是否返回预期的平台、模型和可用状态，再测试对话。配置必须设置在实际使用的 Production 或 Preview 环境。Git 集成可用根目录 `v2`、输出目录 `.`，无框架构建步骤。需要非空构建命令时使用 `exit 0`。 [构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Functions 位置](https://developers.cloudflare.com/pages/functions/get-started/)

| 变量 | 填写方式 |
| --- | --- |
| `DEFAULT_API_KEY` | 站点上游凭证，设为 Secret |
| `DEFAULT_PROVIDER` | 平台键，如 `glm` |
| `DEFAULT_MODEL` | 对应平台的 API 模型 ID，如 `glm-4.6v-flash` |
| `CLOUDFLARE_ACCOUNT_ID` | `workers` 使用 32 位十六进制账户 ID |
| `AZURE_OPENAI_RESOURCE` | `azure` 使用资源短名称，模型填部署名 |
| `BEDROCK_REGION` | `bedrock` 使用区域，如 `us-east-1`，凭证适用于当前 OpenAI 兼容接口 |
| `ANTHROPIC_WORKSPACE_ID` | `claude` 的可选上游工作区头 |
| `DEFAULT_API_URL` | 旧部署兼容。未填 provider 时接受管理员固定的 HTTPS URL |

标准上游地址由平台键固定选择。`glm`、`openai` 等按键直接查表，Workers AI、Azure、Bedrock 按环境配置构造地址，未指定平台和兼容 URL 时落到 `glm`。请求正文中的模型 ID、API Key 和 URL 都不用于站点路由。下表列出这版的路由。

<details>
<summary>展开站点默认的上游地址</summary>

| 平台键 | 聊天接口 |
| --- | --- |
| `doubao` | `https://ark.cn-beijing.volces.com/api/v3/chat/completions` |
| `deepseek` | `https://api.deepseek.com/v1/chat/completions` |
| `qwen` | `https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions` |
| `kimi` | `https://api.moonshot.cn/v1/chat/completions` |
| `baidu` | `https://qianfan.baidubce.com/v2/chat/completions` |
| `stepfun` | `https://api.stepfun.com/v1/chat/completions` |
| `minimax` | `https://api.minimaxi.com/v1/text/chatcompletion_v2` |
| `hunyuan` | `https://tokenhub.tencentmaas.com/v1/chat/completions` |
| `glm` | `https://open.bigmodel.cn/api/paas/v4/chat/completions` |
| `spark` | `https://spark-api-open.xf-yun.com/v1/chat/completions` |
| `openai` | `https://api.openai.com/v1/chat/completions` |
| `gemini` | `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` |
| `claude` | `https://api.anthropic.com/v1/messages` |
| `nvidia` | `https://integrate.api.nvidia.com/v1/chat/completions` |
| `xai` | `https://api.x.ai/v1/chat/completions` |
| `groq` | `https://api.groq.com/openai/v1/chat/completions` |
| `mistral` | `https://api.mistral.ai/v1/chat/completions` |
| `cohere` | `https://api.cohere.ai/compatibility/v1/chat/completions` |
| `cerebras` | `https://api.cerebras.ai/v1/chat/completions` |
| `openrouter` | `https://openrouter.ai/api/v1/chat/completions` |
| `huggingface` | `https://router.huggingface.co/v1/chat/completions` |
| `together` | `https://api.together.xyz/v1/chat/completions` |
| `workers` | `https://api.cloudflare.com/client/v4/accounts/{account}/ai/v1/chat/completions` |
| `azure` | `https://{resource}.openai.azure.com/openai/v1/chat/completions` |
| `bedrock` | `https://bedrock-runtime.{region}.{domain}/openai/v1/chat/completions`，中国区用 `amazonaws.com.cn` |

</details>

### 接口约定

`GET /api/config` 返回 `{"available":false}` 或 `{"available":true,"provider":"glm","model":"glm-4.6v-flash"}`。其他方法返回 405。前端只读展示，不能以此证明上游现在可达。

`POST /api/chat` 使用 JSON。测试连接可用下面的最小正文。

```json
{"messages":[{"role":"user","content":"Reply OK."}],"max_tokens":128}
```

消息数 1–96，至少一个 user；请求最多 6 MiB，token 数取整数并限制到 1–4096，缺省 1800。支持 `system/user/assistant/tool`，user 可带最多 4 个文本或图像段。工具定义至多一个，名称必须是 `certgen_workspace`。tool 结果必须带有效 `tool_call_id`。上游 HTTPS POST 不跟随重定向，使用 40 秒超时。错误结构为 `{"error":{"message":"…"}}`，成功及错误均禁止缓存。4096 是代理的单次上限，前端自己的请求策略更小。

绝大多数平台使用 Bearer 和 OpenAI 兼容结构。Azure 使用 `api-key`，Claude 使用 `x-api-key` 及 `anthropic-version: 2023-06-01`，把 system 移出消息阵列，图片转换成 Base64 image block，tool result 转用户块，把 Claude 成功回复组装回 `choices[0].message`。OpenAI 部分模型、Azure、Cerebras 和 Groq 的 GPT-OSS 使用 `max_completion_tokens`；部分连接验证可降低推理。未被转换的上游状态、Content-Type 和 Retry-After 原样传递。状态定位如下。

| 现象 | 检查位置 |
| --- | --- |
| `/api/config` 404 或返回 HTML | 静态版本是否部署了 Functions，入口是否指向 v2 |
| 配置返回 `available:false` 或聊天 503 | 环境的 Key、模型 ID、平台键和平台特有变量 |
| 400／413／415 | 消息格式、请求体大小、图像格式 |
| 401／403／429 | 上游凭证、权限和额度。按 Retry-After 重试 |
| 502／504 | 出站网络、上游重定向、回复错误或超时 |
| 浏览器直连没有可读响应 | 先确认网络，再查平台直连与跨域设置 |

## 重建验收

### 从空目录实现

1. 写静态文档骨架和两张图标，按响应式矩阵搭页面及主题。让基本控件通过鼠标、键盘和手机触摸访问。
2. 完成模板与名单的独立读入，保留原有内容直到新输入完全验证通过。实现名单键和统一／覆盖两个层次，复用同一套 Canvas 排版给预览与导出。
3. 实现任务快照、编码、同名处理、ZIP、过期分包清理和旧批次确认。随后用 IndexedDB 实现模板和编辑草稿的原子读写。
4. 实现小助手的连接和最小工具协议，先跑通一次只读查询、一次写入，再加入截图、横线、导出和按字段撤销。用模拟上游完成后端验收，再接实际模型。
5. 同字体、浏览器、操作系统对比原版截图和成品。关键操作比较输入、状态、文件数、尺寸、顺序、字段和错误行为；跨浏览器按几何布局和渲染容差验收。

### 制作固定模板

在任意测试页生成下述 1800 × 1100 图。导出的 PNG 用作重建验收模板。白底是为了使线与边框的像素行为容易核对。

```js
const canvas = document.createElement('canvas');
canvas.width = 1800;
canvas.height = 1100;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#fff';
ctx.fillRect(0, 0, 1800, 1100);
ctx.fillStyle = '#263b36';
ctx.fillRect(35, 40, 1730, 3);
ctx.fillRect(424, 642, 952, 3);
canvas.toBlob(blob => {
  const href = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href, download: 'fixture.png' });
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
});
```

用这里的三条示例名单，先限定扫描区间为模板高度的 45%–70%。应排除顶部装饰线，主要候选的中心接近 X 900，顶部接近 Y 642。对采样、插值与取整预留约 2 个原图像素误差。给固定端点 `leftX:424`、`rightX:1376`、`lineY:642`、`gap:8` 执行对齐，统一 X 应为 900，字号 28 仍保持。用相同字族在导出 Canvas 中测量，字底应落在线上方；生成并解包后，三张都应是 1800 × 1100。

| 用例 | 操作 | 验收标准 |
| --- | --- | --- |
| 表头与长名称 | CSV 前放日期说明，填写 `序号,班级,学生姓名`；数据用示例名称和重名 | 字符原样入名单，日期和序号未被误用，重名成品分开 |
| 坏图后重试 | 正常模板后读损坏的图，再重新选择有效图片 | 前一次保留原预览，后一次可成功加载 |
| 单张覆盖 | 单独把第二张改成 26、X 930，关闭模式并往返翻页 | 第二张保存改动，其他张用统一设置；恢复或取消行为符合上表 |
| 快照与旧批 | 生成后修改名单或颜色，直接点下载 | 提示确认上一批，确认后文件仍属于原批 |
| 草稿恢复 | 调整第二张，刷新，选择恢复 | 模板、名单、字号与单张覆盖一起回来 |
| 草稿丢弃 | 同一草稿下次选择丢弃，再刷新 | 该草稿不再提示 |
| 含三条历史查询 | 单轮发三项历史请求，含一个非法单项 | 保留各查询顺序，成功各自返回，失败单项明确报告 |
| 工具对象 | 在第 1 张发请求，等待时手动翻到第 2 张，模拟返回 `text current` | 修改第 1 张；若模型先执行 `select target:2`，才切换对象 |
| 场景回归 | 390 px 切换主题、滑动日志内容区、展开聊天与模型菜单 | 日志滑动不带动整页，内容区与菜单保持可读，窄屏保留翻页与完整尺寸 |
| 后端协议 | 模拟上游成功、重定向、缺配置及错误消息结构 | 依次得到正常内容、502、503、400；请求正文 model 不能改变上游路由 |

本次核对使用示例模板在桌面浏览器运行横线检测及坐标对齐，检测候选首位为 `leftX=424、rightX=1378、lineY=641`，该结果来自首页演示模板。指定端点和 `gap=8` 后，三张字号保持 28，统一位置为 `(900,608)`。手册中的白底固定模板也已复测，扫描区 45%–70% 的唯一候选为 `(424,1376,641)`，即 X 900、顶部 Y 641。三张 JPG 批次的 ZIP 在首页验收已打开核对。本地 HTTP 环境中，草稿恢复找回了三条记录，第二张恢复为字号 26，统一字号保持 28。浏览器小助手另通过模拟聊天接口完成了「先读工作区，再将第二张改成字号 26、X 930」，执行后回到聊天，统一字号保持 28。站点接口使用模拟上游验证了配置、固定路由、成功回复、非法消息、缺配置和重定向。表中其余项目是重建验收项，实际设备权限、真机触控、字体差异、真实模型调用和独立重建结果需另行验证。
