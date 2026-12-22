# 工作论文（Working Papers）

半面奖评选委员会的工作论文，统一放在 `papers/` 下，每篇一个目录，按编号命名。
论文定稿后发布到官网「公报 · 通讯」（`kind: "dispatch"`），正文与图随站点展示，PDF 作为附件。

编号格式：`WP-HF-<年份>-<两位序号>`，如 `WP-HF-2026-01`。序号全奖连续递增，不按年份重置。

## 目录结构

```
papers/
├── README.md               本文件：规范与流程
├── build.py                通用构建脚本：图 → LaTeX（中英）→ dist/
├── publish.py              发布脚本：生成公报·通讯站点文件（md + 图 + PDF）
├── shared/
│   └── halface-paper.sty   共享版式（中英两版共用）—— 格式固定在这里，改版式只改这一处
├── template/               新论文模板：整目录复制为 papers/WP-HF-YYYY-NN
└── WP-HF-2026-01/          第一篇：Interest Is All You Need
    ├── paper.json          元数据：id / slug / langs / title / date
    ├── README.md           本篇说明：结构、修改记录
    ├── src/zh/main.tex     中文版（ctexart + XeLaTeX）
    ├── src/en/main.tex     英文版（article + XeLaTeX）
    ├── scripts/make_figures.py   插图生成（matplotlib，中英各一套）
    ├── figures/{zh,en}/    图产物：矢量 PDF（给 LaTeX）+ 300dpi PNG（给 md/官网）
    ├── dist/{zh,en}/       交付物：*.<lang>.pdf、*.<lang>.md、figures/*.png
    └── archive/            历史草稿
```

## 固定格式

- **版式**：全部来自 `papers/shared/halface-paper.sty`，各篇的 `main.tex` 只管元数据、字体与正文，不改版式。站点三色：藏青 `#1B2A6B`、金 `#C9A961`、深金 `#A87C1F`、米白 `#F5F2EC`；西文 Libertinus，中文正文宋体、标题黑体、强调楷体；A4。
- **结构**：标题块（kicker：`半面奖评选委员会 · 工作论文　WP-HF-YYYY-NN` / `Halface Prize Selection Committee · Working Paper　...`）→ 摘要框（中英双语各一，中文本在前 / 英文摘要在前，另一语言附后）→ 正文 → 参考文献 → 附录。
- **署名**：中文用「半面、匿名者、鼠道难」，英文用 `Halface` 等；全站中文一律「半面」、英文一律 `Halface`。通讯邮箱 `halface@agent.qq.com`。
- **图**：`scripts/make_figures.py` 同时输出 `figures/<lang>/<name>.pdf`（矢量）与 `.png`（300 dpi）；md 里用相对路径 `figures/<name>.png`。
- **Markdown 版**：`dist/{zh,en}/<slug>-<lang>.md` 与 LaTeX 源手工同步维护（同一套正文、表格、图），构建脚本不生成也不覆盖它。格式约定：首行 `# 主标题`，标题块以单独一行 `---` 结束；正文用 `$...$` / `$$...$$` 写公式（官网用 KaTeX 渲染）。

## 新建一篇

```bash
cp -r papers/template papers/WP-HF-YYYY-NN
```

1. 改 `paper.json`：`id`、`slug`（kebab-case，用于文件名）、`title.zh` / `title.en`、`date`。
2. 改 `src/zh/main.tex` 与 `src/en/main.tex`：元数据块、摘要、正文；中英两版必须对应。
3. 写 `scripts/make_figures.py`（没有图也可先留空，`build.py` 会跳过）。
4. 构建（需要 TeX Live + Python 3 的 matplotlib/numpy；Windows 字体宋体/黑体/楷体）：

```bash
python papers/build.py WP-HF-YYYY-NN                  # 全量
python papers/build.py WP-HF-YYYY-NN --skip-figures   # 只改文字时跳过重画图
```

5. 在 `dist/{zh,en}/` 写/同步 markdown 版（模板见 WP-HF-2026-01）。
6. 发布到官网（见下）。

## 发布到公报 · 通讯

```bash
python papers/publish.py WP-HF-YYYY-NN --date 2026-MM-DD            # 预演，打印计划与条目
python papers/publish.py WP-HF-YYYY-NN --date 2026-MM-DD --write    # 写入 public/
```

脚本固定做这些事：

| 项 | 规则 |
| --- | --- |
| 公报 id | `<date>-wp-<slug>` |
| 正文文件 | `public/content/bulletin/<id>.md` 与 `<id>.en.md` |
| 正文内容 | `dist` md 去掉标题块（第一个 `---` 及之前）——详情页抬头已渲染类别、日期、标题；改在正文最上方（摘要之上）放一行「半面奖评选委员会 · 工作论文　WP-HF-YYYY-NN」 |
| 图片 | `figures/figX.png` 改写到 `content/bulletin/<id>/<lang>/figX.png`，资源拷到对应位置 |
| PDF 附件 | `public/content/bulletin/<id>/<id>-<lang>.pdf`，正文末尾统一追加「附件 / Attachment」一节 |
| 元数据 | **不自动改** `src/data/bulletin.js`；脚本打印带 `kind: "dispatch"` 的条目，手工粘到 `bulletins` 数组最前面。条目标题只显示论文主标题——不加「工作论文 + 编号」前缀，也不加副标题（`paper.json` 的 `title` 截掉中文 `——` 后半段 / 英文第一个 `: ` 后半段） |

发布后：`npm run check` 必须通过；`npm run build` 后本地 `npm run dev` 看一眼公式（KaTeX）、表格、图是否正常。
开奖内容只在获奖名单出现；工作论文只在公报·通讯出现，两边不重复。

## 已知约束

- 中文版在 macOS / Linux 上编译时，把 `main.tex` 里的 `SimSun / SimHei / KaiTi` 换成机器上已装的 CJK 字体（如 Noto Serif SC / Noto Sans SC），matplotlib 字体在 `make_figures.py` 的 `set_fonts()` 里改。
- 官网 MarkdownBody 已启用 `remark-math` + `rehype-katex`（样式与字体随 npm 包本地打包）。公式不支持的命令会在页面显示为红色原文，发布前先本地预览。
- `documents/` 是本机私有素材（gitignore），工作论文不放那里。`papers/` 进仓库，是公开内容。
