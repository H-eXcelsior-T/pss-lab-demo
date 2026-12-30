# -*- coding: utf-8 -*-
"""
Static Site Generator for Resilient Supply Chain & Smart Service Lab (Beihang SEM)
Generates pure static, SEO-indexed, zero-dependency HTML pages for:
  - Chinese root (./*.html, ./papers/*.html)
  - English mirror (./en/*.html, ./en/papers/*.html)
Run: python scripts/build_site.py
"""
import hashlib
import html
import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(BASE_DIR, "data"))


def compute_asset_version():
    h = hashlib.sha256()
    for rel_asset in ("css/style.css", "js/main.js"):
        ap = os.path.join(BASE_DIR, rel_asset.replace("/", os.sep))
        if os.path.exists(ap):
            h.update(open(ap, "rb").read())
    return h.hexdigest()[:10]


ASSET_VER = compute_asset_version()

from lab_data import (
    AGENTS,
    COLLAB_CASES,
    DIRECTIONS,
    GRANTS,
    INTL_COLLABS,
    KPIS,
    NAV_ITEMS,
    NEWS_ITEMS,
    PAPERS,
    PATENTS,
    SITE_META,
)

GENERATED_FILES = []


def esc(val):
    return html.escape(str(val or ""), quote=True)


def write_page(rel_path, content):
    out_path = os.path.join(BASE_DIR, rel_path.replace("/", os.sep))
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    GENERATED_FILES.append(rel_path)


def lang_counterpart(rel_path, lang):
    if lang == "zh":
        return "en/" + rel_path
    if rel_path.startswith("en/"):
        return rel_path[3:]
    return rel_path


def make_prefix(rel_path):
    depth = rel_path.count("/")
    return "../" * depth


def render_svg_diagram(variant, lang):
    en = lang == "en"
    if variant == "chainmind":
        return (
            '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="ChainMind Network Architecture">'
            '<rect width="560" height="190" rx="8" fill="#f8fafc"/>'
            '<line x1="115" y1="95" x2="235" y2="55" stroke="#94a3b8" stroke-width="1.8"/>'
            '<line x1="115" y1="95" x2="235" y2="135" stroke="#9e4722" stroke-width="2.2"/>'
            '<line x1="275" y1="55" x2="405" y2="95" stroke="#1b5e7a" stroke-width="1.8"/>'
            '<line x1="275" y1="135" x2="405" y2="95" stroke="#9e4722" stroke-width="2.2" stroke-dasharray="5 3"/>'
            '<rect x="28" y="72" width="110" height="46" rx="6" fill="#102a4e"/>'
            '<text x="83" y="92" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">'
            + ("Tier-N Suppliers" if en else "多级配套企业") + '</text>'
            '<text x="83" y="108" text-anchor="middle" fill="#cbd5e1" font-size="10">'
            + ("BOM & Capacity" if en else "BOM 与产能网") + '</text>'
            '<rect x="200" y="28" width="136" height="48" rx="6" fill="#ffffff" stroke="#1b5e7a" stroke-width="1.6"/>'
            '<text x="268" y="49" text-anchor="middle" fill="#102a4e" font-size="11.5" font-weight="700">'
            + ("Structural Filter" if en else "结构约束建模") + '</text>'
            '<text x="268" y="65" text-anchor="middle" fill="#5b697c" font-size="10">'
            + ("Lead-Time / SLA" if en else "交期与替代弹性") + '</text>'
            '<rect x="200" y="112" width="136" height="48" rx="6" fill="#9e4722"/>'
            '<text x="268" y="133" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">'
            + ("Hidden Hub Alert" if en else "隐性关键瓶颈") + '</text>'
            '<text x="268" y="149" text-anchor="middle" fill="#fde68a" font-size="10">'
            + ("Cascade Score" if en else "级联风险排序") + '</text>'
            '<rect x="392" y="70" width="140" height="50" rx="6" fill="#1b5e7a"/>'
            '<text x="462" y="92" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">'
            + ("Mitigation Plan" if en else "韧性重构预案") + '</text>'
            '<text x="462" y="108" text-anchor="middle" fill="#e0f2fe" font-size="10">'
            + ("Backup Sourcing" if en else "备选切换与缓冲") + '</text>'
            '</svg>'
        )
    if variant == "fmea":
        return (
            '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="FMEA Risk Propagation Diagram">'
            '<rect width="560" height="190" rx="8" fill="#f8fafc"/>'
            '<rect x="24" y="34" width="144" height="52" rx="6" fill="#ffffff" stroke="#102a4e" stroke-width="1.5"/>'
            '<text x="96" y="56" text-anchor="middle" fill="#102a4e" font-size="11.5" font-weight="700">'
            + ("Field Reviews & Logs" if en else "运维台账与评论") + '</text>'
            '<text x="96" y="72" text-anchor="middle" fill="#5b697c" font-size="10">'
            + ("Text Extraction" if en else "语义隐患抽取") + '</text>'
            '<rect x="24" y="108" width="144" height="52" rx="6" fill="#ffffff" stroke="#1b5e7a" stroke-width="1.5"/>'
            '<text x="96" y="130" text-anchor="middle" fill="#102a4e" font-size="11.5" font-weight="700">'
            + ("Cloud Uncertainty" if en else "云模型专家评价") + '</text>'
            '<text x="96" y="146" text-anchor="middle" fill="#5b697c" font-size="10">'
            + ("Fuzziness & Variance" if en else "模糊与随机刻画") + '</text>'
            '<line x1="168" y1="60" x2="218" y2="95" stroke="#1b5e7a" stroke-width="1.8"/>'
            '<line x1="168" y1="134" x2="218" y2="95" stroke="#1b5e7a" stroke-width="1.8"/>'
            '<rect x="218" y="62" width="140" height="66" rx="6" fill="#102a4e"/>'
            '<text x="288" y="88" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">'
            + ("Risk Propagation" if en else "风险传播图引擎") + '</text>'
            '<text x="288" y="106" text-anchor="middle" fill="#cbd5e1" font-size="10">'
            + ("Decay & Interaction" if en else "耦合交互与衰减") + '</text>'
            '<line x1="358" y1="95" x2="396" y2="95" stroke="#9e4722" stroke-width="2"/>'
            '<rect x="396" y="54" width="140" height="82" rx="6" fill="#9e4722"/>'
            '<text x="466" y="86" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">'
            + ("Action Priority" if en else "动态风险重排") + '</text>'
            '<text x="466" y="105" text-anchor="middle" fill="#fde68a" font-size="10">'
            + ("No Tied RPN Blindspots" if en else "消除 RPN 同分盲区") + '</text>'
            '<text x="466" y="121" text-anchor="middle" fill="#fde68a" font-size="10">'
            + ("Root Cause Intercept" if en else "阻断连锁失效") + '</text>'
            '</svg>'
        )
    # mas_aps or default
    return (
        '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="MAS-APS Human-AI Scheduling Diagram">'
        '<rect width="560" height="190" rx="8" fill="#f8fafc"/>'
        '<rect x="24" y="26" width="124" height="40" rx="5" fill="#102a4e"/>'
        '<text x="86" y="50" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">'
        + ("Order Agent" if en else "订单需求智能体") + '</text>'
        '<rect x="24" y="76" width="124" height="40" rx="5" fill="#1b5e7a"/>'
        '<text x="86" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">'
        + ("Resource Agent" if en else "产线资源智能体") + '</text>'
        '<rect x="24" y="126" width="124" height="40" rx="5" fill="#9e4722"/>'
        '<text x="86" y="150" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">'
        + ("Supplier Agent" if en else "供应链协同智能体") + '</text>'
        '<line x1="148" y1="46" x2="210" y2="95" stroke="#64748b" stroke-width="1.6"/>'
        '<line x1="148" y1="96" x2="210" y2="95" stroke="#64748b" stroke-width="1.6"/>'
        '<line x1="148" y1="146" x2="210" y2="95" stroke="#64748b" stroke-width="1.6"/>'
        '<rect x="210" y="50" width="144" height="90" rx="8" fill="#ffffff" stroke="#102a4e" stroke-width="1.8"/>'
        '<text x="282" y="84" text-anchor="middle" fill="#102a4e" font-size="12" font-weight="700">'
        + ("Human-AI Loop" if en else "人机协同谈判排程") + '</text>'
        '<text x="282" y="104" text-anchor="middle" fill="#5b697c" font-size="10">'
        + ("Planner Lock & Tradeoff" if en else "人工锁定 + 帕累托寻优") + '</text>'
        '<text x="282" y="120" text-anchor="middle" fill="#1b5e7a" font-size="10">'
        + ("Rush-Order Reschedule" if en else "动态插单快速重排") + '</text>'
        '<line x1="354" y1="95" x2="394" y2="95" stroke="#102a4e" stroke-width="2"/>'
        '<rect x="394" y="42" width="142" height="106" rx="6" fill="#eef3f8" stroke="#1b5e7a" stroke-width="1.5"/>'
        '<text x="465" y="64" text-anchor="middle" fill="#102a4e" font-size="11.5" font-weight="700">'
        + ("Executable Gantt" if en else "可执行调度甘特图") + '</text>'
        '<rect x="410" y="76" width="70" height="12" rx="3" fill="#102a4e"/>'
        '<rect x="434" y="96" width="84" height="12" rx="3" fill="#1b5e7a"/>'
        '<rect x="416" y="116" width="60" height="12" rx="3" fill="#9e4722"/>'
        '</svg>'
    )


def render_brand_svg():
    return (
        '<svg class="brand-logo-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
        '<rect x="2" y="2" width="36" height="36" rx="8" fill="#102a4e"/>'
        '<path d="M11 28V12h7.2c3.2 0 5.3 1.7 5.3 4.5 0 2.1-1.2 3.6-3.2 4.2l3.8 7.3h-3.6l-3.3-6.6h-3V28H11zm3.2-9.2h3.7c1.6 0 2.6-.8 2.6-2.1s-1-2.1-2.6-2.1h-3.7v4.2z" fill="#ffffff"/>'
        '<circle cx="29.5" cy="14" r="3" fill="#9e4722"/>'
        '<path d="M26 28c1.9 0 4.5-.8 4.5-3.4 0-1.9-1.5-2.7-3.4-3.2l-1.4-.4" fill="none" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round"/>'
        '</svg>'
    )


