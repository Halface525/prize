#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
工作论文插图生成脚本模板。

每张图输出两种格式、两种语言：
  figures/<lang>/<name>.pdf   矢量，给 LaTeX
  figures/<lang>/<name>.png   300 dpi，给 Markdown / 官网

被 papers/build.py 调用（也可单独运行：python papers/<ID>/scripts/make_figures.py）。
站点同款配色（与 papers/shared/halface-paper.sty、src/index.css 一致）：
  藏青 #1B2A6B　金 #C9A961　深金 #A87C1F　米白 #F5F2EC
"""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FIG = ROOT / "figures"

NAVY = "#1B2A6B"
GOLD = "#C9A961"
GOLD_D = "#A87C1F"
CREAM = "#F5F2EC"
GRAY = "#5B6478"

plt.rcParams.update(
    {
        "font.size": 9,
        "mathtext.fontset": "stix",
        "pdf.fonttype": 42,
        "ps.fonttype": 42,
        "savefig.bbox": "tight",
        "savefig.pad_inches": 0.04,
    }
)


def set_fonts(lang: str):
    if lang == "zh":
        plt.rcParams["font.family"] = ["Microsoft YaHei", "SimHei", "DejaVu Sans"]
        plt.rcParams["axes.unicode_minus"] = False
    else:
        plt.rcParams["font.family"] = ["Times New Roman", "DejaVu Serif"]


def save(fig, name: str, lang: str):
    out = FIG / lang
    out.mkdir(parents=True, exist_ok=True)
    fig.savefig(out / f"{name}.pdf")
    fig.savefig(out / f"{name}.png", dpi=300)
    plt.close(fig)


def fig_example(lang: str):
    set_fonts(lang)
    fig, ax = plt.subplots(figsize=(4.2, 2.6))
    ax.plot([0, 1], [0, 1], color=NAVY)
    ax.set_title("示例图" if lang == "zh" else "Example figure", color=NAVY)
    save(fig, "fig1_example", lang)


if __name__ == "__main__":
    for lg in ("zh", "en"):
        fig_example(lg)
        print(f"[ok] figures generated for {lg}")
