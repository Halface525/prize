#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把一篇工作论文发布为官网「公报 · 通讯」（kind: "dispatch"）的站点文件。

用法（在仓库任意目录）：

    python papers/publish.py WP-HF-2026-01 --date 2026-12-22            # 预演：只打印计划与 bulletin.js 条目
    python papers/publish.py WP-HF-2026-01 --date 2026-12-22 --write    # 真正写入 public/

生成规则（固定，不要手改产物）：

  id        = <date>-wp-<paper.json slug>
  正文      = dist/<lang>/<slug>-<lang>.md，去掉开头的标题块（第一个 `---` 之前的内容）
              —— 站点详情页的抬头已经渲染了类别、日期、标题，正文不再重复
  图片      = `figures/figX.png` 改写到 `content/bulletin/<id>/<lang>/figX.png`
  附件      = 正文末尾统一追加「附件 / Attachment」，链接到该语言 PDF
  落盘位置  = public/content/bulletin/<id>.md
              public/content/bulletin/<id>.en.md
              public/content/bulletin/<id>/<lang>/figX.png
              public/content/bulletin/<id>/<id>-<lang>.pdf
  元数据    = 不自动改 src/data/bulletin.js；脚本把应插入数组最前面的条目打印出来，手工粘进去。
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import shutil
import sys
from pathlib import Path

PAPERS = Path(__file__).resolve().parent
REPO = PAPERS.parent
BULLETIN_DIR = REPO / "public" / "content" / "bulletin"

ATTACHMENT = {
    "zh": "### 附件\n\n[工作论文 {text_id} 全文（PDF）](content/bulletin/{bid}/{bid}-{lang}.pdf)\n",
    "en": "### Attachment\n\n[Working Paper {text_id}, full text (PDF)](content/bulletin/{bid}/{bid}-{lang}.pdf)\n",
}


def js_string(s: str) -> str:
    """转成可放进 bulletin.js 的双引号 JS 字符串。"""
    return json.dumps(s, ensure_ascii=False)


def make_site_markdown(dist_md: str, paper_id: str, bulletin_id: str, lang: str) -> str:
    lines = dist_md.splitlines()
    # 去掉标题块：第一个单独的 `---` 行及之前的一切
    cut = next((i for i, line in enumerate(lines) if line.strip() == "---"), None)
    if cut is None:
        sys.exit("[publish] 找不到标题块分隔线 `---`，dist markdown 格式不符合约定")
    body = "\n".join(lines[cut + 1 :]).lstrip("\n")

    # 图片：figures/xxx.png -> content/bulletin/<id>/<lang>/xxx.png
    body = re.sub(
        r"(!\[[^\]]*\]\()figures/([^)]+)(\))",
        rf"\1content/bulletin/{bulletin_id}/{lang}/\2\3",
        body,
    )

    body = body.rstrip("\n") + "\n\n---\n\n" + ATTACHMENT[lang].format(
        text_id=paper_id, bid=bulletin_id, lang=lang
    )
    # 论文编号与「工作论文」字样不进站点标题（标题只显示主标题），放在摘要正上方
    kicker = (
        f"**半面奖评选委员会 · 工作论文\u3000{paper_id}**"
        if lang == "zh"
        else f"**Halface Prize Selection Committee · Working Paper\u3000{paper_id}**"
    )
    return kicker + "\n\n" + body


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("paper_id", help="论文目录名，如 WP-HF-2026-01")
    ap.add_argument("--date", default=dt.date.today().isoformat(), help="公示日期 YYYY-MM-DD（默认今天）")
    ap.add_argument("--write", action="store_true", help="写入 public/；不加则只预演")
    args = ap.parse_args()

    root = PAPERS / args.paper_id
    meta_path = root / "paper.json"
    if not meta_path.is_file():
        sys.exit(f"[publish] 找不到 {meta_path}")
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    slug = meta["slug"]
    langs = meta.get("langs", ["zh", "en"])
    bid = f"{args.date}-wp-{slug}"

    # 先全部在内存里算好，确认输入齐全再写盘
    outputs = []  # (相对仓库路径, 文本)
    copies = []  # (源, 目标)
    assets_root = BULLETIN_DIR / bid

    for lang in langs:
        md_src = root / "dist" / lang / f"{slug}-{lang}.md"
        pdf_src = root / "dist" / lang / f"{slug}-{lang}.pdf"
        fig_src = root / "dist" / lang / "figures"
        if not md_src.is_file():
            sys.exit(f"[publish] 缺少 {md_src}")
        if not pdf_src.is_file():
            sys.exit(f"[publish] 缺少 {pdf_src}")
        suffix = "" if lang == "zh" else f".{lang}"
        outputs.append((BULLETIN_DIR / f"{bid}{suffix}.md", make_site_markdown(md_src.read_text(encoding="utf-8"), args.paper_id, bid, lang)))
        copies.append((pdf_src, assets_root / f"{bid}-{lang}.pdf"))
        for png in sorted(fig_src.glob("*.png")):
            if f"content/bulletin/{bid}/{lang}/{png.name}" not in outputs[-1][1]:
                continue
            copies.append((png, assets_root / lang / png.name))

    # 通讯标题只显示论文主标题：不带「工作论文 + 编号」前缀，也不带副标题
    # （中文副标题用「——」分隔，英文用第一个 ": " 分隔）
    title_zh = meta["title"]["zh"].split("——", 1)[0].strip()
    title_en = meta["title"]["en"].split(": ", 1)[0].strip()
    entry = (
        "  {\n"
        f"    id: {js_string(bid)},\n"
        '    kind: "dispatch",\n'
        f"    date: {js_string(args.date)},\n"
        f"    title: {js_string(title_zh)},\n"
        f"    titleEn: {js_string(title_en)},\n"
        f'    file: "content/bulletin/{bid}.md",\n'
        "  },"
    )

    print(f"[publish] id = {bid}")
    for path, text in outputs:
        print(f"  写入正文  {path.relative_to(REPO)}  ({len(text)} 字符)")
    for src, dst in copies:
        print(f"  拷贝资源  {src.relative_to(REPO)} -> {dst.relative_to(REPO)}")
    print("\n把下面这条加到 src/data/bulletin.js 的 bulletins 数组最前面：\n")
    print(entry)

    if not args.write:
        print("\n（预演模式，未写入。确认无误后加 --write）")
        return

    for path, text in outputs:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
    for src, dst in copies:
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    print("\n[publish] 已写入 public/。别忘了手工登记 bulletin.js 并 npm run check。")


if __name__ == "__main__":
    main()