def render_shell(rel_path, lang, active_id, title, description, body_html, extra_head="", extra_scripts=""):
    prefix = make_prefix(rel_path)
    counterpart_rel = lang_counterpart(rel_path, lang)
    counterpart_href = prefix + counterpart_rel
    lab_name = SITE_META["lab_name"][lang]
    affil = SITE_META["affiliation"][lang]
    html_lang = "en" if lang == "en" else "zh-CN"

    if lang == "en":
        zh_alt = prefix + counterpart_rel
        en_alt = prefix + rel_path
    else:
        zh_alt = prefix + rel_path
        en_alt = prefix + counterpart_rel

    nav_links_html = []
    drawer_links_html = []
    for item in NAV_ITEMS:
        href = prefix + ("en/" if lang == "en" else "") + item["slug"]
        cls = "nav-link active" if item["id"] == active_id else "nav-link"
        label = item["en"] if lang == "en" else item["zh"]
        nav_links_html.append(f'<a class="{cls}" href="{esc(href)}">{esc(label)}</a>')
        drawer_links_html.append(f'<a class="{cls}" href="{esc(href)}">{esc(label)}</a>')

    join_href = prefix + ("en/join.html" if lang == "en" else "join.html")
    join_label = "Join Us" if lang == "en" else "招贤纳新"
    drawer_links_html.append(f'<a class="nav-link" href="{esc(join_href)}" style="font-weight:700;color:#102a4e;">{esc(join_label)}</a>')
    lang_btn_text = "中文" if lang == "en" else "EN"

    home_href = prefix + ("en/index.html" if lang == "en" else "index.html")
    base_prefix = prefix + ("en/" if lang == "en" else "")

    footer_html = f"""
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4 class="footer-heading">{esc(lab_name)}</h4>
          <p style="margin:0 0 8px;font-size:13.5px;color:#e2e8f0;font-weight:600;">{esc(affil)}</p>
          <p style="margin:0 0 8px;font-size:13px;color:#94a3b8;">{esc(SITE_META['department'][lang])}</p>
          <p style="margin:0 0 8px;font-size:13px;color:#94a3b8;">{esc(SITE_META['address'][lang])}</p>
          <p style="margin:0;font-size:13px;">Email: <a href="mailto:{esc(SITE_META['email'])}" style="color:#93c5fd;">{esc(SITE_META['email'])}</a></p>
        </div>
        <div>
          <h4 class="footer-heading">{"Research & Products" if lang == "en" else "科研方向与工具"}</h4>
          <ul class="footer-links">
            <li><a href="{esc(base_prefix)}research.html">{"Research Directions & Grants" if lang == "en" else "三大研究方向与在研项目"}</a></li>
            <li><a href="{esc(base_prefix)}agents.html">{"Decision Intelligence Agents" if lang == "en" else "三大决策智能体产品"}</a></li>
            <li><a href="{esc(base_prefix)}publications.html">{"Papers, Monograph & Patents" if lang == "en" else "学术论文、专著与专利"}</a></li>
            <li><a href="{esc(base_prefix)}observatory.html">{"Supply Chain Resilience Observatory" if lang == "en" else "重点产业链韧性观察（季刊）"}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-heading">{"People & Collaboration" if lang == "en" else "团队发展与产业合作"}</h4>
          <ul class="footer-links">
            <li><a href="{esc(base_prefix)}songwenyan.html">{"Prof. Wenyan Song" if lang == "en" else "宋文燕教授学术主页"}</a></li>
            <li><a href="{esc(base_prefix)}collaboration.html">{"Industry Partnerships & Training" if lang == "en" else "企业合作与高管课程"}</a></li>
            <li><a href="{esc(base_prefix)}join.html">{"Postdoc, PhD & Master Openings" if lang == "en" else "博士后、博硕招生与访学"}</a></li>
            <li><a href="{esc(base_prefix)}news.html">{"News & Milestones" if lang == "en" else "新闻动态归档"}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-heading">{"Verified Academic Profiles" if lang == "en" else "官方学术档案入口"}</h4>
          <ul class="footer-links">
            <li><a href="{esc(SITE_META['links']['buaa_sem_zh'] if lang == 'zh' else SITE_META['links']['buaa_shi_en'])}" target="_blank" rel="noopener">{"Beihang University Faculty Profile" if lang == "en" else "北京航空航天大学教师主页"}</a></li>
            <li><a href="{esc(SITE_META['links']['scholar'])}" target="_blank" rel="noopener">Google Scholar (AUG8X5wAAAAJ)</a></li>
            <li><a href="{esc(SITE_META['links']['researchgate'])}" target="_blank" rel="noopener">ResearchGate Profile</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 {esc(lab_name)} · {esc(affil)}</span>
        <span>{"No institutional emblem graphic is used pending approval." if lang == "en" else "注：当前页眉及页脚仅作学院文字署名，校徽图形使用按学校规定报批。"}</span>
      </div>
    </div>
  </footer>"""

    return f"""<!DOCTYPE html>
<html lang="{html_lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}" />
  <meta property="og:title" content="{esc(title)}" />
  <meta property="og:description" content="{esc(description)}" />
  <meta property="og:type" content="website" />
  <link rel="alternate" hreflang="zh-CN" href="{esc(zh_alt)}" />
  <link rel="alternate" hreflang="en" href="{esc(en_alt)}" />
  {extra_head}
  <link rel="stylesheet" href="{esc(prefix)}css/style.css?v={ASSET_VER}" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-wrap" href="{esc(home_href)}">
        {render_brand_svg()}
        <div class="brand-text">
          <span class="brand-name">{esc(lab_name)}</span>
          <span class="brand-sub">{esc(affil)}</span>
        </div>
      </a>
      <nav class="main-nav" aria-label="Main navigation">
        {"".join(nav_links_html)}
      </nav>
      <div class="header-actions">
        <a class="lang-link" href="{esc(counterpart_href)}" aria-label="Switch language">{esc(lang_btn_text)}</a>
        <a class="nav-cta" href="{esc(join_href)}">{esc(join_label)}</a>
        <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Menu" aria-expanded="false">&#9776;</button>
      </div>
    </div>
    <div class="mobile-drawer" id="mobileDrawer">
      <div class="mobile-drawer-links">
        {"".join(drawer_links_html)}
      </div>
    </div>
  </header>

  <main>
{body_html}
  </main>

{footer_html}
  <script src="{esc(prefix)}js/main.js?v={ASSET_VER}"></script>
  {extra_scripts}
</body>
</html>
"""


def paper_card_by_slug(slug):
    for p in PAPERS:
        if p["slug"] == slug:
            return p
    return PAPERS[0]


def agent_by_slug(slug):
    for a in AGENTS:
        if a["slug"] == slug:
            return a
    return AGENTS[0]


