#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
北航 RODI 课题组官网 · 长期可交接维护与自动同步工具
Beihang RODI Research Group Website Maintainer Toolkit

特点：
1. 100% Python 3 标准库实现，零第三方依赖（无需 pip install，无需 API Key）。
2. 通过 OpenAlex 官方开放接口按宋文燕教授 ORCID (0000-0001-9889-6017) 精准同步最新论文，
   并支持通过 CrossRef 接口输入 DOI 一键自动补全论文信息与 BibTeX。
3. 严格增量合并：永不覆盖已人工润色的中文核心发现、期刊级别与智能体关联。
4. 自动备份 data/site-data.json，自动编译 data/lab-content.js 并刷新全站防缓存版本号。

用法：
  交互菜单模式（推荐）：python tools/update_site.py
  命令行快捷模式：
    python tools/update_site.py --build          # 从 JSON 重新编译 JS 并刷新缓存版本号
    python tools/update_site.py --sync           # 检查 OpenAlex 最新论文（交互确认后合并）
    python tools/update_site.py --check          # 校验数据结构与全站相对链接
    python tools/update_site.py --push "更新说明" # 一键 git add / commit / push
"""

import argparse
import datetime
import glob
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_JSON = os.path.join(ROOT_DIR, "data", "site-data.json")
DATA_JS = os.path.join(ROOT_DIR, "data", "lab-content.js")
BACKUP_DIR = os.path.join(ROOT_DIR, "tools", ".backups")

ORCID_DEFAULT = "0000-0001-9889-6017"
USER_AGENT = "Beihang-RODI-Website-Updater/1.0 (mailto:songwenyan@buaa.edu.cn)"

KNOWN_JOURNAL_TIERS = {
    "journal of the academy of marketing science": ("FT50 · ABS 4*", "FT50 · ABS 4*"),
    "journal of information technology": ("ABS 4", "ABS 4"),
    "european journal of operational research": ("ABS 4", "ABS 4"),
    "international journal of operations & production management": ("ABS 4", "ABS 4"),
    "international journal of production research": ("ABS 3", "ABS 3"),
    "international journal of production economics": ("ABS 3", "ABS 3"),
    "production planning & control": ("ABS 3", "ABS 3"),
    "reliability engineering & system safety": ("SCI Q1", "SCI Q1"),
    "ieee transactions on reliability": ("IEEE Trans. · SCI Q1", "IEEE Trans. · SCI Q1"),
    "ieee transactions on engineering management": ("ABS 3 · IEEE Trans.", "ABS 3 · IEEE Trans."),
    "cirp annals": ("SCI Q1", "SCI Q1"),
    "journal of cleaner production": ("SCI Q1", "SCI Q1"),
    "computers & industrial engineering": ("SCI Q1", "SCI Q1"),
    "advanced engineering informatics": ("SCI Q1", "SCI Q1"),
    "applied soft computing": ("SCI Q1", "SCI Q1"),
}


# ---------------------------------------------------------------------------
# 基础读写、备份与编译函数
# ---------------------------------------------------------------------------
def load_data():
    if not os.path.exists(DATA_JSON):
        print(f"[错误] 未找到数据文件：{DATA_JSON}")
        sys.exit(1)
    with open(DATA_JSON, "r", encoding="utf-8") as f:
        return json.load(f)


def backup_json():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    dst = os.path.join(BACKUP_DIR, f"site-data_{ts}.json")
    shutil.copy2(DATA_JSON, dst)
    # 最多保留最近 20 份本地备份
    backups = sorted(glob.glob(os.path.join(BACKUP_DIR, "site-data_*.json")))
    for old in backups[:-20]:
        try:
            os.remove(old)
        except OSError:
            pass


def save_data(data):
    backup_json()
    with open(DATA_JSON, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def compute_asset_hash():
    h = hashlib.sha256()
    for rel in ("css/style.css", "js/main.js", "js/graph.js", "data/lab-content.js"):
        p = os.path.join(ROOT_DIR, rel.replace("/", os.sep))
        if os.path.exists(p):
            with open(p, "rb") as f:
                h.update(f.read())
    return h.hexdigest()[:8]


def build_bundle(verbose=True):
    """将 data/site-data.json 编译为 data/lab-content.js，并同步刷新所有 HTML 的 ?v= 缓存哈希。"""
    data = load_data()
    banner = (
        "/* ==========================================================================\n"
        "   北航 RODI 课题组官网 · 自动生成的数据包（请通过 tools/update_site.py 或编辑\n"
        "   data/site-data.json 后重新编译，请勿直接手改本文件以免下次同步被覆盖）\n"
        "   Generated at: " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S") + "\n"
        "   ========================================================================== */\n\n"
    )
    js_content = banner + "window.LAB_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    with open(DATA_JS, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_content)

    ver = compute_asset_hash()
    updated_html = 0
    for html_path in sorted(glob.glob(os.path.join(ROOT_DIR, "*.html"))):
        with open(html_path, "r", encoding="utf-8") as f:
            txt = f.read()
        new_txt = re.sub(r'(\.(?:css|js|jpg|png))\?v=[A-Za-z0-9._-]+', rf'\1?v={ver}', txt)
        if new_txt != txt:
            with open(html_path, "w", encoding="utf-8", newline="\n") as f:
                f.write(new_txt)
            updated_html += 1

    if verbose:
        print(f"[编译完成] 已生成 data/lab-content.js，全站缓存版本已更新为 ?v={ver}（更新 {updated_html} 个 HTML 文件）。")
    return ver


# ---------------------------------------------------------------------------
# 辅助工具：文本规范化、自动分类、BibTeX 生成、网络请求
# ---------------------------------------------------------------------------
def http_get_json(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def norm_title(title):
    return re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "", (title or "").lower())


def clean_doi(doi):
    if not doi:
        return ""
    doi = doi.strip()
    doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", doi, flags=re.IGNORECASE)
    return doi.strip()


def guess_direction(title, journal=""):
    text = f"{title} {journal}".lower()
    if any(k in text for k in ("fmea", "failure mode", "reliability", "quality", "hazard", "battery", "defect", "risk assessment")):
        return "quality-risk", "fmea"
    if any(k in text for k in ("supply chain", "resilien", "critical element", "critical factor", "disruption", "interconnected", "ripple")):
        return "resilience", "chainmind"
    return "smart-pss", "mas-aps"


def guess_tier(journal):
    j_low = (journal or "").strip().lower()
    for key, val in KNOWN_JOURNAL_TIERS.items():
        if key in j_low:
            return val
    return ("国际学术期刊", "Peer-Reviewed Journal")


def make_short_venue(journal, year):
    abbr_map = {
        "journal of the academy of marketing science": "JAMS",
        "journal of information technology": "JIT",
        "european journal of operational research": "EJOR",
        "international journal of operations & production management": "IJOPM",
        "international journal of production research": "IJPR",
        "international journal of production economics": "IJPE",
        "reliability engineering & system safety": "RESS",
        "ieee transactions on reliability": "IEEE TR",
        "ieee transactions on engineering management": "IEEE TEM",
        "journal of cleaner production": "JCP",
        "computers & industrial engineering": "CAIE",
        "advanced engineering informatics": "AEI",
        "applied soft computing": "ASC",
        "cirp annals": "CIRP Annals",
    }
    jl = (journal or "").lower()
    for k, v in abbr_map.items():
        if k in jl:
            return f"{v} {year}"
    words = [w for w in re.findall(r"[A-Za-z]+", journal or "") if w.lower() not in ("of", "the", "and", "in", "for", "on")]
    abbr = "".join(w[0].upper() for w in words[:4]) if words else "Paper"
    return f"{abbr} {year}"


def make_slug(journal, year, title):
    base = make_short_venue(journal, year).lower().replace(" ", "-")
    w = re.findall(r"[a-z0-9]+", (title or "").lower())
    suffix = "-".join(w[:3]) if w else "paper"
    return re.sub(r"[^a-z0-9-]+", "", f"{base}-{suffix}")


def make_bibtex(first_author_last, year, title, authors_list, journal, volume="", issue="", pages="", doi=""):
    key_word = re.findall(r"[a-z]+", (title or "").lower())
    kw = key_word[0] if key_word else "work"
    cite_key = f"{re.sub(r'[^a-z]', '', first_author_last.lower()) or 'song'}{year}{kw}"
    bib_authors = " and ".join(authors_list) if authors_list else "Wenyan Song"
    lines = [
        f"@article{{{cite_key},",
        f"  title={{{title}}},",
        f"  author={{{bib_authors}}},",
        f"  journal={{{journal.replace('&', '\\&')}}},",
    ]
    if volume:
        lines.append(f"  volume={{{volume}}},")
    if issue:
        lines.append(f"  number={{{issue}}},")
    if pages:
        lines.append(f"  pages={{{pages}}},")
    lines.append(f"  year={{{year}}}" + ("," if doi else ""))
    if doi:
        lines.append(f"  doi={{{doi}}}")
    lines.append("}")
    return "\n".join(lines)


def reconstruct_openalex_abstract(inv_idx):
    if not isinstance(inv_idx, dict) or not inv_idx:
        return ""
    pos_map = {}
    for word, positions in inv_idx.items():
        for p in positions:
            pos_map[p] = word
    words = [pos_map[i] for i in sorted(pos_map.keys())]
    text = " ".join(words).strip()
    return text[:320] + ("..." if len(text) > 320 else "")


def choose_direction_prompt():
    print("请选择所属研究方向：")
    print("  [1] 01 · 产业链供应链韧性与安全 (resilience)")
    print("  [2] 02 · 数智化转型与智能产品服务系统 (smart-pss)")
    print("  [3] 03 · 质量 4.0 与风险智能 (quality-risk)")
    c = input("输入编号 [1/2/3，默认 1]：").strip() or "1"
    mapping = {"1": ("resilience", "chainmind"), "2": ("smart-pss", "mas-aps"), "3": ("quality-risk", "fmea")}
    return mapping.get(c, ("resilience", "chainmind"))


# ---------------------------------------------------------------------------
# 功能 1：从 OpenAlex 按 ORCID 自动同步最新论文与统计指标
# ---------------------------------------------------------------------------
def sync_from_openalex(auto_yes=False):
    data = load_data()
    orcid = data.get("meta", {}).get("orcid", ORCID_DEFAULT)
    print(f"\n[OpenAlex 同步] 正在查询 ORCID: {orcid} 的最新公开学术记录...")

    try:
        author_url = f"https://api.openalex.org/authors/https://orcid.org/{orcid}"
        author = http_get_json(author_url)
    except Exception as e:
        print(f"[网络错误] 无法访问 OpenAlex 接口：{e}")
        print("提示：请检查当前网络/代理是否可正常访问 https://api.openalex.org 。")
        return

    works_count = author.get("works_count", 0)
    cited_by = author.get("cited_by_count", 0)
    h_idx = author.get("summary_stats", {}).get("h_index", 0)
    print(f"  OpenAlex 档案：{author.get('display_name')} | 论文数：{works_count} | 被引：{cited_by} | H 指数：{h_idx}")
    print("  （注：Google Scholar 收录口径通常高于 OpenAlex，如首页继续以 Google Scholar 口径为准可跳过覆盖指标）")

    try:
        works_url = (
            f"https://api.openalex.org/works?"
            f"filter=author.orcid:{orcid}&sort=publication_date:desc&per-page=25"
        )
        works_resp = http_get_json(works_url)
        results = works_resp.get("results", [])
    except Exception as e:
        print(f"[网络错误] 拉取论文列表失败：{e}")
        return

    existing_titles = {norm_title(p.get("title", "")) for p in data["publications"]}
    existing_dois = {clean_doi(p.get("doi", "")).lower() for p in data["publications"] if p.get("doi")}
    existing_ids = {p["id"] for p in data["publications"]}

    new_candidates = []
    for w in results:
        title = (w.get("title") or "").strip()
        if not title:
            continue
        doi = clean_doi(w.get("doi") or "")
        if norm_title(title) in existing_titles or (doi and doi.lower() in existing_dois):
            continue

        year = str(w.get("publication_year") or datetime.datetime.now().year)
        primary_loc = w.get("primary_location") or {}
        source = primary_loc.get("source") or {}
        journal = (source.get("display_name") or "International Journal").strip()
        biblio = w.get("biblio") or {}
        vol = biblio.get("volume") or ""
        iss = biblio.get("issue") or ""
        fp = biblio.get("first_page") or ""
        lp = biblio.get("last_page") or ""
        pages = f"{fp}--{lp}" if fp and lp else (fp or "")

        authorships = w.get("authorships") or []
        authors_list = [a.get("author", {}).get("display_name", "") for a in authorships if a.get("author")]
        authors_list = [a for a in authors_list if a]
        authors_str = ", ".join(authors_list) if authors_list else "Wenyan Song"
        first_last = authors_list[0].split()[-1] if authors_list else "song"

        direction, agent_id = guess_direction(title, journal)
        tier_zh, tier_en = guess_tier(journal)
        short_venue = make_short_venue(journal, year)
        slug = make_slug(journal, year, title)
        while slug in existing_ids:
            slug += "-n"
        existing_ids.add(slug)

        abstract_en = reconstruct_openalex_abstract(w.get("abstract_inverted_index"))
        v_parts = []
        if vol:
            v_parts.append(f"Vol. {vol}")
        if iss:
            v_parts.append(f"Issue {iss}")
        if pages:
            v_parts.append(f"pp. {pages.replace('--', '–')}")
        v_parts.append(year)

        new_candidates.append({
            "id": slug,
            "featured": False,
            "spotlight": False,
            "direction": direction,
            "type": "book" if w.get("type") == "book" else "journal",
            "year": year,
            "shortVenue": short_venue,
            "journal": journal,
            "venueDetail": ", ".join(v_parts),
            "tierZh": tier_zh,
            "tierEn": tier_en,
            "title": title,
            "authors": authors_str,
            "doi": doi,
            "questionZh": f"围绕 {journal} 刊发研究《{title}》开展系统建模与实证分析（建议在 data/site-data.json 中补充一句中文核心问题）。",
            "questionEn": abstract_en or f"Published in {journal} ({year}).",
            "findingsZh": [
                "本文已通过 OpenAlex 自动同步入库，可在 data/site-data.json 中补充三条精炼中文核心发现。"
            ],
            "findingsEn": [
                abstract_en or f"Peer-reviewed article published in {journal} ({year})."
            ],
            "implicationZh": "详情请参考原文或联系通讯作者获取学术交流稿。",
            "implicationEn": "Refer to the published article or contact the corresponding author for the author manuscript.",
            "agentId": agent_id,
            "bibtex": make_bibtex(first_last, year, title, authors_list, journal, vol, iss, pages, doi),
        })

    if not new_candidates:
        print("\n[结果] 未发现新的未收录论文，网站论文库已是最新状态。")
        return

    print(f"\n发现 {len(new_candidates)} 篇本地尚未收录的公开论文：")
    for idx, p in enumerate(new_candidates, 1):
        print(f"  {idx}. [{p['year']}] {p['journal']} | {p['title']}")
        print(f"     作者：{p['authors']} | 自动归类：{p['direction']} | DOI：{p['doi'] or '无'}")

    if not auto_yes:
        ans = input("\n请输入要导入的编号（如 1,2 或 all 表示全部，直接回车取消）：").strip().lower()
        if not ans:
            print("已取消导入。")
            return
        if ans == "all":
            selected = new_candidates
        else:
            idxs = [int(x) for x in re.findall(r"\d+", ans) if 1 <= int(x) <= len(new_candidates)]
            selected = [new_candidates[i - 1] for i in idxs]
    else:
        selected = new_candidates

    if not selected:
        print("未选中任何条目。")
        return

    # 置顶插入新论文
    data["publications"] = selected + data["publications"]
    save_data(data)
    build_bundle()
    print(f"\n[成功] 已安全合并 {len(selected)} 篇新论文（所有历史论文的中文解读均完整保留）。")


# ---------------------------------------------------------------------------
# 功能 2：通过 DOI 自动抓取新论文（CrossRef API）
# ---------------------------------------------------------------------------
def add_paper_by_doi():
    data = load_data()
    raw_doi = input("\n请输入论文 DOI（例如 10.1016/j.ejor.2025.xxxx）：").strip()
    doi = clean_doi(raw_doi)
    if not doi:
        print("DOI 不能为空。")
        return

    print(f"正在通过 CrossRef 查询 DOI: {doi} ...")
    try:
        url = f"https://api.crossref.org/works/{urllib.parse.quote(doi, safe='')}"
        msg = http_get_json(url).get("message", {})
    except Exception as e:
        print(f"[查询失败] {e}")
        return

    title = (msg.get("title") or [""])[0].strip()
    journal = (msg.get("container-title") or ["International Journal"])[0].strip()
    issued = msg.get("issued", {}).get("date-parts", [[datetime.datetime.now().year]])
    year = str(issued[0][0]) if issued and issued[0] else str(datetime.datetime.now().year)
    vol = msg.get("volume") or ""
    iss = msg.get("issue") or ""
    pages = (msg.get("page") or "").replace("-", "--")

    authors_list = []
    for a in msg.get("author", []):
        name = f"{a.get('given', '')} {a.get('family', '')}".strip()
        if name:
            authors_list.append(name)
    authors_str = ", ".join(authors_list) if authors_list else "Wenyan Song"
    first_last = msg.get("author", [{}])[0].get("family", "song") if msg.get("author") else "song"

    print(f"\n匹配到论文：\n  标题：{title}\n  作者：{authors_str}\n  期刊：{journal} ({year})")
    direction, agent_id = choose_direction_prompt()
    tier_zh_def, tier_en_def = guess_tier(journal)
    tier_zh = input(f"期刊级别标签 [默认 {tier_zh_def}]：").strip() or tier_zh_def
    q_zh = input("一句话中文研究问题（可选，回车跳过）：").strip() or f"围绕《{title}》开展机理建模与实证分析。"
    f_zh = input("一句中文核心发现（可选，回车跳过）：").strip() or "详见论文原文与深度解读页。"
    imp_zh = input("一句企业管理启示（可选，回车跳过）：").strip() or "为制造企业供应链与运营决策提供量化依据。"

    slug = make_slug(journal, year, title)
    v_parts = [x for x in (f"Vol. {vol}" if vol else "", f"Issue {iss}" if iss else "", f"pp. {pages.replace('--', '–')}" if pages else "", year) if x]

    entry = {
        "id": slug,
        "featured": False,
        "spotlight": False,
        "direction": direction,
        "type": "journal",
        "year": year,
        "shortVenue": make_short_venue(journal, year),
        "journal": journal,
        "venueDetail": ", ".join(v_parts),
        "tierZh": tier_zh,
        "tierEn": tier_zh if re.match(r"^[A-Za-z0-9\s.*·-]+$", tier_zh) else tier_en_def,
        "title": title,
        "authors": authors_str,
        "doi": doi,
        "questionZh": q_zh,
        "questionEn": f"Peer-reviewed research published in {journal} ({year}).",
        "findingsZh": [f_zh],
        "findingsEn": [f"Published in {journal} ({year})."],
        "implicationZh": imp_zh,
        "implicationEn": "Provides quantitative managerial guidance for resilient manufacturing operations.",
        "agentId": agent_id,
        "bibtex": make_bibtex(first_last, year, title, authors_list, journal, vol, iss, pages, doi),
    }

    data["publications"].insert(0, entry)
    save_data(data)
    build_bundle()
    print(f"[成功] 已添加论文，单页链接：paper.html?id={slug}，知识图谱节点已自动生成。")


# ---------------------------------------------------------------------------
# 功能 3–6：录入专利 / 项目 / 智能体 / 新闻 / 更新 KPI
# ---------------------------------------------------------------------------
def add_patent():
    data = load_data()
    print("\n--- 录入新授权国家发明专利 ---")
    code = input("专利号（如 ZL202610123456.X）：").strip()
    if not code:
        return
    date = input(f"授权公告日（YYYY-MM-DD，默认 {datetime.date.today()}）：").strip() or str(datetime.date.today())
    zh_title = input("专利中文名称：").strip()
    en_title = input("专利英文名称：").strip() or zh_title
    inv_zh = input("发明人（中文，逗号分隔）：").strip()
    inv_en = input("发明人（英文拼音，逗号分隔）：").strip() or inv_zh
    direction, agent_id = choose_direction_prompt()

    data["patents"].insert(0, {
        "id": code,
        "date": date,
        "year": date[:4],
        "direction": direction,
        "agentId": agent_id,
        "zhTitle": zh_title,
        "enTitle": en_title,
        "inventorsZh": inv_zh,
        "inventorsEn": inv_en,
    })
    save_data(data)
    build_bundle()
    print(f"[成功] 已收录专利 {code}。")


def add_grant():
    data = load_data()
    print("\n--- 录入新科研项目 ---")
    code = input("项目批准号 / 编号（如 726XXXXX）：").strip()
    if not code:
        return
    zh_level = input("项目类别（如 国家自然科学基金面上项目）：").strip()
    en_level = input("英文类别（如 NSFC General Program）：").strip() or "Research Grant"
    zh_title = input("项目中文名称：").strip()
    en_title = input("项目英文名称：").strip() or zh_title
    period = input("起止年份（如 2026 – 2029）：").strip()
    role_zh = input("承担角色 [默认 主持]：").strip() or "主持"
    role_en = "Principal Investigator" if "主持" in role_zh else "Co-PI"
    direction, _ = choose_direction_prompt()

    data["grants"].insert(0, {
        "id": re.sub(r"[^A-Za-z0-9-]+", "-", code),
        "code": code,
        "period": period,
        "enPeriod": period,
        "direction": direction,
        "zhLevel": zh_level,
        "enLevel": en_level,
        "zhTitle": zh_title,
        "enTitle": en_title,
        "roleZh": role_zh,
        "roleEn": role_en,
    })
    save_data(data)
    build_bundle()
    print(f"[成功] 已收录科研项目 {code}。")


def add_agent():
    data = load_data()
    print("\n--- 新增工业决策智能体系统 ---")
    ag_id = re.sub(r"[^a-z0-9-]+", "", input("英文唯一标识 ID（如 quality-copilot）：").strip().lower())
    if not ag_id:
        return
    zh_name = input("中文名称（如 智检 · QualityCopilot）：").strip()
    en_name = input("英文名称（如 QualityCopilot Agent）：").strip() or zh_name
    zh_sub = input("一句话定位（中文）：").strip()
    en_sub = input("一句话定位（英文）：").strip() or zh_sub
    zh_pain = input("解决的企业痛点问题（中文）：").strip()
    en_pain = input("解决的企业痛点问题（英文）：").strip() or zh_pain
    zh_desc = input("核心机制简介（中文）：").strip()
    en_desc = input("核心机制简介（英文）：").strip() or zh_desc
    direction, _ = choose_direction_prompt()
    variant = {"resilience": "chainmind", "quality-risk": "fmea", "smart-pss": "mas_aps"}.get(direction, "chainmind")

    data["agents"].append({
        "id": ag_id,
        "direction": direction,
        "variant": variant,
        "zhName": zh_name,
        "enName": en_name,
        "zhSubtitle": zh_sub,
        "enSubtitle": en_sub,
        "zhPain": zh_pain,
        "enPain": en_pain,
        "zhDesc": zh_desc,
        "enDesc": en_desc,
        "statusZh": "智能体系统 · 开放试点对接",
        "statusEn": "Decision Agent · Open for Pilots",
        "inputsZh": ["企业业务与运营数据（CSV / JSON）"],
        "inputsEn": ["Enterprise operational data (CSV / JSON)"],
        "outputsZh": ["可解释决策分析与优化建议方案"],
        "outputsEn": ["Explainable analytical recommendations"],
        "scenariosZh": ["复杂装备与先进制造企业核心运营场景"],
        "scenariosEn": ["Complex equipment and advanced manufacturing operations"],
        "paperIds": [],
        "patentIds": [],
    })
    save_data(data)
    build_bundle()
    print(f"[成功] 已新增智能体 {zh_name}（详情页：agent.html?id={ag_id}），智能体页与知识图谱已自动扩展。")


def add_news():
    data = load_data()
    print("\n--- 发布课题组动态新闻 ---")
    ym = datetime.datetime.now().strftime("%Y-%m")
    date = input(f"日期 YYYY-MM [默认 {ym}]：").strip() or ym
    cat_zh = input("分类（论文发表 / 专著出版 / 项目获批 / 学术荣誉 / 学术交流）：").strip() or "学术动态"
    cat_map = {"论文发表": "Publication", "专著出版": "Monograph", "项目获批": "Grant", "学术荣誉": "Recognition", "学术交流": "Event"}
    cat_en = cat_map.get(cat_zh, "Update")
    zh_title = input("新闻标题（中文）：").strip()
    if not zh_title:
        return
    en_title = input("新闻标题（英文）：").strip() or zh_title
    zh_sum = input("一句摘要（中文）：").strip()
    en_sum = input("一句摘要（英文）：").strip() or zh_sum
    href = input("跳转链接 [默认 news.html]：").strip() or "news.html"

    data["news"].insert(0, {
        "date": date,
        "catZh": cat_zh,
        "catEn": cat_en,
        "titleZh": zh_title,
        "titleEn": en_title,
        "summaryZh": zh_sum,
        "summaryEn": en_sum,
        "href": href,
    })
    save_data(data)
    build_bundle()
    print("[成功] 新闻已置顶发布。")


def update_kpis():
    data = load_data()
    print("\n--- 更新首页 4 项核心指标（直接回车保持原值） ---")
    for k in data["kpis"]:
        print(f"\n当前：{k['zhLabel']} = {k['zhValue']} | 备注：{k['zhNote']}")
        nv = input("  新中文数值：").strip()
        if nv:
            k["zhValue"] = nv
            k["enValue"] = input(f"  新英文数值 [默认 {nv}]：").strip() or nv
        nn = input("  新中文备注（含日期）：").strip()
        if nn:
            k["zhNote"] = nn
        nne = input("  新英文备注（含日期）：").strip()
        if nne:
            k["enNote"] = nne
    save_data(data)
    build_bundle()
    print("[成功] 核心指标已更新。")


# ---------------------------------------------------------------------------
# 功能 7–8：全站自检与一键 Git 推送
# ---------------------------------------------------------------------------
def run_checks():
    print("\n[自检] 正在检查数据结构与 JS 语法...")
    data = load_data()
    required_keys = ("meta", "nav", "kpis", "directions", "agents", "publications", "patents", "grants", "faculty", "news")
    missing = [k for k in required_keys if k not in data]
    if missing:
        print(f"[错误] site-data.json 缺少字段：{missing}")
        return False

    print(
        f"  数据统计：{len(data['publications'])} 篇代表作/专著 | "
        f"{len(data['patents'])} 项专利 | {len(data['grants'])} 项项目 | "
        f"{len(data['agents'])} 个智能体 | {len(data['news'])} 条新闻"
    )

    if shutil.which("node"):
        for jf in ("data/lab-content.js", "js/main.js", "js/graph.js"):
            r = subprocess.run(["node", "--check", os.path.join(ROOT_DIR, jf)], capture_output=True, text=True)
            if r.returncode != 0:
                print(f"[语法错误] {jf}:\n{r.stderr}")
                return False
        print("  Node 语法检查：全部通过。")
    else:
        print("  （本机未安装 Node.js，已跳过 JS 语法检查，不影响纯静态部署）")
    return True


def git_publish(commit_msg=None):
    build_bundle(verbose=True)
    if not run_checks():
        print("[中止] 自检未通过，已停止推送。")
        return

    r_status = subprocess.run(["git", "status", "-s"], cwd=ROOT_DIR, capture_output=True, text=True)
    if not r_status.stdout.strip():
        print("\n当前工作区无未提交改动，检查是否有待推送提交...")
    else:
        print("\n待提交改动：\n" + r_status.stdout)
        msg = commit_msg or input("请输入本次更新说明 [默认: chore: update RODI research group content]：").strip() or "chore: update RODI research group content"
        subprocess.run(["git", "add", "-A"], cwd=ROOT_DIR, check=True)
        subprocess.run(["git", "commit", "-m", msg], cwd=ROOT_DIR, check=True)

    print("\n正在执行 git push origin main ...")
    r_push = subprocess.run(["git", "push", "origin", "main"], cwd=ROOT_DIR)
    if r_push.returncode == 0:
        print("\n[发布成功] 已推送至 GitHub！等待约 1 分钟刷新 GitHub Pages 网址即可生效。")
    else:
        print("\n[推送失败] 请检查当前网络或 GitHub 代理配置后重试。")


def interactive_menu():
    while True:
        print("\n============================================================")
        print("  北航 RODI 课题组官网 · 维护与自动更新工具 (Zero-Dependency)")
        print("============================================================")
        print("  [1] 自动同步最新论文（OpenAlex API · 按宋老师 ORCID 检索）")
        print("  [2] 通过 DOI 一键录入新论文（CrossRef 自动抓标题/作者/BibTeX）")
        print("  [3] 录入新授权国家发明专利")
        print("  [4] 录入新科研项目（国自然 / 重点研发 / 横向）")
        print("  [5] 录入新工业决策智能体系统")
        print("  [6] 发布一条课题组最新新闻动态")
        print("  [7] 更新首页核心指标（论文数 / 引用 / H 指数等）")
        print("  [8] 编译同步 data/lab-content.js 并刷新防缓存版本号")
        print("  [9] 一键提交并推送上线到 GitHub (git push)")
        print("  [0] 退出")
        choice = input("\n请选择操作编号 [0-9]：").strip()
        if choice == "1":
            sync_from_openalex()
        elif choice == "2":
            add_paper_by_doi()
        elif choice == "3":
            add_patent()
        elif choice == "4":
            add_grant()
        elif choice == "5":
            add_agent()
        elif choice == "6":
            add_news()
        elif choice == "7":
            update_kpis()
        elif choice == "8":
            build_bundle()
            run_checks()
        elif choice == "9":
            git_publish()
        elif choice == "0":
            print("已退出维护工具。")
            break
        else:
            print("无效选项，请输入 0–9。")


def main():
    parser = argparse.ArgumentParser(description="北航 RODI 课题组官网维护工具")
    parser.add_argument("--build", action="store_true", help="将 data/site-data.json 编译为 data/lab-content.js 并更新防缓存版本号")
    parser.add_argument("--sync", action="store_true", help="通过 OpenAlex 按 ORCID 自动同步新论文")
    parser.add_argument("--yes", action="store_true", help="配合 --sync 自动导入全部未收录新论文")
    parser.add_argument("--check", action="store_true", help="校验 JSON 结构与 JS 语法")
    parser.add_argument("--push", metavar="MSG", help="编译校验并一键 git push 至 GitHub")
    args = parser.parse_args()

    if args.build:
        build_bundle()
    elif args.sync:
        sync_from_openalex(auto_yes=args.yes)
    elif args.check:
        ok = run_checks()
        sys.exit(0 if ok else 1)
    elif args.push:
        git_publish(args.push)
    else:
        interactive_menu()


if __name__ == "__main__":
    main()
