#!/usr/bin/env python3
"""
Horizon 晨读静态杂志网站构建脚本（零第三方依赖，Python 3.10+）

功能：
1. 同步 data/summaries/ 下的 Horizon 中文日报 Markdown 到 docs/issues/
2. 兼容解析 Horizon v2 产出的 Markdown 结构（按版块分组或扁平列表均可）
3. 生成 docs/data/manifest.json 与离线可用的 docs/data/issues-bundle.js
"""

from __future__ import annotations

import datetime as dt
import hashlib
import html
import json
import re
import shutil
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
SUMMARIES_DIR = ROOT / "data" / "summaries"
ISSUES_DIR = ROOT / "docs" / "issues"
OUT_DATA_DIR = ROOT / "docs" / "data"

DATE_RE = re.compile(r"(\d{4}-\d{2}-\d{2})")
SCORE_RE = re.compile(
    r"(?:score|评分|打分|综合评分)\s*[:：]?\s*[`*]*(\d+(?:\.\d+)?)\s*(?:/\s*10)?",
    re.IGNORECASE,
)
INLINE_SCORE_RE = re.compile(r"\b([6-9]\.\d|10(?:\.0)?)\s*/\s*10\b")
MD_LINK_RE = re.compile(r"\[((?:\\.|[^\]\\])+)\]\((https?://[^)\s]+)\)")
BARE_URL_RE = re.compile(r"(https?://[^\s)>]+)")
PROCESSED_RE = re.compile(r"(?:processed|总计|初筛|处理|^>\s*从)\D*(\d+)", re.IGNORECASE)

CATEGORY_KEYWORDS = {
    "ai-giants": [
        "ai-giants",
        "巨头",
        "核心模型",
        "openai",
        "anthropic",
        "deepmind",
        "gemini",
        "claude",
        "deepseek",
        "qwen",
        "llama",
        "meta ai",
        "mistral",
        "xai",
        "grok",
    ],
    "industrial-ai": [
        "industrial-ai",
        "工业",
        "企业",
        "sap",
        "erp",
        "wms",
        "crm",
        "供应链",
        "物流",
        "制造",
        "排产",
        "能源",
        "储能",
        "机器人",
        "physical ai",
        "vllm",
        "私有化",
        "内网",
    ],
    "agent-methodology": [
        "agent-methodology",
        "方法论",
        "工程实战",
        "agent",
        "harness",
        "context engineering",
        "eval",
        "mcp",
        "subagent",
        "workflow",
        "coding agent",
        "prompt",
        "langgraph",
    ],
}


def detect_category(text: str, explicit_hint: str = "") -> str:
    combined = f"{explicit_hint}\n{text}".lower()
    for cat_id in ("ai-giants", "industrial-ai", "agent-methodology"):
        if cat_id in explicit_hint.lower():
            return cat_id

    scores = {cat: 0 for cat in CATEGORY_KEYWORDS}
    for cat, kws in CATEGORY_KEYWORDS.items():
        for kw in kws:
            if kw in explicit_hint.lower():
                scores[cat] += 5
            if kw in combined:
                scores[cat] += 1

    best_cat = max(scores, key=lambda c: scores[c])
    return best_cat if scores[best_cat] > 0 else "agent-methodology"


def plain_text(text: str) -> str:
    return html.unescape(re.sub(r"\\([^\w\s]|_)", r"\1", text))


def clean_heading(raw: str) -> str:
    text = raw.strip()
    text = re.sub(r"^\d+[\.、)]\s*", "", text)
    text = re.sub(r"^[\U00010000-\U0010ffff\u2600-\u27bf\s]+", "", text)
    return text.strip()


def make_item_id(date_str: str, title: str, idx: int) -> str:
    digest = hashlib.sha1(f"{date_str}:{title}".encode("utf-8")).hexdigest()[:8]
    return f"{date_str}-{idx:02d}-{digest}"