def build_home(lang):
    en = lang == "en"
    rel = "en/index.html" if en else "index.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    # 1. Hero (2 CTA buttons, clear affiliation, 1-sentence value prop, aerospace background)
    hero_html = f"""
    <section class="hero-banner">
      <div class="hero-bg-layer" style="background-image: url('{esc(prefix)}assets/images/hero-bg.jpg');"></div>
      <div class="hero-overlay"></div>
      <div class="hero-inner">
        <div class="container">
          <div class="hero-content">
            <span class="hero-affiliation">{esc(SITE_META['affiliation'][lang])} · {esc(SITE_META['department'][lang])}</span>
            <h1 class="hero-title">{esc(SITE_META['lab_name'][lang])}</h1>
            <p class="hero-value-prop">{esc(SITE_META['hero_value_prop'][lang])}</p>
            <p class="hero-desc">{esc(SITE_META['hero_desc'][lang])}</p>
            <div class="hero-actions">
              <a class="btn-hero-solid" href="{esc(base)}collaboration.html">{"Industry Collaboration" if en else "企业合作与咨询"}</a>
              <a class="btn-hero-glass" href="{esc(base)}publications.html">{"Representative Papers" if en else "代表成果与论文"}</a>
            </div>
          </div>
        </div>
      </div>
    </section>"""

    # 2. Credibility Metrics Strip (with explicit source & date)
    kpi_cards = []
    for k in KPIS:
        kpi_val = k.get("en_value", k.get("zh_value")) if en else k.get("zh_value", k.get("en_value"))
        kpi_cards.append(
            f'<a class="kpi-card" href="{esc(base + k["href"])}">'
            f'<div class="kpi-value">{esc(kpi_val)}</div>'
            f'<div class="kpi-label">{esc(k["en_label"] if en else k["zh_label"])}</div>'
            f'<div class="kpi-source">{esc(k["en_src"] if en else k["zh_src"])}</div>'
            f'</a>'
        )
    kpi_html = f'<section class="kpi-strip"><div class="container"><div class="kpi-grid">{"".join(kpi_cards)}</div></div></section>'

    # 3. Three Core Research Directions + Crosscutting Human-AI Thread
    dir_cards = []
    for d in DIRECTIONS:
        tags = d["tags_en"] if en else d["tags_zh"]
        dir_cards.append(
            '<article class="direction-card">'
            '<div class="direction-head">'
            f'<span class="direction-num">{esc(d["num"])}</span>'
            f'<h3 style="margin:0;font-size:17.5px;color:#102a4e;">{esc(d["en_title"] if en else d["zh_title"])}</h3>'
            '</div>'
            f'<p class="direction-q">{esc(d["en_question"] if en else d["zh_question"])}</p>'
            f'<p style="margin:0;font-size:13.5px;color:#5b697c;">{esc(d["en_desc"] if en else d["zh_desc"])}</p>'
            f'<div class="tag-row">{"".join(f"<span class=tag-pill>{esc(t)}</span>" for t in tags)}</div>'
            '<div class="direction-links">'
            f'<a href="{esc(base)}papers/{esc(d["paper_slug"])}.html">{esc(d["en_paper_label"] if en else d["zh_paper_label"])} &rarr;</a>'
            f'<a href="{esc(base)}{esc(d["agent_slug"])}">{esc(d["en_agent_label"] if en else d["zh_agent_label"])} &rarr;</a>'
            '</div>'
            '</article>'
        )

    sec_dirs = f"""
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">RESEARCH DIRECTIONS</div>
            <h2 class="section-title">{"Three Core Research Directions" if en else "三大核心研究方向"}</h2>
            <p class="section-desc">{"Each direction connects one scientific question, one flagship paper, and one decision-support agent." if en else "每个方向严格对应“一个核心问题 + 一篇代表作 + 一个智能体决策工具”，形成从机理建模到决策原型的闭环。"}</p>
          </div>
          <a class="section-more" href="{esc(base)}research.html">{"Research Map & Grants &rarr;" if en else "研究图谱与项目 &rarr;"}</a>
        </div>
        <div class="grid-3">{"".join(dir_cards)}</div>
        <div class="thread-banner">
          <div>
            <strong style="color:#102a4e;">{"Crosscutting Theme: Human-AI Collaborative Decision Intelligence" if en else "贯穿主线：人机融合与智能决策"}</strong>
            <span style="color:#334155;margin-left:8px;">{"Operationalized through Qunce MAS-APS for planner-in-the-loop multi-agent scheduling." if en else "以群策 · MAS-APS 多智能体排产为核心载体，让领域专家经验与多智能体算法协同决策。"}</span>
          </div>
          <a class="btn btn-primary btn-sm" href="{esc(base)}agent-mas-aps.html">{"Explore MAS-APS &rarr;" if en else "查看群策 MAS-APS &rarr;"}</a>
        </div>
      </div>
    </section>"""

    # 4. Three Decision Intelligence Agents (Replacing System A-D)
    agent_cards = []
    for a in AGENTS:
        agent_cards.append(
            '<article class="agent-card">'
            f'<div class="agent-visual">{render_svg_diagram(a["variant"], lang)}</div>'
            '<div class="agent-body">'
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">'
            f'<h3 style="margin:0;font-size:18px;color:#102a4e;">{esc(a["en_name"] if en else a["zh_name"])}</h3>'
            f'<span class="status-badge {esc(a["status_class"])}">{esc(a["en_maturity" if "en_maturity" in a else "maturity_en"] if en else a["maturity_zh"])}</span>'
            '</div>'
            f'<div style="font-size:13px;font-weight:600;color:#9e4722;">{esc(a["en_pain"] if en else a["zh_pain"])}</div>'
            f'<p style="margin:0;font-size:13.5px;color:#5b697c;">{esc(a["en_summary"] if en else a["zh_summary"])}</p>'
            '<div class="agent-foot">'
            f'<span style="font-size:12px;color:#5b697c;">{"Based on " + str(len(a["papers"])) + " papers" if en else "依托 " + str(len(a["papers"])) + " 篇代表论文 · " + str(len(a["patents"])) + " 项专利"}</span>'
            f'<a class="btn btn-primary btn-sm" href="{esc(base)}{esc(a["slug"])}">{"Agent Page &rarr;" if en else "进入产品专页 &rarr;"}</a>'
            '</div>'
            '</div>'
            '</article>'
        )

    sec_agents = f"""
    <section class="section section-subtle">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">DECISION INTELLIGENCE AGENTS</div>
            <h2 class="section-title">{"Three Industrial AI Decision Agents" if en else "三大工业智能决策体原型"}</h2>
            <p class="section-desc">{"Replacing generic prototypes with problem-driven agents grounded in our peer-reviewed algorithms and national patents." if en else "面向供应链预警、质量 FMEA 风险控制与多品种排产三大真实企业难题（如实标注研究原型进度，团队正补充界面实拍演示）。"}</p>
          </div>
          <a class="section-more" href="{esc(base)}agents.html">{"All Agents &rarr;" if en else "智能体总览 &rarr;"}</a>
        </div>
        <div class="grid-3">{"".join(agent_cards)}</div>
      </div>
    </section>"""

    # 5. Three Featured Research Findings ("写了发现了什么，不只列题目")
    featured_papers = [p for p in PAPERS if p["featured"]][:3]
    finding_cards = []
    for p in featured_papers:
        findings = p["findings_en"] if en else p["findings_zh"]
        tier = p["tier_en"] if en else p["tier_zh"]
        finding_cards.append(
            '<article class="finding-card">'
            '<div class="pub-badges">'
            f'<span class="tier-badge">{esc(tier)}</span>'
            f'<span class="tag-pill tag-pill-accent">{esc(p["year"])}</span>'
            '</div>'
            f'<h3 style="margin:0;font-size:16px;color:#102a4e;line-height:1.45;">{esc(p["title"])}</h3>'
            f'<div style="font-size:12.5px;color:#5b697c;">{esc(p["authors_display"])} · {esc(p["venue_short"])}</div>'
            '<div class="finding-takeaway">'
            f'<strong>{"What We Found: " if en else "核心发现："}</strong>{esc(findings[0])}'
            '</div>'
            f'<p style="margin:0;font-size:13.5px;color:#334155;"><strong>{"Takeaway: " if en else "管理启示："}</strong>{esc(p["implications_en"] if en else p["implications_zh"])}</p>'
            '<div style="margin-top:auto;display:flex;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid #e2e8f0;">'
            f'<a class="btn btn-primary btn-sm" href="{esc(base)}papers/{esc(p["slug"])}.html">{"Full Paper Summary &rarr;" if en else "查看论文深度解读 &rarr;"}</a>'
            f'<button class="btn btn-secondary btn-sm" type="button" data-bib-text="{esc(p["bibtex"])}">BibTeX</button>'
            '</div>'
            '</article>'
        )

    sec_findings = f"""
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">SELECTED FINDINGS</div>
            <h2 class="section-title">{"Three Flagship Papers & Key Findings" if en else "三项代表作与核心发现"}</h2>
            <p class="section-desc">{"Beyond citation lists: each paper has a standalone webpage detailing the core question, empirical/analytical findings, and managerial implications." if en else "不止罗列题目，为每篇代表作提供单页深度解读，包含科学问题、核心发现与企业管理启示（含 Springer 2026 新书）。"}</p>
          </div>
          <a class="section-more" href="{esc(base)}publications.html">{"All Papers & Patents &rarr;" if en else "全部论文与专利 &rarr;"}</a>
        </div>
        <div class="grid-3">{"".join(finding_cards)}</div>
      </div>
    </section>"""

    # 6. Collaboration Cases & Quarterly Observatory
    collab_html = []
    for c in COLLAB_CASES:
        collab_html.append(
            '<article class="card-box" style="display:flex;flex-direction:column;gap:8px;">'
            f'<h3 style="margin:0;font-size:16.5px;color:#102a4e;">{esc(c["en_title"] if en else c["zh_title"])}</h3>'
            f'<p style="margin:0;font-size:13.5px;color:#5b697c;"><strong>{"Context: " if en else "场景背景："}</strong>{esc(c["en_bg"] if en else c["zh_bg"])}</p>'
            f'<p style="margin:0;font-size:13.5px;color:#334155;"><strong>{"Approach: " if en else "解决路径："}</strong>{esc(c["en_method"] if en else c["zh_method"])}</p>'
            f'<p style="margin:auto 0 0;padding-top:10px;border-top:1px dashed #e2e8f0;font-size:13px;color:#1b5e7a;font-weight:600;">{esc(c["en_deliverable"] if en else c["zh_deliverable"])}</p>'
            '</article>'
        )

    sec_collab = f"""
    <section class="section section-subtle">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">INDUSTRY ENGAGEMENT &amp; OBSERVATORY</div>
            <h2 class="section-title">{"How We Partner With Industry" if en else "企业合作方向与季度公共观察"}</h2>
            <p class="section-desc">{"Structured deliverables across advisory diagnostics, 4-8 week proof-of-concept sprints, joint grants, and executive workshops." if en else "聚焦联合研发、专题咨询与高管培训三类合作，并筹备发布《重点产业链韧性观察》季刊公共数据产品。"}</p>
          </div>
          <a class="section-more" href="{esc(base)}collaboration.html">{"Collaboration Ladder &rarr;" if en else "合作阶梯与表单 &rarr;"}</a>
        </div>
        <div class="grid-3">{"".join(collab_html)}</div>
        <div class="thread-banner" style="background:#ffffff;border-color:#cbd5e1;">
          <div>
            <strong style="color:#102a4e;">{"Public Research Product: Quarterly Key Supply Chain Resilience Observatory" if en else "公共研究产品预告：《重点产业链韧性观察》（季刊双语先导栏）"}</strong>
            <span style="color:#5b697c;margin-left:8px;">{"Pilot issue scoping civil aviation supply chain pressure index & structural indicators." if en else "首期以民用航空产业链为试点，采用“1 个综合压力指数 + 3 维分析框架 + 1 页方法解读”。"}</span>
          </div>
          <a class="btn btn-secondary btn-sm" href="{esc(base)}observatory.html">{"Preview Observatory &rarr;" if en else "查看观察专栏 &rarr;"}</a>
        </div>
      </div>
    </section>"""

    # 7. Prof. Song Profile Card + Recruitment Entry + 3 Latest News
    news_rows = []
    for n in NEWS_ITEMS[:3]:
        news_rows.append(
            f'<a class="compact-news-row" href="{esc(base + n["link"])}">'
            f'<span style="font-size:12.5px;font-weight:700;color:#5b697c;">{esc(n["date"])}</span>'
            f'<div style="font-size:13.5px;font-weight:600;color:#102a4e;">{esc(n["en_title"] if en else n["zh_title"])}</div>'
            '<span style="color:#1b5e7a;font-weight:700;">&rarr;</span>'
            '</a>'
        )

    pi_bio_short = (
        "Professor & PhD Supervisor at the School of Economics and Management, Beihang University (PhD in IE, SJTU; Postdoc, TU Munich). Elsevier China Highly Cited Researcher & Stanford Top 2% Scientist (2020–2025)."
        if en else
        "北京航空航天大学经济管理学院教授、博士生导师，上海交通大学工学博士、德国慕尼黑工业大学（TUM）博士后。2020–2025 连续 6 年入选爱思唯尔“中国高被引学者”及斯坦福“全球前 2% 顶尖科学家”。"
    )

    sec_pi_news = f"""
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">PRINCIPAL INVESTIGATOR &amp; NEWS</div>
            <h2 class="section-title">{"Lab Director, Openings & Latest News" if en else "课题组负责人、招贤纳新与动态"}</h2>
          </div>
          <a class="section-more" href="{esc(base)}news.html">{"All News &rarr;" if en else "新闻归档 &rarr;"}</a>
        </div>
        <div class="pi-home-grid">
          <div class="pi-compact-card">
            <div class="avatar-slot">
              {"Prof. W. Song<br/>Photo Slot" if en else "宋文燕教授<br/>高清证件照位"}
            </div>
            <div>
              <h3 style="margin:0 0 4px;font-size:20px;color:#102a4e;">{"Prof. Wenyan Song" if en else "宋文燕 教授 · 博士生导师"}</h3>
              <div style="font-size:13px;font-weight:600;color:#1b5e7a;margin-bottom:10px;">{esc(SITE_META['affiliation'][lang])}</div>
              <p style="margin:0 0 14px;font-size:13.5px;color:#334155;">{esc(pi_bio_short)}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a class="btn btn-primary btn-sm" href="{esc(base)}songwenyan.html">{"Full Academic Profile &rarr;" if en else "宋老师独立主页 &rarr;"}</a>
                <a class="btn btn-secondary btn-sm" href="{esc(base)}join.html">{"Postdoc / PhD / Master Openings &rarr;" if en else "博士后 / 博硕招生入口 &rarr;"}</a>
              </div>
            </div>
          </div>
          <div class="compact-news-list">
            {"".join(news_rows)}
          </div>
        </div>
      </div>
    </section>"""

    page_title = f"{SITE_META['lab_name'][lang]} | {SITE_META['affiliation'][lang]}"
    page_desc = f"{SITE_META['lab_name'][lang]} ({SITE_META['affiliation'][lang]}): {SITE_META['hero_value_prop'][lang]}"
    write_page(rel, render_shell(rel, lang, "home", page_title, page_desc, hero_html + kpi_html + sec_dirs + sec_agents + sec_findings + sec_collab + sec_pi_news))


