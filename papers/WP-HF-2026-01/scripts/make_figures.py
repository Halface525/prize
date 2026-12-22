#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Interest Is All You Need — 论文插图生成脚本
Generates all figures (Chinese + English variants) as vector PDF (for LaTeX)
and 300-dpi PNG (for Markdown / web).

Run:  python scripts/make_figures.py
"""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

ROOT = Path(__file__).resolve().parent.parent
FIG = ROOT / "figures"

# ---------------------------------------------------------------- palette
NAVY = "#1B2A6B"
GOLD = "#C9A961"
GOLD_D = "#A87C1F"
CREAM = "#F5F2EC"
INK = "#1A1A1A"
GRAY = "#5B6478"
TERRA = "#A65A3A"
NAVY_BG = "#EAEDF6"
GOLD_BG = "#F8F2E3"
TERRA_BG = "#F7EDE7"
GRID = "#C9CDD8"

plt.rcParams.update(
    {
        "font.size": 9,
        "axes.edgecolor": "#8A8F9E",
        "axes.linewidth": 0.7,
        "mathtext.fontset": "stix",
        "pdf.fonttype": 42,
        "ps.fonttype": 42,
        "savefig.bbox": "tight",
        "savefig.pad_inches": 0.04,
    }
)


def set_fonts(lang: str):
    """Fonts: Times New Roman for EN, Microsoft YaHei + Times for ZH."""
    if lang == "zh":
        plt.rcParams["font.family"] = ["Microsoft YaHei", "SimHei", "DejaVu Sans"]
        plt.rcParams["font.serif"] = ["Microsoft YaHei", "SimSun", "DejaVu Serif"]
        plt.rcParams["axes.unicode_minus"] = False
    else:
        plt.rcParams["font.family"] = ["Times New Roman", "DejaVu Serif"]
        plt.rcParams["font.serif"] = ["Times New Roman", "DejaVu Serif"]


def save(fig, name: str, lang: str):
    out = FIG / lang
    out.mkdir(parents=True, exist_ok=True)
    fig.savefig(out / f"{name}.pdf")
    fig.savefig(out / f"{name}.png", dpi=300)
    plt.close(fig)


# ---------------------------------------------------------------- helpers
def rbox(ax, cx, cy, w, h, text, fc="white", ec=NAVY, tc=INK,
         fs=8.4, weight="normal", lw=1.0, rounding=1.6, zorder=3):
    """Rounded box centred at (cx, cy) in data coordinates (0-100 axes)."""
    patch = FancyBboxPatch(
        (cx - w / 2, cy - h / 2), w, h,
        boxstyle=f"round,pad=0,rounding_size={rounding}",
        linewidth=lw, edgecolor=ec, facecolor=fc, zorder=zorder,
    )
    ax.add_patch(patch)
    ax.text(cx, cy, text, ha="center", va="center", fontsize=fs,
            color=tc, weight=weight, zorder=zorder + 1, linespacing=1.35)
    return patch


def arrow(ax, p0, p1, color=NAVY, lw=1.4, style="-|>", ms=9, shrinkA=0, shrinkB=0,
          zorder=2, ls="-", connectionstyle="arc3,rad=0"):
    a = FancyArrowPatch(
        p0, p1, arrowstyle=style, mutation_scale=ms, linewidth=lw,
        color=color, shrinkA=shrinkA, shrinkB=shrinkB, zorder=zorder,
        linestyle=ls, connectionstyle=connectionstyle,
    )
    ax.add_patch(a)


def blank_axes(figsize):
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis("off")
    return fig, ax


# ================================================================ Figure 1
# Research framework: machine (attention / execution) vs human (interest / direction)
def fig1(lang: str):
    set_fonts(lang)
    zh = lang == "zh"
    fig, ax = blank_axes((6.8, 3.15))
    ax.set_ylim(0, 80)

    # left: machine
    rbox(ax, 22, 50, 36, 50, "", fc=GOLD_BG, ec=GOLD_D, lw=1.2, rounding=2.0)
    ax.text(22, 69.5, "机器：注意力的分配" if zh else "Machine: allocation of attention",
            ha="center", va="center", fontsize=9.4, weight="bold", color=GOLD_D)
    ax.plot([6.5, 37.5], [62.5, 62.5], color=GOLD, lw=0.8)
    ax.text(22, 44.5,
            ("执行与优化（Exploitation）\n\n"
             "• 给定目标，搜索最优解\n"
             "• 可编码、可验证的任务\n"
             "• 边际执行成本 → 0") if zh else
            ("Execution & exploitation\n\n"
             "• Given a goal, search for the optimum\n"
             "• Codifiable, verifiable tasks\n"
             "• Marginal cost of execution → 0"),
            ha="center", va="center", fontsize=7.8, color=INK, linespacing=1.55)

    # right: human
    rbox(ax, 78, 50, 36, 50, "", fc=NAVY_BG, ec=NAVY, lw=1.2, rounding=2.0)
    ax.text(78, 69.5, "人：兴趣的分配" if zh else "Human: allocation of interest",
            ha="center", va="center", fontsize=9.4, weight="bold", color=NAVY)
    ax.plot([62.5, 93.5], [62.5, 62.5], color=GOLD, lw=0.8)
    ax.text(78, 44.5,
            ("方向与探索（Exploration）\n\n"
             "• 兴趣：提出问题、定义目标\n"
             "• 非冗余、默会、承担\n"
             "• 与机器互补：定义「做什么」") if zh else
            ("Direction & exploration\n\n"
             "• Interest: pose questions, frame goals\n"
             "• Non-redundant, tacit, accountable\n"
             "• Complementary: defines “what to do”"),
            ha="center", va="center", fontsize=7.8, color=INK, linespacing=1.55)

    # arrows between
    arrow(ax, (59.5, 58), (40.5, 58), color=NAVY, lw=1.5, ms=11)
    ax.text(50, 59.4, "问题 / 目标（query）" if zh else "questions / goals (query)",
            ha="center", va="bottom", fontsize=6.5, color=NAVY)
    arrow(ax, (40.5, 39), (59.5, 39), color=GOLD_D, lw=1.5, ms=11)
    ax.text(50, 40.4, "答案 / 执行（output）" if zh else "answers / execution (output)",
            ha="center", va="bottom", fontsize=6.5, color=GOLD_D)

    # bottom band
    rbox(ax, 50, 9, 92, 10.0,
         ("稀缺性反转：当执行成本 → 0，方向的价值 ↑" if zh
          else "Scarcity reversal: as execution costs → 0, the value of direction ↑"),
         fc=NAVY, ec=NAVY, tc="white", fs=9.0, weight="bold", rounding=1.8)

    save(fig, "fig1_framework", lang)


# ================================================================ Figure 2
# Two chains: involution depreciation (left) vs interest appreciation (right)
def fig2(lang: str):
    set_fonts(lang)
    zh = lang == "zh"
    fig, ax = blank_axes((6.8, 4.25))

    # origin pill
    rbox(ax, 50, 94, 34, 7.5,
         "人工智能能力 A ↑" if zh else "AI capability  A ↑",
         fc=NAVY, ec=NAVY, tc="white", fs=9.2, weight="bold", rounding=1.8)

    # column headers
    ax.text(25, 84.5, "内卷：三条贬值机制" if zh else "Involution: three depreciation channels",
            ha="center", va="center", fontsize=9.2, weight="bold", color=TERRA)
    ax.text(75, 84.5, "有趣：三条升值机制" if zh else "Interest: three appreciation channels",
            ha="center", va="center", fontsize=9.2, weight="bold", color=NAVY)

    left = (
        ["① 可验证任务被替代", "② 信号生产成本下降", "③ 位置奖池 ρ(A)R 收缩"]
        if zh else
        ["1 · Verifiable tasks are substituted",
         "2 · Cost of producing signals falls",
         "3 · Positional prize pool ρ(A)R shrinks"]
    )
    right = (
        ["① 执行的边际成本 → 0", "② 问题、方向、鉴赏力成为稀缺要素", "③ 与 AI 互补：c′(A) > 0"]
        if zh else
        ["1 · Marginal cost of execution → 0",
         "2 · Questions, direction, taste become scarce",
         "3 · Complementary to AI: c′(A) > 0"]
    )

    ys = [73, 60, 47]
    for i, y in enumerate(ys):
        rbox(ax, 25, y, 40, 8.6, left[i], fc=TERRA_BG, ec=TERRA, fs=8.2)
        rbox(ax, 75, y, 40, 8.6, right[i], fc=NAVY_BG, ec=NAVY, fs=8.2)
        if i < 2:
            arrow(ax, (25, y - 4.5), (25, ys[i + 1] + 4.5), color=TERRA, lw=1.2, ms=8)
            arrow(ax, (75, y - 4.5), (75, ys[i + 1] + 4.5), color=NAVY, lw=1.2, ms=8)

    # arrows from origin
    arrow(ax, (40, 90.3), (25, 88.6), color=GRAY, lw=1.0, ms=8,
          connectionstyle="arc3,rad=-0.15")
    arrow(ax, (60, 90.3), (75, 88.6), color=GRAY, lw=1.0, ms=8,
          connectionstyle="arc3,rad=0.15")

    # terminal boxes
    rbox(ax, 25, 33, 40, 8.6,
         "内卷边际回报 ↓" if zh else "Marginal return to involution ↓",
         fc=TERRA, ec=TERRA, tc="white", fs=8.8, weight="bold")
    rbox(ax, 75, 33, 40, 8.6,
         "有趣边际回报 ↑" if zh else "Marginal return to interest ↑",
         fc=NAVY, ec=NAVY, tc="white", fs=8.8, weight="bold")
    arrow(ax, (25, 42.5), (25, 37.6), color=TERRA, lw=1.2, ms=8)
    arrow(ax, (75, 42.5), (75, 37.6), color=NAVY, lw=1.2, ms=8)

    # bottom band: release proposition
    rbox(ax, 50, 12, 92, 10.5,
         ("释放命题：外部竞赛退潮，被抑制的探索本能重新浮出" if zh
          else "Release: as positional contests recede, the suppressed instinct to explore resurfaces"),
         fc=CREAM, ec=GOLD, tc=NAVY, fs=8.8, weight="bold", rounding=1.8)
    arrow(ax, (25, 28.4), (40, 17.5), color=TERRA, lw=1.0, ms=8,
          connectionstyle="arc3,rad=0.15")
    arrow(ax, (75, 28.4), (60, 17.5), color=NAVY, lw=1.0, ms=8,
          connectionstyle="arc3,rad=-0.15")

    save(fig, "fig2_mechanisms", lang)


# ================================================================ Figure 3
# Softmax metaphor: interest as the query; temperature = willingness to deviate
def fig3(lang: str):
    set_fonts(lang)
    zh = lang == "zh"
    scores = np.array([0.20, 0.45, 1.60, 0.30, 0.95, 0.25, 0.55, 0.10])
    betas = [0.0, 1.0, 4.0]
    titles = (
        ["β = 0：无 query，均匀分配（噪声）", "β = 1：温和聚焦", "β = 4：强烈聚焦于真正关心之处"]
        if zh else
        ["β = 0: no query, uniform (noise)", "β = 1: gentle focus", "β = 4: sharp focus on what matters"]
    )
    fig, axes = plt.subplots(1, 3, figsize=(6.8, 2.35), sharey=True)
    x = np.arange(1, len(scores) + 1)
    for ax, beta, t in zip(axes, betas, titles):
        z = beta * scores
        w = np.exp(z - z.max())
        w = w / w.sum()
        cols = [GOLD if i == np.argmax(scores) else NAVY for i in range(len(scores))]
        bars = ax.bar(x, w, color=cols, width=0.72, edgecolor="white", linewidth=0.6)
        ax.set_title(t, fontsize=7.9, color=NAVY, pad=6)
        ax.set_xticks(x)
        ax.set_xticklabels([str(i) for i in x], fontsize=7)
        ax.set_ylim(0, 1.02)
        ax.spines[["top", "right"]].set_visible(False)
        ax.tick_params(axis="y", labelsize=7, colors=GRAY)
        ax.tick_params(axis="x", colors=GRAY)
        for b, wi in zip(bars, w):
            if wi > 0.06:
                ax.text(b.get_x() + b.get_width() / 2, wi + 0.02, f"{wi:.2f}",
                        ha="center", va="bottom", fontsize=6.6, color=INK)
    axes[0].set_ylabel("注意力权重  α" if zh else "attention weight  α", fontsize=7.8, color=GRAY)
    fig.supxlabel("候选方向 $i$（相关性分数 $s_i$ 固定）" if zh else
                  "candidate direction $i$  (affinity scores $s_i$ fixed)",
                  fontsize=7.8, color=GRAY, y=0.01)
    fig.suptitle(
        r"$\alpha_i=\mathrm{softmax}(\beta\,s_i)=\exp(\beta s_i)/\sum_j \exp(\beta s_j)$",
        fontsize=8.6, color=INK, y=1.04,
    )
    fig.tight_layout()
    save(fig, "fig3_softmax", lang)


# ================================================================ Figure 4
# Comparative statics of the illustrative model
def fig4(lang: str):
    set_fonts(lang)
    zh = lang == "zh"

    n = 3
    b = 0.06
    kappa = 0.45

    def rho(A):
        return 1.0 / (1.0 + np.exp(2.0 * (A - 2.5)))

    def cfun(A):
        return 0.35 * A / (A + 1.6)

    def rstar(A, R):
        rhs = b + cfun(A)
        L = (n - 1) * rho(A) * R / n**2
        # f(x) = kappa*x + L/(1-x) - rhs, strictly increasing on [0,1)
        if L >= rhs:          # f(0) >= 0 -> optimum at corner x* = 0
            return 0.0
        lo, hi = 0.0, 0.999999
        for _ in range(80):
            mid = 0.5 * (lo + hi)
            f = kappa * mid + L / (1 - mid) - rhs
            if f > 0:
                hi = mid
            else:
                lo = mid
        return 0.5 * (lo + hi)

    A = np.linspace(0, 5, 401)

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.8, 2.75))

    # ---- panel (a): equilibrium exploration share x*(A) for three prize levels
    Rs = [0.5, 1.0, 2.0]
    Rcols = [GOLD, NAVY, TERRA]
    Rnames = (
        ["R = 0.5（低奖池）", "R = 1.0（基准）", "R = 2.0（高奖池）"] if zh
        else ["R = 0.5 (small pool)", "R = 1.0 (baseline)", "R = 2.0 (large pool)"]
    )
    for R, col, nm in zip(Rs, Rcols, Rnames):
        xvals = np.array([rstar(a, R) for a in A])
        ax1.plot(A, xvals, color=col, lw=1.7, label=nm)
    ax1.axhline(0.5, color=GRAY, lw=0.8, ls=(0, (3, 2)))
    ax1.text(4.95, 0.52, r"$x^*=1/2$", ha="right", va="bottom", fontsize=7.4, color=GRAY)
    ax1.set_xlabel("人工智能能力 A" if zh else "AI capability  A", fontsize=8.2)
    ax1.set_ylabel("探索份额  $x^*(A)$" if zh else "exploration share  $x^*(A)$", fontsize=8.2)
    ax1.set_xlim(0, 5)
    ax1.set_ylim(-0.02, 1.0)
    ax1.tick_params(labelsize=7.2, colors=GRAY)
    ax1.spines[["top", "right"]].set_visible(False)
    ax1.grid(axis="y", color=GRID, lw=0.5, alpha=0.6)
    ax1.legend(fontsize=6.9, frameon=False, loc="upper left")
    ax1.set_title("(a) " + ("均衡中的探索份额" if zh else "Equilibrium exploration share"),
                  fontsize=8.6, color=NAVY, pad=6)

    # ---- panel (b): crossing of the two curves (baseline R = 1)
    R = 1.0
    expl = b + cfun(A)                          # reward to exploration
    inv = (n - 1) * rho(A) * R / n**2            # per-capita positional pool
    ax2.plot(A, expl, color=GOLD_D, lw=1.8)
    ax2.plot(A, inv, color=TERRA, lw=1.8)
    diff = expl - inv
    idx = np.argmax(diff > 0)
    Ac = A[idx]
    ax2.axvline(Ac, color=GRAY, lw=0.8, ls=(0, (3, 2)))
    ax2.plot([Ac], [expl[idx]], marker="o", ms=4.5, color=NAVY, zorder=5)
    ax2.annotate(r"$\bar{A}$" + ("：探索开启" if zh else ": exploration opens"),
                 xy=(Ac, expl[idx]), xytext=(0.15, 0.44),
                 fontsize=7.4, color=NAVY,
                 arrowprops=dict(arrowstyle="-", color=NAVY, lw=0.7))
    ax2.axvspan(Ac, 5, color=NAVY, alpha=0.06)
    ax2.axvspan(0, Ac, color=TERRA, alpha=0.06)
    ax2.text(Ac / 2, 0.86, "全员内卷区" if zh else "corner:\nall involution",
             ha="center", va="center", fontsize=7.0, color=TERRA)
    ax2.text((Ac + 5) / 2, 0.86, "探索开启" if zh else "exploration\nregion",
             ha="center", va="center", fontsize=7.0, color=NAVY)
    box_style = dict(boxstyle="round,pad=0.25", fc="white", ec="none", alpha=0.85)
    ax2.text(4.93, 0.365, "探索回报  $b+c(A)$" if zh else "exploration payoff  $b+c(A)$",
             ha="right", va="bottom", fontsize=7.0, color=GOLD_D, bbox=box_style)
    ax2.text(3.05, 0.115,
             "内卷奖池份额  $(n-1)\\rho(A)R/n^2$" if zh
             else "positional pool share  $(n-1)\\rho(A)R/n^2$",
             ha="left", va="bottom", fontsize=6.7, color=TERRA, bbox=box_style)
    ax2.set_xlabel("人工智能能力 A" if zh else "AI capability  A", fontsize=8.2)
    ax2.set_ylabel("边际回报" if zh else "marginal payoff", fontsize=8.2)
    ax2.set_xlim(0, 5)
    ax2.set_ylim(0, 0.95)
    ax2.tick_params(labelsize=7.2, colors=GRAY)
    ax2.spines[["top", "right"]].set_visible(False)
    ax2.grid(axis="y", color=GRID, lw=0.5, alpha=0.6)
    ax2.set_title("(b) " + ("阈值：探索回报越过内卷奖池（R = 1）" if zh else "Threshold: exploration overtakes the positional pool (R = 1)"),
                  fontsize=8.6, color=NAVY, pad=6)

    fig.tight_layout(w_pad=1.8)
    save(fig, "fig4_model", lang)


if __name__ == "__main__":
    for lg in ("zh", "en"):
        fig1(lg)
        fig2(lg)
        fig3(lg)
        fig4(lg)
        print(f"[ok] figures generated for {lg}")