def parse_item_block(
    date_str: str,
    raw_title: str,
    body_lines: list[str],
    group_hint: str,
    idx: int,
) -> dict[str, Any]:
    title_link = MD_LINK_RE.search(raw_title)
    url = ""
    source = ""
    if title_link:
        title = plain_text(clean_heading(title_link.group(1)))
        url = html.unescape(title_link.group(2))
    else:
        title = clean_heading(raw_title)

    rating = re.search(r"⭐\ufe0f?\s*(\d+(?:\.\d+)?)\s*/\s*10\b", raw_title)
    score = float(rating.group(1)) if rating else None
    explicit_category = group_hint
    sections: list[dict[str, str]] = []
    preamble_lines: list[str] = []

    current_sec_title: str | None = None
    current_sec_lines: list[str] = []

    def flush_section() -> None:
        nonlocal current_sec_title, current_sec_lines
        if current_sec_title is not None:
            content = "\n".join(current_sec_lines).strip()
            if content:
                sections.append({"heading": current_sec_title, "content": plain_text(content)})
        current_sec_title = None
        current_sec_lines = []

    for line in body_lines:
        stripped = line.strip()

        if stripped.startswith(('<a id="', "**标签**:", "<details>")):
            break

        block = re.match(r"^\*\*「(.+?)」\*\*\s*(.*)$", stripped)
        if block:
            flush_section()
            current_sec_title = plain_text(block[1])
            current_sec_lines = [block[2]]
            continue

        if re.match(r"^(rss|github|hackernews|reddit|twitter) · ", stripped):
            source = plain_text(stripped.split(" · ")[1])
            continue

        # Check subsection headings (### or ####)
        sec_match = re.match(r"^#{3,4}\s+(.+)$", stripped)
        if sec_match:
            flush_section()
            current_sec_title = clean_heading(sec_match.group(1))
            continue

        # Parse metadata bullets before first subsection
        if current_sec_title is None:
            if score is None:
                m_score = SCORE_RE.search(stripped) or INLINE_SCORE_RE.search(stripped)
                if m_score:
                    try:
                        score = round(float(m_score.group(1)), 1)
                    except ValueError:
                        pass

            if re.match(r"^[-*]\s*\*{0,2}(?:score|评分|打分)", stripped, re.IGNORECASE):
                continue

            m_cat = re.match(
                r"^[-*]\s*\*{0,2}(?:category|profile|版块|分类)\*{0,2}\s*[:：]\s*(.+)$",
                stripped,
                re.IGNORECASE,
            )
            if m_cat:
                explicit_category = f"{explicit_category} {m_cat.group(1)}".strip()
                continue

            m_src = re.match(
                r"^[-*]\s*\*{0,2}(?:original\s+source|source|来源|原文)\*{0,2}\s*[:：]\s*(.+)$",
                stripped,
                re.IGNORECASE,
            )
            if m_src:
                src_val = m_src.group(1)
                links = MD_LINK_RE.findall(src_val)
                if links:
                    if not url:
                        url = links[0][1]
                    source = " / ".join(name for name, _ in links)
                else:
                    bare = BARE_URL_RE.search(src_val)
                    if bare and not url:
                        url = bare.group(1)
                    source = re.sub(r"[`*_]", "", src_val).strip()
                continue

            if stripped in ("---", "***"):
                continue

            preamble_lines.append(line)
        else:
            if stripped in ("---", "***"):
                continue
            current_sec_lines.append(line)

    flush_section()

    # Fallback URL scan across full block
    if not url:
        all_links = MD_LINK_RE.findall("\n".join(body_lines))
        if all_links:
            url = all_links[0][1]
            if not source:
                source = all_links[0][0]

    # Determine primary summary paragraph
    preamble_text = "\n".join(line.strip() for line in preamble_lines if line.strip()).strip()
    summary = preamble_text
    if not summary and sections:
        # Promote first section (usually "核心要点 / 核心发布与变化 / 摘要") as primary summary
        first = sections[0]
        if any(
            kw in first["heading"].lower()
            for kw in ("摘要", "核心", "要点", "方法", "场景", "summary")
        ):
            summary = first["content"]
            sections = sections[1:]
        else:
            summary = first["content"].split("\n")[0]

    if not summary:
        summary = "点击「展开深度拆解」或访问原文链接查看完整分析。"

    category = detect_category(f"{title}\n{summary}", explicit_category)

    return {
        "id": make_item_id(date_str, title, idx),
        "title": title,
        "category": category,
        "score": score if score is not None else 7.5,
        "source": source or "多源精选",
        "url": url,
        "summary": re.sub(r"\s+", " ", plain_text(summary)).strip(),
        "sections": sections,
    }