def build_songwenyan(lang):
    en = lang == "en"
    rel = "en/songwenyan.html" if en else "songwenyan.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    title = ("Prof. Wenyan Song · Academic Profile | Beihang University SEM" if en else "宋文燕教授个人学术主页 · 北京航空航天大学经济管理学院")
    desc = ("Academic biography, appointments, editorial roles, awards (2020-2025), courses, and invited talks of Prof. Wenyan Song." if en else "宋文燕教授完整学术简介、教育与工作履历、学术兼职、主讲课程、荣誉获奖与演讲合作信息。")

    if en:
        edu_rows = [
            ("2022 – Present", "Professor & PhD Supervisor, School of Economics and Management, Beihang University"),
            ("2016 – 2017", "Postdoctoral Researcher, Technical University of Munich (TUM), Germany"),
            ("2014 – 2022", "Lecturer, Associate Professor & Tenured Associate Professor, SEM, Beihang University"),
            ("2010 – 2014", "PhD in Industrial Engineering, Shanghai Jiao Tong University"),
            ("2005 – 2008", "MSc in Business Administration, Wuhan University of Technology"),
            ("2001 – 2005", "BEng in Materials Forming and Control Engineering, Wuhan University of Technology"),
        ]
        awards = [
            "2020–2025: Elsevier China Highly Cited Researcher (6 consecutive years)",
            "2020–2025: Stanford University / Elsevier World's Top 2% Scientists List (6 consecutive years)",
            "2024: First Prize for Outstanding Undergraduate Teaching Achievement, Beihang University",
            "2023: Emerald Literati Awards for Excellence",
            "2023: First Prize for Outstanding Research Achievements in Industry & Information Technology (MIIT)",
        ]
        service = [
            "Council Member, Stochastic Service & Operations Management Branch, Operations Research Society of China",
            "Expert Member, China Service-Oriented Manufacturing Alliance",
            "Committee Member, 3D Printing & Social Manufacturing Committee, Chinese Association of Automation",
            "Editorial Board Member, Complex Engineering Systems & International Journal of Systematic Innovation",
            "Scientific Committee Member, 10th CIRP Conference on Industrial Product-Service Systems; Reviewer for nearly 30 SCI/SSCI journals",
        ]
        courses = [
            ("Undergraduate", "Quality Management; Innovation Methods; Technology Innovation Management"),
            ("Graduate (MSc / PhD / MBA / MEM)", "Production & Operations Management; Quality Management & Reliability; Technology Innovation Management"),
            ("International Students", "Operations Research (taught in English)"),
        ]
        talks = [
            "Resilient Supply Chains & Hidden Bottleneck Early Warning for Complex Manufacturing",
            "From Technology Stacking to Configurational Fit: Paths for Smart Servitization",
            "Quality 4.0 & Propagation-Aware FMEA for High-Reliability Equipment and Power Batteries",
            "Human-AI Collaborative Scheduling & Decision Intelligence Agents in Job Shops",
        ]
    else:
        edu_rows = [
            ("2022 – 至今", "北京航空航天大学 经济管理学院 教授、博士生导师"),
            ("2016 – 2017", "德国慕尼黑工业大学（Technische Universität München）博士后"),
            ("2014 – 2022", "北京航空航天大学 经济管理学院 讲师、副教授、长聘副教授"),
            ("2010 – 2014", "上海交通大学 工业工程 工学博士"),
            ("2005 – 2008", "武汉理工大学 企业管理 管理学硕士"),
            ("2001 – 2005", "武汉理工大学 材料成型及控制工程 工学学士"),
        ]
        awards = [
            "2020–2025：连续 6 年入选爱思唯尔（Elsevier）“中国高被引学者”",
            "2020–2025：连续 6 年入选斯坦福大学“全球前 2% 顶尖科学家”榜单",
            "2024 年：北京航空航天大学 优秀本科教学成果一等奖",
            "2023 年：英国 Emerald 出版社 Emerald Literati Awards for Excellence（研究卓越奖）",
            "2023 年：工信部 工业和信息化优秀研究成果一等奖",
        ]
        service = [
            "中国运筹学会随机服务与运作管理分会 理事",
            "中国服务型制造联盟 专家",
            "中国自动化学会 3D 打印与社会制造专委会 委员",
            "Complex Engineering Systems、International Journal of Systematic Innovation 期刊编委；《中国机械工程》智能制造服务专刊编委",
            "第 10 届 CIRP Industrial Product-Service Systems 国际会议科学委员会委员；近 30 本国际 SCI/SSCI 期刊审稿人",
        ]
        courses = [
            ("本科生课程", "质量管理、创新方法、技术创新管理"),
            ("研究生与专业学位", "生产与运作管理、质量管理与可靠性、技术创新管理（MBA/MEM）"),
            ("全英文留学生课程", "Operations Research"),
        ]
        talks = [
            "关联风险态势下的重点产业链供应链韧性评估与断供预警",
            "数智化转型中的“越多未必越好”：制造企业产品-服务-数字技术协同配置规律",
            "质量 4.0 与风险智能：基于交互传播与运维文本挖掘的动态 FMEA 实践",
            "人机融合与多智能体（MAS-APS）在复杂车间调度与运维管理中的应用",
        ]

    bio_text = (
        "Dr. Wenyan Song is a Professor and PhD Supervisor in the Department of Behavior and Operation Management, School of Economics and Management, Beihang University. He received his PhD in Industrial Engineering from Shanghai Jiao Tong University in 2014 and conducted postdoctoral research at Technical University of Munich (TUM) from 2016 to 2017. His research focuses on digital transformation, industrial supply chain resilience and security, smart product-service systems (Smart PSS), human-AI collaborative decision-making, and quality & reliability engineering. He has published over 80 academic papers in journals including JAMS (FT50), JIT, IJOPM, EJOR, RESS, IEEE Trans. Reliability, and IJPR, with 6,600+ Google Scholar citations (H-index 45 as of Dec 2026), authored a Springer monograph (2026) and three Chinese books/textbooks, and holds five authorized national invention patents."
        if en else
        "宋文燕，男，北京航空航天大学经济管理学院行为与运作管理系教授、博士生导师，上海交通大学工业工程工学博士，德国慕尼黑工业大学（Technische Universität München）博士后。长期围绕数智化转型、产业链供应链韧性、智能产品服务系统（Smart PSS）、人机协同与智能决策、质量与可靠性开展研究。迄今发表学术论文 80 余篇（含 JAMS、JIT、IJOPM、EJOR、RESS、IEEE Trans. Reliability 等国际权威期刊），Google Scholar 引用 6,600 余次、H 指数 45（2026-12），在 Springer 出版英文专著 1 部并在机械工业出版社出版专著教材 3 部，获授权国家发明专利 5 项，主持/参与国家重点研发计划及国家自然科学基金面上项目（72471014 等）多项。"
    )

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Prof. Wenyan Song" if en else "宋文燕教授主页"}</span></div>
        <div class="pi-compact-card" style="border:none;padding:8px 0 0;">
          <div class="avatar-slot" style="height:165px;">
            {"Prof. W. Song<br/>High-Res Photo" if en else "宋文燕教授<br/>高清证件照位"}
          </div>
          <div>
            <h1 class="section-title" style="margin-bottom:6px;">{"Prof. Wenyan Song" if en else "宋文燕 教授 · 博士生导师"}</h1>
            <p style="margin:0 0 10px;font-weight:600;color:#1b5e7a;">{esc(SITE_META['affiliation'][lang])} · {esc(SITE_META['department'][lang])}</p>
            <p style="margin:0 0 14px;color:#334155;">{esc(bio_text)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <a class="btn btn-primary btn-sm" href="{esc(SITE_META['links']['scholar'])}" target="_blank" rel="noopener">Google Scholar &nearr;</a>
              <a class="btn btn-secondary btn-sm" href="{esc(SITE_META['links']['researchgate'])}" target="_blank" rel="noopener">ResearchGate &nearr;</a>
              <a class="btn btn-secondary btn-sm" href="{esc(SITE_META['links']['buaa_sem_zh'] if not en else SITE_META['links']['buaa_shi_en'])}" target="_blank" rel="noopener">{"BUAA Official Page" if en else "北航官方教师页"} &nearr;</a>
              <button class="btn btn-secondary btn-sm" type="button" data-copy-text="{esc(SITE_META['email'])}">{"Copy Email" if en else "复制邮箱"}: {esc(SITE_META['email'])}</button>
            </div>
            <div style="font-size:12.5px;color:#5b697c;">
              {"Note: PDF CV upload link can be added here once finalized; ORCID ID pending verification." if en else "提示：PDF 版中英文简历及 ORCID 编号可在核实定稿后直接挂接至此处。"}
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container grid-2">
        <div class="card-box">
          <h2 style="margin:0 0 14px;font-size:18.5px;color:#102a4e;">{"Education & Academic Appointments" if en else "教育与工作经历"}</h2>
          <div class="table-scroll">
            <table class="data-table">
              <tbody>
                {"".join(f"<tr><td style='width:125px;font-weight:700;color:#102a4e;white-space:nowrap;'>{esc(yr)}</td><td>{esc(desc_i)}</td></tr>" for yr, desc_i in edu_rows)}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card-box">
          <h2 style="margin:0 0 14px;font-size:18.5px;color:#102a4e;">{"Awards & Recognitions" if en else "主要荣誉与科研教学获奖"}</h2>
          <ul class="findings-list" style="font-size:14px;">
            {"".join(f"<li>{esc(a)}</li>" for a in awards)}
          </ul>
        </div>
      </div>
    </section>

    <section class="section section-subtle">
      <div class="container grid-2">
        <div class="card-box">
          <h2 style="margin:0 0 14px;font-size:18.5px;color:#102a4e;">{"Editorial & Academic Service" if en else "学术兼职与期刊审稿"}</h2>
          <ul class="findings-list" style="font-size:14px;">
            {"".join(f"<li>{esc(s)}</li>" for s in service)}
          </ul>
        </div>
        <div class="card-box">
          <h2 style="margin:0 0 14px;font-size:18.5px;color:#102a4e;">{"Teaching Portfolio & Invited Speaking Topics" if en else "主讲课程与可受邀演讲主题"}</h2>
          <div style="margin-bottom:16px;">
            {"".join(f"<p style='margin:0 0 6px;font-size:13.5px;'><strong>{esc(k)}: </strong>{esc(v)}</p>" for k, v in courses)}
          </div>
          <h3 style="margin:0 0 8px;font-size:15px;color:#1b5e7a;">{"Invited Keynotes & Executive Seminars" if en else "可受邀学术报告 / 企业讲座主题"}</h3>
          <ul class="findings-list" style="font-size:13.5px;">
            {"".join(f"<li>{esc(t)}</li>" for t in talks)}
          </ul>
        </div>
      </div>
    </section>"""

    write_page(rel, render_shell(rel, lang, "faculty", title, desc, body))


def build_research(lang):
    en = lang == "en"
    rel = "en/research.html" if en else "research.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    nodes_json = []
    for d in DIRECTIONS:
        for p in [x for x in PAPERS if x["direction"] == d["id"]]:
            ag = agent_by_slug(p["agent_slug"])
            nodes_json.append({
                "id": p["slug"],
                "directionId": d["id"],
                "directionLabel": d["en_title"] if en else d["zh_title"],
                "title": p["title"],
                "venue": p["venue_short"],
                "summary": p["question_en"] if en else p["question_zh"],
                "finding": (p["findings_en"][0] if en else p["findings_zh"][0]),
                "agentName": ag["en_name"] if en else ag["zh_name"],
                "agentUrl": f"{base}{ag['slug']}",
                "paperUrl": f"{base}papers/{p['slug']}.html",
                "bibtex": p["bibtex"],
            })

    # Build interactive desktop SVG (keyboard focusable) + mobile list fallback
    svg_nodes = []
    y_positions = [55, 130, 205]
    colors = {"resilience": "#102a4e", "smart-pss": "#1b5e7a", "quality-risk": "#9e4722"}
    for idx, d in enumerate(DIRECTIONS):
        cy = y_positions[idx]
        d_papers = [n for n in nodes_json if n["directionId"] == d["id"]][:3]
        col = colors[d["id"]]
        svg_nodes.append(
            f'<rect x="16" y="{cy-22}" width="186" height="44" rx="6" fill="{col}"/>'
            f'<text x="109" y="{cy+4}" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">{esc(d["num"] + " · " + (d["en_title"] if en else d["zh_title"])[:16])}</text>'
        )
        for j, nd in enumerate(d_papers):
            nx = 240 + j * 145
            short_lbl = nd["venue"].split("·")[0].strip()[:14]
            svg_nodes.append(
                f'<line x1="202" y1="{cy}" x2="{nx}" y2="{cy}" stroke="#cbd5e1" stroke-width="1.6"/>'
                f'<g class="graph-node" tabindex="0" role="button" aria-label="{esc(nd["title"])}" data-graph-node="{esc(nd["id"])}">'
                f'<rect x="{nx}" y="{cy-19}" width="128" height="38" rx="6" fill="#ffffff" stroke="#1b5e7a" stroke-width="1.4"/>'
                f'<text x="{nx+64}" y="{cy+4}" text-anchor="middle" fill="#102a4e" font-size="11" font-weight="600">{esc(short_lbl)}</text>'
                f'</g>'
            )

    mobile_btns = []
    for nd in nodes_json:
        mobile_btns.append(
            f'<button class="graph-mobile-btn" type="button" data-mobile-node="{esc(nd["id"])}">'
            f'<div style="font-size:11.5px;color:#1b5e7a;font-weight:700;">{esc(nd["directionLabel"])} · {esc(nd["venue"])}</div>'
            f'<div style="font-size:13.5px;font-weight:600;color:#102a4e;margin-top:2px;">{esc(nd["title"])}</div>'
            '</button>'
        )

    dir_detail_cards = []
    for d in DIRECTIONS:
        dir_detail_cards.append(
            f'<article class="card-box" id="{esc(d["id"])}">'
            f'<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">'
            f'<span class="direction-num">{esc(d["num"])}</span>'
            f'<h3 style="margin:0;color:#102a4e;font-size:19px;">{esc(d["en_title"] if en else d["zh_title"])}</h3>'
            f'</div>'
            f'<p style="margin:0 0 8px;font-weight:600;color:#1b5e7a;">{esc(d["en_question"] if en else d["zh_question"])}</p>'
            f'<p style="margin:0 0 12px;color:#334155;">{esc(d["en_desc"] if en else d["zh_desc"])}</p>'
            '<div style="display:flex;gap:10px;flex-wrap:wrap;">'
            f'<a class="btn btn-primary btn-sm" href="{esc(base)}papers/{esc(d["paper_slug"])}.html">{esc(d["en_paper_label"] if en else d["zh_paper_label"])}</a>'
            f'<a class="btn btn-secondary btn-sm" href="{esc(base)}{esc(d["agent_slug"])}">{esc(d["en_agent_label"] if en else d["zh_agent_label"])}</a>'
            '</div>'
            '</article>'
        )

    grant_cards = []
    for g in GRANTS:
        grant_cards.append(
            '<article class="pub-item">'
            '<div>'
            '<div class="pub-badges">'
            f'<span class="tier-badge">{esc(g["en_level"] if en else g["zh_level"])}</span>'
            f'<span class="tag-pill tag-pill-accent">{esc(g["period"])}</span>'
            f'<span class="tag-pill">{esc(g["en_role"] if "en_role" in g else g["role_en"]) if en else esc(g["role_zh"])}</span>'
            '</div>'
            f'<h3 class="pub-title">{esc(g["en_title"] if en else g["zh_title"])}</h3>'
            f'<p class="pub-venue">{"Grant No. / Reference: " if en else "项目批准号 / 公开标识："}{esc(g["code"])}</p>'
            '</div>'
            '</article>'
        )

    intl_cards = []
    for ic in INTL_COLLABS:
        intl_cards.append(
            '<article class="card-box">'
            f'<h3 style="margin:0 0 8px;font-size:16.5px;color:#102a4e;">{esc(ic["region_en"] if en else ic["region_zh"])}</h3>'
            f'<p style="margin:0;font-size:13.5px;color:#334155;">{esc(ic["detail_en"] if en else ic["detail_zh"])}</p>'
            '</article>'
        )

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Research & Grants" if en else "研究方向与项目"}</span></div>
        <h1 class="section-title">{"Research Architecture, Map & Funded Grants" if en else "三大研究方向、交互图谱与在研项目"}</h1>
        <p class="section-desc">{"Select any node (keyboard Enter/Space supported on desktop; accessible list view on mobile) to inspect paper findings and linked decision agents." if en else "点击任意研究节点（桌面端支持键盘 Enter/Space 导航，手机端自动切换为可触控列表视图）即可查看对应代表论文与智能体工具。"}</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="panorama-layout">
          <div class="graph-canvas-card">
            <h2 style="margin:0 0 12px;font-size:17px;color:#102a4e;">{"Interactive Topic & Output Map" if en else "研究方向—论文—智能体关联视图"}</h2>
            <div id="desktopGraphWrap">
              <svg viewBox="0 0 680 250" width="100%" role="group" aria-label="Research Knowledge Graph">
                {"".join(svg_nodes)}
              </svg>
            </div>
            <div class="graph-mobile-list">{"".join(mobile_btns)}</div>
          </div>
          <aside class="tree-detail-panel" id="graphDetailPanel"></aside>
        </div>
      </div>
    </section>

    <section class="section section-subtle">
      <div class="container" style="display:flex;flex-direction:column;gap:18px;">
        <div class="section-header" style="margin-bottom:6px;">
          <div>
            <div class="section-eyebrow">PILLARS &amp; CROSSCUTTING THEME</div>
            <h2 class="section-title">{"Three Core Directions & Human-AI Decision Thread" if en else "三大方向详述与“人机融合”贯穿主线"}</h2>
          </div>
        </div>
        {"".join(dir_detail_cards)}
      </div>
    </section>

    <section class="section" id="grants">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">FUNDED GRANTS</div>
            <h2 class="section-title">{"National Research Projects (Publicly Listed)" if en else "公开发布的国家级科研项目"}</h2>
            <p class="section-desc">{"Note: Only verified, non-classified public grant entries are displayed here." if en else "注：严格遵守科研合规与保密要求，仅展示经公开渠道可查的非涉密项目。"}</p>
          </div>
        </div>
        <div class="pub-list">{"".join(grant_cards)}</div>
      </div>
    </section>

    <section class="section section-subtle" id="international">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">INTERNATIONAL COLLABORATION</div>
            <h2 class="section-title">{"Global Research Network & Visiting Opportunities" if en else "国际合作网络与访问/联合培养入口"}</h2>
            <p class="section-desc">{"Active collaborations with researchers in Germany, Sweden, and North America; we welcome visiting scholars, joint-training PhDs, and special-issue proposals." if en else "欢迎海内外学者开展访问研究、博士生联合培养、国际专刊组织与联合基金申报。"}</p>
          </div>
          <a class="section-more" href="{esc(base)}join.html">{"Visiting & Joint PhD &rarr;" if en else "访学与联合培养 &rarr;"}</a>
        </div>
        <div class="grid-3">{"".join(intl_cards)}</div>
      </div>
    </section>

    <script id="researchNodesJson" type="application/json">{json.dumps(nodes_json, ensure_ascii=False)}</script>"""

    title = ("Research Directions & Funded Grants | " + SITE_META["lab_name"]["en"]) if en else ("研究方向与项目 | " + SITE_META["lab_name"]["zh"])
    desc = ("Supply chain resilience, digital transformation & Smart PSS, Quality 4.0 FMEA, and NSFC grants." if en else "产业链供应链韧性与安全、数智化转型与智能产品服务系统、质量 4.0 与风险智能及国自然项目清单。")
    write_page(rel, render_shell(rel, lang, "research", title, desc, body))


def build_agents(lang):
    en = lang == "en"
    rel = "en/agents.html" if en else "agents.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    cards = []
    for a in AGENTS:
        cards.append(
            '<article class="agent-card">'
            f'<div class="agent-visual">{render_svg_diagram(a["variant"], lang)}</div>'
            '<div class="agent-body">'
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">'
            f'<h2 style="margin:0;font-size:20px;color:#102a4e;">{esc(a["en_name"] if en else a["zh_name"])}</h2>'
            f'<span class="status-badge {esc(a["status_class"])}">{esc(a["maturity_en"] if en else a["maturity_zh"])}</span>'
            '</div>'
            f'<p style="margin:0;font-size:14px;font-weight:700;color:#9e4722;">{esc(a["en_pain"] if en else a["zh_pain"])}</p>'
            f'<p style="margin:0;font-size:14px;color:#334155;">{esc(a["en_summary"] if en else a["zh_summary"])}</p>'
            '<div class="agent-foot">'
            f'<a class="btn btn-primary btn-sm" href="{esc(base)}{esc(a["slug"])}">{"Open Agent Detail Page &rarr;" if en else "查看输入输出与试用 &rarr;"}</a>'
            '</div>'
            '</div>'
            '</article>'
        )

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Decision Agents" if en else "智能体产品"}</span></div>
        <h1 class="section-title">{"Three Decision Intelligence Agents" if en else "面向企业真实痛点的三大决策智能体"}</h1>
        <p class="section-desc">{"Organized by core manufacturing questions—disruption early warning, dynamic FMEA risk control, and human-AI multi-agent scheduling." if en else "按企业“关键供应商断供预警、FMEA 不流于形式、多品种小批量排产”三类典型问题设计。当前如实标注研究原型阶段，支持预约概念验证试用。"}</p>
      </div>
    </div>
    <section class="section"><div class="container"><div class="grid-3">{"".join(cards)}</div></div></section>"""

    title = ("Industrial AI Decision Agents | " + SITE_META["lab_name"]["en"]) if en else ("三大智能体产品 | " + SITE_META["lab_name"]["zh"])
    desc = ("ChainMind for supply chain risk, Jianwei FMEA Agent, and Qunce MAS-APS multi-agent scheduling." if en else "链脑·ChainMind、见微·FMEA Agent 与群策·MAS-APS 三大智能体原型架构与适用场景。")
    write_page(rel, render_shell(rel, lang, "agents", title, desc, body))

    # Build dedicated individual page for each Agent
    for a in AGENTS:
        a_rel = ("en/" if en else "") + a["slug"]
        a_prefix = make_prefix(a_rel)
        a_base = a_prefix + ("en/" if en else "")
        inputs = a["inputs_en"] if en else a["inputs_zh"]
        outputs = a["outputs_en"] if en else a["outputs_zh"]
        scenarios = a["scenarios_en"] if en else a["scenarios_zh"]

        paper_links = []
        for pslug in a["papers"]:
            p = paper_card_by_slug(pslug)
            paper_links.append(f'<li><a href="{esc(a_base)}papers/{esc(p["slug"])}.html" style="color:#1b5e7a;font-weight:600;">{esc(p["venue_short"])}: {esc(p["title"])} &rarr;</a></li>')

        pat_links = [f'<span class="tag-pill tag-pill-accent">{esc(pt)}</span>' for pt in a["patents"]]

        a_body = f"""
        <div class="page-banner">
          <div class="container">
            <div class="breadcrumb"><a href="{esc(a_base)}index.html">{"Home" if en else "首页"}</a> / <a href="{esc(a_base)}agents.html">{"Agents" if en else "智能体产品"}</a> / <span>{esc(a["en_name"] if en else a["zh_name"])}</span></div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
              <div>
                <h1 class="section-title">{esc(a["en_name"] if en else a["zh_name"])}</h1>
                <p style="margin:6px 0 0;font-weight:700;color:#9e4722;font-size:15.5px;">{esc(a["en_pain"] if en else a["zh_pain"])}</p>
              </div>
              <span class="status-badge {esc(a["status_class"])}">{esc(a["maturity_en"] if en else a["maturity_zh"])}</span>
            </div>
            <p class="section-desc">{esc(a["en_tagline"] if en else a["zh_tagline"])}</p>
          </div>
        </div>

        <section class="section">
          <div class="container grid-2" style="align-items:start;">
            <div class="card-box">
              <h2 style="margin:0 0 12px;font-size:18px;color:#102a4e;">{"System Architecture & 60-90s Demo Slot" if en else "核心架构与 60–90 秒演示预留区"}</h2>
              {render_svg_diagram(a["variant"], lang)}
              <div style="margin-top:14px;padding:12px 14px;border:1px dashed #cbd5e1;border-radius:6px;background:#f7f9fc;font-size:13px;color:#5b697c;">
                {"Demo Note: Real UI screen captures and a 60–90s walkthrough video will be embedded here once released by the engineering team." if en else "真实性说明：当前为架构示意与方法说明，团队整理完成实际界面截图与 60–90 秒操作演示视频后将嵌入此处。"}
              </div>
            </div>
            <div class="card-box">
              <h2 style="margin:0 0 12px;font-size:18px;color:#102a4e;">{"Applicable Scenarios" if en else "典型适用场景"}</h2>
              <ul class="findings-list" style="margin-bottom:18px;font-size:14px;">
                {"".join(f"<li>{esc(s)}</li>" for s in scenarios)}
              </ul>
              <h3 style="margin:0 0 8px;font-size:15px;color:#102a4e;">{"Underlying Papers & Patents" if en else "支撑论文与授权国家发明专利"}</h3>
              <ul class="findings-list" style="font-size:13.5px;margin-bottom:12px;">
                {"".join(paper_links)}
              </ul>
              <div class="tag-row">{"".join(pat_links)}</div>
            </div>
          </div>
        </section>

        <section class="section section-subtle">
          <div class="container grid-2">
            <div class="card-box">
              <h2 style="margin:0 0 12px;font-size:18px;color:#102a4e;">{"Required Inputs" if en else "系统输入清单"}</h2>
              <ul class="findings-list" style="font-size:14px;">
                {"".join(f"<li>{esc(i)}</li>" for i in inputs)}
              </ul>
            </div>
            <div class="card-box">
              <h2 style="margin:0 0 12px;font-size:18px;color:#102a4e;">{"Decision Outputs" if en else "系统输出结果"}</h2>
              <ul class="findings-list" style="font-size:14px;">
                {"".join(f"<li>{esc(o)}</li>" for o in outputs)}
              </ul>
            </div>
          </div>
        </section>

        <section class="section" id="pilot">
          <div class="container" style="max-width:780px;">
            <form class="card-box" data-inquiry-form="agent" data-email-to="{esc(SITE_META['email'])}">
              <h2 style="margin:0 0 8px;font-size:19px;color:#102a4e;">{"Request a Pilot Demonstration" if en else "预约原型演示 / 概念验证试用"}</h2>
              <p style="margin:0 0 16px;font-size:13.5px;color:#5b697c;">{"Submit via email client or copy inquiry text. Expected response within 2 business days." if en else "填写后可一键唤起邮件客户端或复制联系正文，我们将在 2 个工作日内与您联系安排演示。"}</p>
              <input type="hidden" name="topic" value="{esc((a['en_name'] if en else a['zh_name']) + ' Pilot Request')}"/>
              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label">{"Your Name" if en else "您的姓名"}</label>
                  <input class="form-input" name="name" type="text" required placeholder="{"Name" if en else "姓名"}"/>
                </div>
                <div class="form-group">
                  <label class="form-label">{"Company / Role" if en else "单位与职务"}</label>
                  <input class="form-input" name="org" type="text" required placeholder="{"Organization" if en else "单位 / 部门"}"/>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">{"Business Pain Point & Data Readiness" if en else "业务场景与现有数据情况简述"}</label>
                <textarea class="form-input" name="note" rows="3" placeholder="{"Briefly describe your scenario..." if en else "简述待解决痛点及可用表格/系统基础..."}"></textarea>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" type="submit">{"Open Email Client" if en else "发送申请邮件"}</button>
                <button class="btn btn-secondary btn-sm" type="button" data-copy-inquiry="1">{"Copy Message Text" if en else "复制申请正文"}</button>
              </div>
            </form>
          </div>
        </section>"""

        a_title = f"{a['en_name'] if en else a['zh_name']} | {SITE_META['lab_name'][lang]}"
        a_desc = a["en_summary"] if en else a["zh_summary"]
        write_page(a_rel, render_shell(a_rel, lang, "agents", a_title, a_desc, a_body))


def build_publications_and_papers(lang):
    en = lang == "en"
    rel = "en/publications.html" if en else "publications.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    pub_cards = []
    for p in PAPERS:
        tier = p["tier_en"] if en else p["tier_zh"]
        q = p["question_en"] if en else p["question_zh"]
        search_txt = f"{p['title']} {p['authors_display']} {p['journal']} {p['year']} {tier}"
        pub_cards.append(
            f'<article class="pub-item" data-pub-item="1" data-dir="{esc(p["direction"])}" data-type="{esc(p["pub_type"])}" data-year="{esc(p["year"])}" data-search="{esc(search_txt)}" data-bibtex="{esc(p["bibtex"])}">'
            '<div>'
            '<div class="pub-badges">'
            f'<span class="tier-badge">{esc(tier)}</span>'
            f'<span class="tag-pill tag-pill-accent">{esc(p["year"])}</span>'
            '</div>'
            f'<h3 class="pub-title"><a href="{esc(base)}papers/{esc(p["slug"])}.html">{esc(p["title"])}</a></h3>'
            f'<p class="pub-authors">{esc(p["authors_display"])}</p>'
            f'<p class="pub-venue" style="margin-bottom:6px;">{esc(p["venue_short"])}</p>'
            f'<p style="margin:0;font-size:13px;color:#5b697c;">{esc(q)}</p>'
            '</div>'
            '<div class="pub-actions">'
            f'<a class="btn btn-primary btn-sm" href="{esc(base)}papers/{esc(p["slug"])}.html">{"Paper Page &rarr;" if en else "单页解读 &rarr;"}</a>'
            f'<button class="btn btn-secondary btn-sm" type="button" data-bib-text="{esc(p["bibtex"])}">BibTeX</button>'
            '</div>'
            '</article>'
        )

    patent_cards = []
    for pt in PATENTS:
        pt_title = pt["en_title"] if en else pt["zh_title"]
        pt_inv = pt["inventors_en"] if en else pt["inventors_zh"]
        patent_cards.append(
            f'<article class="pub-item" data-pub-item="1" data-dir="{esc(pt["direction"])}" data-type="patent" data-year="{esc(pt["date"][:4])}" data-search="{esc(pt_title + " " + pt["code"] + " " + pt_inv)}">'
            '<div>'
            '<div class="pub-badges">'
            f'<span class="tier-badge">{"Invention Patent" if en else "授权国家发明专利"}</span>'
            f'<span class="tag-pill tag-pill-accent">{esc(pt["code"])}</span>'
            f'<span class="tag-pill">{esc(pt["date"])}</span>'
            '</div>'
            f'<h3 class="pub-title">{esc(pt_title)}</h3>'
            f'<p class="pub-authors">{esc(pt_inv)}</p>'
            '</div>'
            '</article>'
        )

    years = sorted({p["year"] for p in PAPERS} | {pt["date"][:4] for pt in PATENTS}, reverse=True)
    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Publications" if en else "学术成果"}</span></div>
        <h1 class="section-title">{"Selected Publications, Springer Monograph & Patents" if en else "代表论文、学术专著与授权专利"}</h1>
        <p class="section-desc">{"Click any flagship paper to view its Google-Scholar-indexed webpage (question, key findings, managerial takeaway, and BibTeX). Full 80+ list available on Google Scholar & ResearchGate." if en else "精选 8 篇核心期刊代表作与 2026 年 Springer 专著提供独立深度解读网页，完整展示 5 项官网公告国家发明专利；完整 80 余篇论文列表可前往 Google Scholar 与 ResearchGate 查阅。"}</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <input class="filter-control" id="pubSearchInput" type="text" placeholder="{"Search title, author, journal, patent ID..." if en else "搜索标题、作者、期刊或专利号..."}" />
          <select class="filter-control" id="pubDirFilter">
            <option value="all">{"All Directions" if en else "全部研究方向"}</option>
            {"".join(f'<option value="{esc(d["id"])}">{esc(d["en_title"] if en else d["zh_title"])}</option>' for d in DIRECTIONS)}
          </select>
          <select class="filter-control" id="pubTypeFilter">
            <option value="all">{"All Types" if en else "全部成果类型"}</option>
            <option value="journal">{"Journal Papers" if en else "期刊论文"}</option>
            <option value="book">{"Springer Monograph" if en else "英文学术专著"}</option>
            <option value="patent">{"Invention Patents" if en else "授权发明专利"}</option>
          </select>
          <select class="filter-control" id="pubYearFilter">
            <option value="all">{"All Years" if en else "全部年份"}</option>
            {"".join(f'<option value="{esc(y)}">{esc(y)}</option>' for y in years)}
          </select>
          <button class="btn btn-secondary btn-sm" id="pubResetFilterBtn" type="button">{"Reset" if en else "重置"}</button>
          <button class="btn btn-primary btn-sm" id="pubExportBibBtn" type="button">{"Export BibTeX" if en else "导出筛选 BibTeX"}</button>
        </div>
        <div id="pubCountInfo" style="margin-bottom:14px;font-size:13px;color:#5b697c;"></div>
        <div class="pub-list">
          {"".join(pub_cards)}
          {"".join(patent_cards)}
        </div>
        <div class="thread-banner" style="margin-top:24px;">
          <div>
            <strong style="color:#102a4e;">{"Chinese Textbooks & Full Archive Note" if en else "教材专著核实与完整文献检索入口"}</strong>
            <span style="color:#334155;margin-left:8px;">{"Also authored 3 books/textbooks with China Machinery Industry Press (titles pending verification). Visit Google Scholar or ResearchGate for the full 80+ list." if en else "另于机械工业出版社出版专著/教材 3 部（具体书名与 2026 Springer 新书计入“4部”口径待课题组核补），完整 80 余篇文献请见右侧档案。"}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary btn-sm" href="{esc(SITE_META['links']['scholar'])}" target="_blank" rel="noopener">Google Scholar &nearr;</a>
            <a class="btn btn-secondary btn-sm" href="{esc(SITE_META['links']['researchgate'])}" target="_blank" rel="noopener">ResearchGate &nearr;</a>
          </div>
        </div>
      </div>
    </section>"""

    p_title = ("Publications & Patents | " + SITE_META["lab_name"]["en"]) if en else ("学术成果与专利 | " + SITE_META["lab_name"]["zh"])
    p_desc = ("FT50, ABS 4, ABS 3, IEEE journal publications, 2026 Springer monograph, and 5 authorized patents." if en else "FT50 / ABS 4 / IEEE 等代表论文、Springer 2026 英文专著及 5 项授权国家发明专利。")
    write_page(rel, render_shell(rel, lang, "publications", p_title, p_desc, body))

    # Dedicated Paper Webpages (with Google Scholar citation_* tags!)
    for p in PAPERS:
        sp_rel = ("en/" if en else "") + "papers/" + p["slug"] + ".html"
        sp_prefix = make_prefix(sp_rel)
        sp_base = sp_prefix + ("en/" if en else "")
        tier = p["tier_en"] if en else p["tier_zh"]
        q = p["question_en"] if en else p["question_zh"]
        findings = p["findings_en"] if en else p["findings_zh"]
        imp = p["implications_en"] if en else p["implications_zh"]
        ag_name = p["agent_en"] if en else p["agent_zh"]
        ag_variant = agent_by_slug(p["agent_slug"])["variant"]

        scholar_tags = [
            f'<meta name="citation_title" content="{esc(p["title"])}" />',
            f'<meta name="citation_publication_date" content="{esc(p["year"])}" />',
        ]
        for au in p["authors"]:
            scholar_tags.append(f'<meta name="citation_author" content="{esc(au.replace("*", ""))}" />')
        if p["pub_type"] == "book":
            scholar_tags.append(f'<meta name="citation_book_title" content="{esc(p["title"])}" />')
            scholar_tags.append('<meta name="citation_isbn" content="978-981-95-5266-5" />')
        else:
            scholar_tags.append(f'<meta name="citation_journal_title" content="{esc(p["journal"])}" />')
        if p["doi"]:
            scholar_tags.append(f'<meta name="citation_doi" content="{esc(p["doi"])}" />')

        doi_block = (
            f'<a class="btn btn-secondary btn-sm" href="https://doi.org/{esc(p["doi"])}" target="_blank" rel="noopener">DOI: {esc(p["doi"])} &nearr;</a>'
            if p["doi"] else
            f'<span class="tag-pill">{"DOI link verified via official profile when available" if en else "官方页面暂无直链，可复制题名在学术库检索"}</span>'
        )

        sp_body = f"""
        <section class="section" style="padding-top:36px;">
          <div class="container">
            <div class="breadcrumb"><a href="{esc(sp_base)}index.html">{"Home" if en else "首页"}</a> / <a href="{esc(sp_base)}publications.html">{"Publications" if en else "学术成果"}</a> / <span>{esc(p["year"])}</span></div>
            <div class="paper-hero-box">
              <div class="pub-badges">
                <span class="tier-badge">{esc(tier)}</span>
                <span class="tag-pill tag-pill-accent">{esc(p["venue_short"])}</span>
              </div>
              <h1 style="margin:8px 0 10px;font-size:clamp(21px,2.4vw,30px);color:#102a4e;line-height:1.3;">{esc(p["title"])}</h1>
              <p style="margin:0 0 14px;font-size:15px;font-weight:600;color:#334155;">{esc(p["authors_display"])}</p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                <button class="btn btn-primary btn-sm" type="button" data-bib-text="{esc(p["bibtex"])}">{"Copy BibTeX Citation" if en else "查看 / 复制 BibTeX"}</button>
                {doi_block}
                <a class="btn btn-secondary btn-sm" href="mailto:{esc(SITE_META['email'])}?subject={esc('Author Manuscript Request: ' + p['title'][:60])}">{"Request Author Preprint" if en else "联系作者申请学术交流稿"}</a>
              </div>
            </div>

            <div class="grid-2" style="align-items:start;">
              <div style="display:flex;flex-direction:column;gap:20px;">
                <div class="card-box">
                  <h2 style="margin:0 0 10px;font-size:17.5px;color:#102a4e;">{"Research Question" if en else "一句话研究问题"}</h2>
                  <p style="margin:0;font-size:14.5px;color:#334155;">{esc(q)}</p>
                </div>
                <div class="card-box">
                  <h2 style="margin:0 0 12px;font-size:17.5px;color:#102a4e;">{"Three Key Findings" if en else "三点核心发现"}</h2>
                  <ol class="findings-list" style="font-size:14px;">
                    {"".join(f"<li>{esc(f_item)}</li>" for f_item in findings)}
                  </ol>
                </div>
                <div class="card-box">
                  <h2 style="margin:0 0 10px;font-size:17.5px;color:#102a4e;">{"Managerial Implications" if en else "企业管理与实践启示"}</h2>
                  <p style="margin:0;font-size:14.5px;color:#334155;">{esc(imp)}</p>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:20px;">
                <div class="card-box">
                  <h2 style="margin:0 0 12px;font-size:17.5px;color:#102a4e;">{"Framework & Supporting Agent" if en else "关联方法图解与智能体工具"}</h2>
                  {render_svg_diagram(ag_variant, lang)}
                  <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <strong style="color:#102a4e;font-size:14px;">{esc(ag_name)}</strong>
                    <a class="btn btn-primary btn-sm" href="{esc(sp_base)}{esc(p["agent_slug"])}">{"Explore Agent &rarr;" if en else "查看对应智能体 &rarr;"}</a>
                  </div>
                </div>
                <div class="card-box">
                  <h2 style="margin:0 0 10px;font-size:16px;color:#102a4e;">BibTeX</h2>
                  <pre class="code-block">{esc(p["bibtex"])}</pre>
                </div>
              </div>
            </div>
          </div>
        </section>"""

        sp_title = f"{p['title'][:75]} | {SITE_META['lab_name'][lang]}"
        write_page(sp_rel, render_shell(sp_rel, lang, "publications", sp_title, q, sp_body, extra_head="\n  ".join(scholar_tags)))


def build_collaboration(lang):
    en = lang == "en"
    rel = "en/collaboration.html" if en else "collaboration.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    ladder = [
        ("Step 01 · Half-Day", "Half-Day Diagnostic Workshop", "Align key bottlenecks, review available data, and scope measurable objectives.") if en else ("第 1 步 · 半天", "半天现场诊断研讨", "明确企业核心业务痛点、盘点可用数据口径与试点验收边界。"),
        ("Step 02 · 4–8 Weeks", "Proof-of-Concept Sprint", "Validate modeling/agent prototype on desensitized sample datasets with deliverable report.") if en else ("第 2 步 · 4–8 周", "概念验证（PoC）原型测试", "基于脱敏历史样本跑通决策模型或智能体原型，形成评估简报。"),
        ("Step 03 · 6–12 Months", "Joint R&D Project", "Develop customized enterprise solver workflows, co-author patents/papers, train internal staff.") if en else ("第 3 步 · 6–12 个月", "校企联合研发课题", "落地企业定制化算法引擎、联合申请发明专利并赋能团队。"),
        ("Step 04 · Long-Term", "Joint Research Lab", "Multi-year strategic pipeline for resilience monitoring, smart PSS, and talent co-cultivation.") if en else ("第 4 步 · 长期共建", "校企联合实验室 / 持续顾问", "建立长期数据观察、年度课题迭代与复合型工程管理人才培养机制。"),
    ]

    case_cards = []
    for c in COLLAB_CASES:
        case_cards.append(
            '<article class="card-box">'
            f'<h3 style="margin:0 0 8px;font-size:17px;color:#102a4e;">{esc(c["en_title"] if en else c["zh_title"])}</h3>'
            f'<p style="margin:0 0 6px;font-size:13.5px;color:#5b697c;"><strong>{"Context: " if en else "背景："}</strong>{esc(c["en_bg"] if en else c["zh_bg"])}</p>'
            f'<p style="margin:0 0 6px;font-size:13.5px;color:#334155;"><strong>{"Approach: " if en else "方法："}</strong>{esc(c["en_method"] if en else c["zh_method"])}</p>'
            f'<p style="margin:0;font-size:13.5px;color:#1b5e7a;font-weight:600;">{esc(c["en_deliverable"] if en else c["zh_deliverable"])}</p>'
            '</article>'
        )

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Industry Collaboration" if en else "企业合作"}</span></div>
        <h1 class="section-title">{"Industry Collaboration, Consulting & Executive Education" if en else "企业合作、专项咨询与高管课程"}</h1>
        <p class="section-desc">{"Structured engagement across Joint R&D, Technical Consulting, and Executive Education. Note: Corporate partner logos are displayed only with prior written authorization." if en else "明确区分联合研发、技术咨询与高管培训三类合作模式，针对实际业务问题提供阶段化交付（注：企业标识仅在取得书面授权后展示）。"}</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">ENGAGEMENT LADDER</div>
            <h2 class="section-title">{"Four-Stage Collaboration Pathway" if en else "四阶合作推进路径"}</h2>
          </div>
        </div>
        <div class="ladder-grid">
          {"".join(f'<div class="ladder-step"><div class="ladder-step-num">{esc(st[0])}</div><h3 style="margin:0 0 6px;font-size:16px;color:#102a4e;">{esc(st[1])}</h3><p style="margin:0;font-size:13.5px;color:#5b697c;">{esc(st[2])}</p></div>' for st in ladder)}
        </div>
      </div>
    </section>

    <section class="section section-subtle">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-eyebrow">THREE COLLABORATION MODES</div>
            <h2 class="section-title">{"Joint R&D, Advisory & Executive Workshops" if en else "三大服务类别与交付样例"}</h2>
          </div>
        </div>
        <div class="grid-3">{"".join(case_cards)}</div>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container grid-2" style="align-items:start;">
        <form class="card-box" data-inquiry-form="collab" data-email-to="{esc(SITE_META['email'])}">
          <h2 style="margin:0 0 8px;font-size:19px;color:#102a4e;">{"Initiate Collaboration Inquiry" if en else "发起企业合作与高管课程咨询"}</h2>
          <p style="margin:0 0 14px;font-size:13.5px;color:#5b697c;">{"Response SLA: Within 2 business days." if en else "收到咨询后，课题组将在 2 个工作日内通过邮件回复联系。"}</p>
          <div class="form-group">
            <label class="form-label">{"Your Name" if en else "姓名"}</label>
            <input class="form-input" name="name" type="text" required placeholder="{"Name" if en else "姓名"}" />
          </div>
          <div class="form-group">
            <label class="form-label">{"Organization & Position" if en else "所在企业与部门职务"}</label>
            <input class="form-input" name="org" type="text" required placeholder="{"Company / Department" if en else "企业名称与职务"}" />
          </div>
          <div class="form-group">
            <label class="form-label">{"Collaboration Type" if en else "合作类别"}</label>
            <select class="form-input" name="topic">
              <option value="{"Joint R&D Project" if en else "联合研发课题"}">{"Joint R&D Project" if en else "联合研发课题"}</option>
              <option value="{"Resilience / FMEA / Scheduling Consulting" if en else "企业专项诊断与咨询"}">{"Resilience / FMEA / Scheduling Consulting" if en else "企业专项诊断与咨询"}</option>
              <option value="{"Executive Education & Lectures" if en else "高管培训与专题讲座"}">{"Executive Education & Lectures" if en else "高管培训与专题讲座"}</option>
              <option value="{"Agent Prototype Pilot" if en else "智能体原型概念验证"}">{"Agent Prototype Pilot" if en else "智能体原型概念验证"}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">{"Needs Description" if en else "合作需求简述"}</label>
            <textarea class="form-input" name="note" rows="4" placeholder="{"Briefly describe your problem, timeline, or training goals..." if en else "可简述具体业务痛点、期望周期或课程主题..."}"></textarea>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" type="submit">{"Open Email Client" if en else "唤起邮件客户端发送"}</button>
            <button class="btn btn-secondary btn-sm" type="button" data-copy-inquiry="1">{"Copy Inquiry Text" if en else "复制咨询正文"}</button>
          </div>
        </form>

        <div class="card-box">
          <h2 style="margin:0 0 12px;font-size:19px;color:#102a4e;">{"Direct Contact Channels" if en else "直接联络方式与联系通道"}</h2>
          <p style="margin:0 0 10px;font-size:14px;"><strong>Email: </strong><a href="mailto:{esc(SITE_META['email'])}" style="color:#1b5e7a;font-weight:600;">{esc(SITE_META['email'])}</a> / {esc(SITE_META['email_alt'])}</p>
          <p style="margin:0 0 14px;font-size:14px;"><strong>{"Address: " if en else "办公地址："}</strong>{esc(SITE_META['address'][lang])}</p>
          <div class="qr-slot">
            {"WeCom / Official Account QR Code Slot<br/>(Pending verified official QR upload by lab)" if en else "课题组公众号 / 企业微信联系二维码预留位<br/>（待团队提供正式二维码图像后展示）"}
          </div>
        </div>
      </div>
    </section>"""

    title = ("Industry Collaboration & Executive Education | " + SITE_META["lab_name"]["en"]) if en else ("企业合作与高管课程 | " + SITE_META["lab_name"]["zh"])
    desc = ("4-stage collaboration ladder, joint R&D, consulting, and executive education with Prof. Wenyan Song's lab." if en else "四阶合作路径、联合研发、质量与供应链诊断咨询及面向企业的高管课程服务。")
    write_page(rel, render_shell(rel, lang, "collab", title, desc, body))


def build_join(lang):
    en = lang == "en"
    rel = "en/join.html" if en else "join.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    tracks = [
        ("Postdoctoral Fellows", "PhD in Operations Management, Industrial Engineering, CS/AI, or Systems Engineering; strong track record in OR modeling, network dynamics, or multi-agent algorithms.") if en else ("博士后研究人员", "欢迎管理科学与工程、工业工程、计算机/人工智能、系统工程方向博士加盟，共同开展高水平理论研究与国家级项目及企业转化。"),
        ("PhD Candidates", "Strong mathematical modeling, optimization/ML coding, and English academic writing skills; aligned with supply chain resilience, smart PSS, or Quality 4.0.") if en else ("博士研究生", "欢迎具备扎实的运筹优化、数据挖掘、大模型/多智能体开发或实证计量基础的同学报考/直博，注重理论顶刊突破与系统原型转化并重。"),
        ("Master's Candidates (Academic / MEM)", "Solid analytical background, Python/optimization solver fluency, and commitment to collaborative team projects.") if en else ("硕士研究生（含学硕及工程管理专硕）", "招收管理科学、工业工程、计算机、自动化及应用数学等背景同学；提供扎实的科研训练、顶会/期刊署名机会与产业实践课题。"),
        ("Visiting Scholars & UG Research Assistants", "Open to international visiting scholars, joint-training PhDs, and motivated Beihang undergraduates joining research modules.") if en else ("访问学者与本科科研助理", "常年欢迎海内外访问学者、联合培养博士生交流合作；欢迎北航高年级本科生参与大创、冯如杯及算法/智能体工程研发。"),
    ]

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Join Us" if en else "招贤纳新"}</span></div>
        <h1 class="section-title">{"Join Our Research Team (Postdoc, PhD, Master & Visiting)" if en else "加入我们（博士后、博硕士生、访学与科研助理）"}</h1>
        <p class="section-desc">{"Separating academic recruitment from enterprise consulting so prospective students and postdocs find clear tracks and preparation guidelines." if en else "独立于企业合作的专门招生页面，完整覆盖博士后、博士生、硕士生、本科科研助理与国内外访问学者申请说明。"}</p>
      </div>
    </div>

    <section class="section">
      <div class="container grid-2">
        {"".join(f'<div class="card-box"><h2 style="margin:0 0 8px;font-size:18px;color:#102a4e;">{esc(t[0])}</h2><p style="margin:0;font-size:14px;color:#334155;">{esc(t[1])}</p></div>' for t in tracks)}
      </div>
    </section>

    <section class="section section-subtle">
      <div class="container" style="max-width:780px;">
        <form class="card-box" data-inquiry-form="join" data-email-to="{esc(SITE_META['email'])}">
          <h2 style="margin:0 0 8px;font-size:19px;color:#102a4e;">{"Generate Application Email" if en else "生成申请联系邮件"}</h2>
          <p style="margin:0 0 14px;font-size:13.5px;color:#5b697c;">{"Please attach your CV, transcripts, and representative papers or code links when sending." if en else "发送邮件时请随信附上个人简历（CV）、成绩单及代表性论文或代码仓库链接。"}</p>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">{"Full Name" if en else "姓名"}</label>
              <input class="form-input" name="name" type="text" required placeholder="{"Your name" if en else "您的姓名"}" />
            </div>
            <div class="form-group">
              <label class="form-label">{"Current University / Role" if en else "当前学校、专业与年级"}</label>
              <input class="form-input" name="org" type="text" required placeholder="{"University & Major" if en else "例：XX大学 · 工业工程大三"}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">{"Position / Track" if en else "申请类别"}</label>
            <select class="form-input" name="topic">
              <option value="{"Postdoctoral Fellowship" if en else "博士后申请"}">{"Postdoctoral Fellowship" if en else "博士后申请"}</option>
              <option value="{"PhD Admission" if en else "博士研究生"}">{"PhD Admission" if en else "博士研究生（含直博/申请考核）"}</option>
              <option value="{"Master Admission" if en else "硕士研究生"}">{"Master Admission" if en else "硕士研究生（推免/统考）"}</option>
              <option value="{"Visiting Scholar / Joint PhD" if en else "访问学者 / 联合培养"}">{"Visiting Scholar / Joint PhD" if en else "访问学者 / 国际联合培养"}</option>
              <option value="{"Undergraduate RA" if en else "本科生科研助理"}">{"Undergraduate RA" if en else "本科生科研助理"}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">{"Research Interests & Background" if en else "研究兴趣与技能背景"}</label>
            <textarea class="form-input" name="note" rows="4" placeholder="{"Summarize your modeling, coding, or research background..." if en else "简述科研经历、编程/建模特长及感兴趣方向..."}"></textarea>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" type="submit">{"Open Email Client" if en else "唤起邮件客户端"}</button>
            <button class="btn btn-secondary btn-sm" type="button" data-copy-inquiry="1">{"Copy Application Text" if en else "复制申请正文"}</button>
          </div>
        </form>
      </div>
    </section>"""

    title = ("Join Us | " + SITE_META["lab_name"]["en"]) if en else ("招贤纳新与访问交流 | " + SITE_META["lab_name"]["zh"])
    desc = ("Openings for Postdocs, PhD & Master students, visiting scholars, and research assistants." if en else "招收博士后、博士研究生、硕士研究生、访问学者及本科科研助理。")
    write_page(rel, render_shell(rel, lang, "join", title, desc, body))


