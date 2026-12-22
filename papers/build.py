#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
半面奖工作论文通用构建脚本。

用法（在仓库根目录或任意目录均可）：

    python papers/build.py WP-HF-2026-01              # 全量：图 → LaTeX → dist/
    python papers/build.py WP-HF-2026-01 --skip-figures   # 只改文字时跳过重画图

读取 papers/<ID>/paper.json（slug、langs），依次：
  1. 若 papers/<ID>/scripts/make_figures.py 存在，运行它重画图 -> figures/{lang}/
  2. 用 XeLaTeX 编译 src/<lang>/main.tex 三遍 -> src/<lang>/<slug>-<lang>.pdf
  3. 拷贝 PDF 与 figures/<lang>/*.png 到 dist/<lang>/
  4. 清理 LaTeX 中间文件

Markdown 版在 dist/<lang>/<slug>-<lang>.md，与 LaTeX 源手工同步维护（同一套正文、
同一批图），构建脚本不生成也不覆盖它。

依赖：TeX Live（xelatex、ctex/xeCJK、libertinus、tcolorbox、titlesec、natbib、
      booktabs、tabularx、graphicx、hyperref）+ Python 3（matplotlib、numpy）。
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

PAPERS = Path(__file__).resolve().parent
AUX_SUFFIXES = (".aux", ".log", ".out", ".toc", ".xdv", ".fls", ".fdb_latexmk", ".synctex.gz")


def run(cmd, cwd=None):
    print("+", " ".join(str(c) for c in cmd))
    res = subprocess.run(cmd, cwd=cwd)
    if res.returncode != 0:
        sys.exit(f"[build] command failed: {cmd}")


def clean_aux(directory: Path):
    for p in directory.iterdir():
        if p.is_file() and (p.suffix in AUX_SUFFIXES or p.name.endswith(AUX_SUFFIXES)):
            try:
                p.unlink()
            except OSError:
                pass


def build(paper_id: str, skip_figures: bool = False):
    root = PAPERS / paper_id
    if not (root / "paper.json").is_file():
        sys.exit(f"[build] 找不到 {root / 'paper.json'}")

    meta = json.loads((root / "paper.json").read_text(encoding="utf-8"))
    slug = meta["slug"]
    langs = meta.get("langs", ["zh", "en"])
    fig_dir = root / "figures"
    dist = root / "dist"

    # 1. figures
    fig_script = root / "scripts" / "make_figures.py"
    if fig_script.is_file():
        if skip_figures:
            print("[build] --skip-figures：跳过重画图")
        else:
            run([sys.executable, str(fig_script)])
    else:
        print("[build] 无 scripts/make_figures.py，跳过画图")

    # 2. LaTeX
    for lang in langs:
        src_dir = root / "src" / lang
        jobname = f"{slug}-{lang}"
        for _ in range(3):  # refs, labels, page labels
            run(
                [
                    "xelatex",
                    "-interaction=nonstopmode",
                    "-halt-on-error",
                    f"-jobname={jobname}",
                    "main.tex",
                ],
                cwd=src_dir,
            )

    # 3. copy outputs
    for lang in langs:
        src_dir = root / "src" / lang
        out_dir = dist / lang
        (out_dir / "figures").mkdir(parents=True, exist_ok=True)
        built = src_dir / f"{slug}-{lang}.pdf"
        shutil.copy2(built, out_dir / built.name)
        for png in sorted((fig_dir / lang).glob("*.png")):
            shutil.copy2(png, out_dir / "figures" / png.name)
        # 4. clean aux
        clean_aux(src_dir)

    print("\n[build] done. Outputs:")
    for lang in langs:
        out_dir = dist / lang
        for p in sorted(out_dir.iterdir()):
            if p.is_file():
                print(f"  {p.relative_to(PAPERS)}")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit("用法：python papers/build.py <论文目录名，如 WP-HF-2026-01> [--skip-figures]")
    build(args[0], skip_figures="--skip-figures" in sys.argv)