def parse_markdown_issue(md_path: Path, date_str: str) -> dict[str, Any]:
    text = md_path.read_text(encoding="utf-8")
    lines = text.splitlines()

    processed_count = None
    for line in lines[:25]:
        m = PROCESSED_RE.search(line)
        if m:
            processed_count = int(m.group(1))
            break

    # Detect layout:
    # Mode A: `## Section Group` -> `### 1. Story Title` -> `#### Sub-block`
    # Mode B: `## 1. Story Title` -> `### Sub-block`
    h2_headings = [l.strip() for l in lines if re.match(r"^##\s+", l.strip())]
    h3_numbered = [l.strip() for l in lines if re.match(r"^###\s+\d+[\.、)]", l.strip())]

    grouped_links = any(line.startswith("### [") and "⭐" in line for line in lines)
    is_grouped_layout = grouped_links or bool(h3_numbered) or (
        len(h2_headings) <= 4
        and any(
            any(k in h.lower() for k in ("巨头", "方法论", "工业", "企业", "giants", "agent", "industrial"))
            for h in h2_headings
        )
        and any(re.match(r"^###\s+", l.strip()) for l in lines)
    )

    items: list[dict[str, Any]] = []
    if is_grouped_layout:
        current_group = ""
        current_title: str | None = None
        current_body: list[str] = []

        for line in lines:
            stripped = line.strip()
            m_h2 = re.match(r"^##\s+(.+)$", stripped)
            m_h3 = re.match(r"^###\s+(.+)$", stripped)

            if m_h2:
                if current_title is not None:
                    items.append(
                        parse_item_block(
                            date_str, current_title, current_body, current_group, len(items) + 1
                        )
                    )
                    current_title = None
                    current_body = []
                current_group = clean_heading(m_h2.group(1))
            elif m_h3:
                if current_title is not None:
                    items.append(
                        parse_item_block(
                            date_str, current_title, current_body, current_group, len(items) + 1
                        )
                    )
                current_title = m_h3.group(1)
                current_body = []
            elif current_title is not None:
                current_body.append(line)

        if current_title is not None:
            items.append(
                parse_item_block(
                    date_str, current_title, current_body, current_group, len(items) + 1
                )
            )
    else:
        current_title = None
        current_body = []
        for line in lines:
            stripped = line.strip()
            m_h2 = re.match(r"^##\s+(.+)$", stripped)
            if m_h2:
                if current_title is not None:
                    items.append(
                        parse_item_block(date_str, current_title, current_body, "", len(items) + 1)
                    )
                current_title = m_h2.group(1)
                current_body = []
            elif current_title is not None:
                current_body.append(line)

        if current_title is not None:
            items.append(
                parse_item_block(date_str, current_title, current_body, "", len(items) + 1)
            )

    items.sort(key=lambda x: x.get("score", 0), reverse=True)

    return {
        "date": date_str,
        "source_file": md_path.name,
        "processed_count": processed_count,
        "items": items,
    }


def sync_summaries() -> dict[str, Path]:
    ISSUES_DIR.mkdir(parents=True, exist_ok=True)
    by_date: dict[str, Path] = {}

    def consider(path: Path, prefer_overwrite: bool = False) -> None:
        m = DATE_RE.search(path.name)
        if not m:
            return
        date_str = m.group(1)
        is_zh = "-zh" in path.name.lower()

        if date_str not in by_date:
            by_date[date_str] = path
        else:
            existing_is_zh = "-zh" in by_date[date_str].name.lower()
            if (is_zh and not existing_is_zh) or (prefer_overwrite and (is_zh or not existing_is_zh)):
                by_date[date_str] = path

    # First read existing archived issues in docs/issues/
    for md in sorted(ISSUES_DIR.glob("*.md")):
        consider(md, prefer_overwrite=False)

    # Sync newly generated summaries from data/summaries/
    if SUMMARIES_DIR.exists():
        for md in sorted(SUMMARIES_DIR.glob("*.md")):
            dest = ISSUES_DIR / md.name
            shutil.copy2(md, dest)
            consider(dest, prefer_overwrite=True)

    return by_date


def date_fresh_issue(today: str) -> None:
    # Horizon names its output in UTC. The morning edition uses the publisher's date.
    sources = list(SUMMARIES_DIR.glob("horizon-*-zh.md"))
    if len(sources) != 1:
        raise SystemExit("Expected one fresh Chinese briefing.")
    source = sources[0]
    target = source.with_name(f"horizon-{today}-zh.md")
    if target != source:
        header, _, body = source.read_text(encoding="utf-8").partition("\n")
        source.rename(target)
        target.write_text(DATE_RE.sub(today, header, count=1) + "\n" + body, encoding="utf-8")


def main() -> None:
    OUT_DATA_DIR.mkdir(parents=True, exist_ok=True)
    today = dt.date.today().isoformat()
    publish = "--publish" in sys.argv
    if publish:
        date_fresh_issue(today)
    date_map = sync_summaries()

    issues = []
    for date_str in sorted(date_map.keys(), reverse=True):
        parsed = parse_markdown_issue(date_map[date_str], date_str)
        if parsed["items"]:
            issues.append(parsed)

    if publish and (not issues or issues[0]["date"] != today or not all(i["url"] for i in issues[0]["items"])):
        raise SystemExit("Missing or incomplete briefing. Keeping the last published edition.")

    now_str = dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).strftime("%Y-%m-%d %H:%M CST")
    payload = {
        "generated_at": now_str,
        "issues": issues,
    }

    manifest_path = OUT_DATA_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    bundle_path = OUT_DATA_DIR / "issues-bundle.js"
    bundle_js = (
        "// Auto-generated by scripts/build_magazine_site.py\n"
        f"window.__HORIZON_ARCHIVE__ = {json.dumps(payload, ensure_ascii=False)};\n"
    )
    bundle_path.write_text(bundle_js, encoding="utf-8")

    print(f"[build_magazine_site] Built {len(issues)} issue(s) -> {manifest_path}")


if __name__ == "__main__":
    main()