def build_observatory(lang):
    en = lang == "en"
    rel = "en/observatory.html" if en else "observatory.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"Resilience Observatory" if en else "重点产业链韧性观察"}</span></div>
        <span class="status-badge status-pilot" style="margin-bottom:10px;">{"Pilot Public Product · Inaugural Issue Design" if en else "季刊公共产品先导专栏 · 首期方案筹备中"}</span>
        <h1 class="section-title">{"Key Supply Chain Resilience Observatory (Quarterly)" if en else "《重点产业链韧性观察》双语季刊先导栏"}</h1>
        <p class="section-desc">{"Designed as a repeatable public data brief (1 composite pressure index + 3 analytical dimensions + 1 methodology page) starting with the Civil Aviation manufacturing supply chain." if en else "参照国际领先供应链情报机构公开发布标准打造：每季度围绕一条重点产业链，基于公开数据输出“1 个综合压力指数 + 3 张分析维图表 + 1 页方法解读”，首期优先聚焦民用航空制造产业链。"}</p>
      </div>
    </div>

    <section class="section">
      <div class="container grid-3">
        <div class="card-box">
          <div class="direction-num" style="display:inline-block;margin-bottom:8px;">01 · INDEX</div>
          <h2 style="margin:0 0 8px;font-size:18px;color:#102a4e;">{"1 Composite Resilience Index" if en else "1 个综合韧性压力指数框架"}</h2>
          <p style="margin:0;font-size:13.5px;color:#334155;">{"Combines public customs/trade exposure, supplier concentration signals, and lead-time volatility into a transparent quarterly baseline (actual inaugural readings pending data calibration)." if en else "融合公开贸易依存度、关键环节集中度与交期波动信号构建可复现季度基准（首期实测数值正在基于公开数据源校验校准，不预先虚构）。"}</p>
        </div>
        <div class="card-box">
          <div class="direction-num" style="display:inline-block;margin-bottom:8px;">02 · 3 CHARTS</div>
          <h2 style="margin:0 0 8px;font-size:18px;color:#102a4e;">{"3 Analytical Visual Panels" if en else "3 维结构分析图谱框架"}</h2>
          <p style="margin:0;font-size:13.5px;color:#334155;">{"(1) Tier-N structural bottleneck heatmap; (2) Historical disruption propagation profile based on EJOR 2025 influence dynamics; (3) Regional substitution capacity comparison." if en else "（1）多层级核心配套结构脆弱度热图；（2）基于 EJOR 2025 影响动力学方法的断供传导模拟曲线；（3）跨区域替代缓冲能力分布对比。"}</p>
        </div>
        <div class="card-box">
          <div class="direction-num" style="display:inline-block;margin-bottom:8px;">03 · 1 BRIEF</div>
          <h2 style="margin:0 0 8px;font-size:18px;color:#102a4e;">{"1-Page Bilingual Policy & Ops Brief" if en else "1 页中英双语管理与政策解读"}</h2>
          <p style="margin:0;font-size:13.5px;color:#334155;">{"Provides actionable takeaways for aviation OEM procurement leaders, policy researchers, and academic peers with clear data limitations disclosed." if en else "面向整机厂供应链高管、行业研究者与政策研究团队输出可读结论与数据局限说明，支持学术引用。"}</p>
        </div>
      </div>
    </section>

    <section class="section section-subtle">
      <div class="container">
        <div class="card-box" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0 0 6px;color:#102a4e;">{"Pilot Sector: Civil Aviation Supply Chain (Phase 1)" if en else "首期试点链条：民用航空制造产业链（试做期）"}</h3>
            <p style="margin:0;font-size:13.5px;color:#5b697c;">{"Interested in contributing public benchmarks or co-authoring quarterly industry observations?" if en else "欢迎产业界同仁与海内外学者联系共建公开数据口径与首期联名解读。"}</p>
          </div>
          <a class="btn btn-primary btn-sm" href="{esc(base)}collaboration.html#contact">{"Contact Editorial Team &rarr;" if en else "联系专栏工作组 &rarr;"}</a>
        </div>
      </div>
    </section>"""

    title = ("Quarterly Supply Chain Resilience Observatory | " + SITE_META["lab_name"]["en"]) if en else ("重点产业链韧性观察（季刊） | " + SITE_META["lab_name"]["zh"])
    desc = ("Quarterly public brief tracking civil aviation supply chain pressure index and structural bottlenecks." if en else "基于公开数据聚焦民用航空等重点产业链韧性压力指数与结构瓶颈解读。")
    write_page(rel, render_shell(rel, lang, "observatory", title, desc, body))


def build_news(lang):
    en = lang == "en"
    rel = "en/news.html" if en else "news.html"
    prefix = make_prefix(rel)
    base = prefix + ("en/" if en else "")

    items_html = []
    for n in NEWS_ITEMS:
        items_html.append(
            '<article class="pub-item">'
            '<div>'
            '<div class="pub-badges">'
            f'<span class="tier-badge">{esc(n["date"])}</span>'
            f'<span class="tag-pill tag-pill-accent">{esc(n["en_cat"] if en else n["zh_cat"])}</span>'
            '</div>'
            f'<h2 class="pub-title">{esc(n["en_title"] if en else n["zh_title"])}</h2>'
            f'<p style="margin:6px 0 0;font-size:13.5px;color:#334155;">{esc(n["en_summary"] if en else n["zh_summary"])}</p>'
            '</div>'
            '<div class="pub-actions">'
            f'<a class="btn btn-secondary btn-sm" href="{esc(base + n["link"])}">{"Read More &rarr;" if en else "查看详情 &rarr;"}</a>'
            '</div>'
            '</article>'
        )

    body = f"""
    <div class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="{esc(base)}index.html">{"Home" if en else "首页"}</a> / <span>{"News" if en else "新闻动态"}</span></div>
        <h1 class="section-title">{"Lab News & Academic Milestones" if en else "课题组公开动态与重要节点"}</h1>
        <p class="section-desc">{"Verified journal publications, Springer monograph release, and academic recognitions." if en else "基于公开学术档案整理的论文发表、专著出版及荣誉获奖动态。"}</p>
      </div>
    </div>
    <section class="section"><div class="container"><div class="pub-list">{"".join(items_html)}</div></div></section>"""

    title = ("News & Milestones | " + SITE_META["lab_name"]["en"]) if en else ("新闻动态 | " + SITE_META["lab_name"]["zh"])
    desc = ("Verified academic publications, Springer monograph, and lab updates." if en else "宋文燕教授实验室论文发表、专著出版及学术荣誉公开动态。")
    write_page(rel, render_shell(rel, lang, "news", title, desc, body))


def main():
    for lang in ("zh", "en"):
        build_home(lang)
        build_songwenyan(lang)
        build_research(lang)
        build_agents(lang)
        build_publications_and_papers(lang)
        build_collaboration(lang)
        build_join(lang)
        build_observatory(lang)
        build_news(lang)

    # Rewrite README cleanly removing all CVEO benchmark references
    readme = """# 产业链韧性与智能服务实验室官网工程（Static Bilingual Build）

- **所属单位**：北京航空航天大学经济管理学院（行为与运作管理系）
- **英文名称**：Resilient Supply Chain & Smart Service Lab (Beihang University SEM)
- **技术架构**：纯静态预渲染双语 HTML + CSS + JS（无需运行构建服务即可直接部署 GitHub Pages 或北航校内虚拟主机）
  - 中文根目录：`index.html`、`songwenyan.html`、`research.html`、`agents.html`、`agent-*.html`、`publications.html`、`papers/*.html`、`collaboration.html`、`join.html`、`observatory.html`、`news.html`
  - 独立英文站目录：`en/` 下完整镜像页面，实现语言彻底隔离、规范 `hreflang` 与 Google Scholar `citation_*` 标签支持

## 内容维护与重新生成

所有公开事实、论文条目、发明专利与双语文本均集中维护于 `data/lab_data.py`。修改数据后执行：

```bash
python scripts/build_site.py
```

即可在数秒内重新生成全部中英文静态页面。
"""
    write_page("README.md", readme)
    print(f"Generated {len(GENERATED_FILES)} files cleanly.")


if __name__ == "__main__":
    main()
