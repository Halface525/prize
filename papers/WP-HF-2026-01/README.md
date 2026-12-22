# Interest Is All You Need — 工作论文

**半面奖评选委员会 · 工作论文　WP-HF-2026-01**

- **标题**：兴趣就是你所需要的一切——AI 时代的内卷贬值、有趣升值与探索的回归
  *(Interest Is All You Need: On the Depreciation of Involution and the Revaluation of the Interesting in the Age of Artificial Intelligence)*
- **作者**：半面　匿名者　鼠道难
- **机构**：半面奖评选委员会
- **通讯邮箱**：halface@agent.qq.com
- **日期**：2026 年 12 月
- **版权与声明**：作者即半面奖评选委员会全体委员；第 7 节为本委员会自身的制度实践（文中有利益冲突声明）。本文为理论与评论性文章，无新的一手数据；所引文献均为真实公开出版物；第 5 节模型为示意性推导，参数未标定。

通用规范（编号、模板、构建、发布到公报·通讯）见上一级 [`papers/README.md`](../README.md)。

---

## 一、成品（`dist/`）

| 语言 | PDF | Markdown |
| --- | --- | --- |
| 中文 | `dist/zh/interest-is-all-you-need-zh.pdf`（14 页，A4） | `dist/zh/interest-is-all-you-need-zh.md` |
| English | `dist/en/interest-is-all-you-need-en.pdf`（17 页，A4） | `dist/en/interest-is-all-you-need-en.md` |

Markdown 版内嵌图片引用 `figures/*.png`（已随 md 放在同一目录下的 `figures/` 中）。
官网发布由 `papers/publish.py` 统一处理（见第五节）。

## 二、论文结构

1. 引言：从 attention 到 interest（图 1：执行—探索分工框架）
2. 概念界定与理论资源（定义 1 内卷 / 定义 2 有趣；表 1：概念对照）
3. 内卷为何贬值：三条机制（图 2：机制链）
4. 有趣为何升值：探索作为新的稀缺要素（图 3：softmax 注意力分配隐喻）
5. 一个示意性的形式化模型（命题 1–4；图 4：比较静态）
6. 反驳与适用边界（表 2：可检验含义）
7. 制度实践：半面奖（表 3：规则与「不指标化」原则的对应）
8. 结论
9. 声明、参考文献（22 条，均为真实文献）、附录 A（命题 1–4 的证明）

## 三、目录结构

```
papers/WP-HF-2026-01/
├── paper.json            元数据：id / slug / langs / title / date
├── README.md             本文件
├── src/zh/main.tex       中文版 XeLaTeX 源文件（ctexart）
├── src/en/main.tex       英文版 XeLaTeX 源文件（article）
├── scripts/make_figures.py   4 张图的 matplotlib 生成脚本（中英两套）
├── figures/{zh,en}/      fig*.pdf (矢量) + fig*.png (300dpi)
├── dist/                 最终交付物（PDF + Markdown + PNG 图）
└── archive/              第一版 Markdown 草稿（已被本版取代）
```

共享版式 `halface-paper.sty` 在 `papers/shared/`，构建脚本在 `papers/build.py`，不属于本篇。

## 四、如何重新构建

环境：TeX Live（`xelatex`、`ctex`/`xeCJK`、`libertinus`、`tcolorbox`、`titlesec`、`natbib`、`booktabs`、`tabularx`、`hyperref` 等）+ Python 3（`matplotlib`、`numpy`）。中文字体使用 Windows 系统自带宋体 / 黑体 / 楷体。

```bash
python papers/build.py WP-HF-2026-01                  # 重新生成全部图 + 编译中英文 PDF + 拷贝产物到 dist/
python papers/build.py WP-HF-2026-01 --skip-figures   # 只改文字时跳过重画图
```

> 若在 macOS / Linux 上编译：把 `src/zh/main.tex` 与 `src/en/main.tex` 里的
> `SimSun / SimHei / KaiTi` 换成机器上已装的 CJK 字体（如 Noto Serif SC / Noto Sans SC），
> matplotlib 字体在 `scripts/make_figures.py` 的 `set_fonts()` 中改。

**注意**：Markdown 版与 LaTeX 版正文一致，但 md 是手工维护的平行版本（`dist/{zh,en}/*.md`）。
修改正文时请同步改 `.tex` 与 `.md`；修改图片时只改 `scripts/make_figures.py` 后重跑 `build.py` 即可。

### 版式（`papers/shared/halface-paper.sty`）

- 站点同款三色：藏青 `#1B2A6B`、金 `#C9A961`、深金 `#A87C1F`，摘要用米白 `#F5F2EC` 底 + 金色左线
- 西文 Libertinus（Serif / Math），中文正文宋体、标题黑体、强调楷体
- A4，页边距 2.55 cm；金色页眉细线 + 页脚居中页码；章节号阿拉伯数字 + 金色细线
- `\usepackage[zh]` / `\usepackage[en]` 切换中英文定理体（中文直立、英文斜体）

## 五、发布到官网「公报 · 通讯」

```bash
python papers/publish.py WP-HF-2026-01 --date 2026-12-22 --write
```

脚本把中英两版 md 转成站点正文（去标题块）、把图与 PDF 拷进 `public/content/bulletin/<id>/`、在正文末尾追加附件链接，并打印需要手工加到 `src/data/bulletin.js` 的 `dispatch` 条目。规则详见 [`papers/README.md`](../README.md)。官网的 `MarkdownBody` 已启用 KaTeX，正文里的 `$...$` / `$$...$$` 会正常渲染。

## 六、四张图

| 图 | 文件 | 内容 |
| --- | --- | --- |
| 图 1 | `fig1_framework` | 从注意力到兴趣：机器（执行/利用）—人（方向/探索）分工框架 |
| 图 2 | `fig2_mechanisms` | 内卷贬值三条机制 vs 有趣升值三条机制 → 释放命题 |
| 图 3 | `fig3_softmax` | 兴趣作为 query：β=0/1/4 下的 softmax 注意力权重分布（概念隐喻） |
| 图 4 | `fig4_model` | 示意模型比较静态：(a) 不同奖池 R 下的探索份额 x\*(A)；(b) 探索回报与内卷奖池的交叉阈值 |

图 4 参数为示意值（未经标定）：n=3, b=0.06, κ=0.45, ρ(A)=[1+e^{2(A−2.5)}]^{-1}, c(A)=0.35A/(A+1.6)，图注中已注明。

## 七、主要修改记录

- v1（草稿）：Markdown 初稿，`archive/` 留存
- v2（本版）：定稿为工作论文；作者/机构署名；LaTeX 模板化（中英双语）；修正命题 1、3 证明；
  增加附录 A 证明、表 1–3、图 1–4；统一利益冲突声明与「方法与限度」声明；同步 md 版
- 迁入 `prize/papers/`：共享版式抽到 `papers/shared/`，通用构建与发布脚本上移；作者名统一为「半面　匿名者　鼠道难」
