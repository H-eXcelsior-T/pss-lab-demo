/**
 * PSS、可持续运营 课题组共享交互脚本 (v3.0)
 * 升级：4 款原创 Logo 实时切换、多向辐射网状知识图谱、明快学术配色、轻量 BibTeX 弹窗
 */
(function () {
  const DATA = window.LAB_DATA;
  const LANG_KEY = "lab_site_lang";
  const LOGO_KEY = "lab_site_logo";

  /* 采用方案 4：极简字母几何徽章（PS 负空间）作为课题组正式 Logo */
  function getLabLogoSVG(size = 36) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="8" fill="#1B3B6F"/>
        <path d="M11 29V11H19C22.3 11 24.5 13 24.5 16C24.5 19 22.3 21 19 21H11" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M29 14.5C29 12.5 26.8 11.5 24.5 11.5C21.8 11.5 20.5 13 20.5 15C20.5 17.5 29 17.5 29 22.5C29 25.5 26.8 28.5 22.5 28.5C19.8 28.5 18 27.5 17 26" stroke="#7DD3FC" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="29" cy="28" r="2.2" fill="#F59E0B"/>
      </svg>`;
  }

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" ? "en" : "zh";
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    renderShell();
    document.dispatchEvent(new CustomEvent("lab:langchange", { detail: { lang } }));
  }

  window.LabApp = {
    getLang,
    setLang,
    showToast,
    openModal,
    closeModal,
    copyText,
    openBibtexModal,
    renderSystemMockupSVG,
    renderKnowledgeGraphSVG
  };

  function openBibtexModal(bibtexText) {
    const lang = getLang();
    openModal(
      lang === "zh" ? "BibTeX 学术引用格式" : "BibTeX Citation",
      `<pre class="code-block">${bibtexText}</pre>
       <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px;">
         <button class="btn btn-primary btn-sm" id="modalCopyBibBtn" type="button">${lang === "zh" ? "一键复制 BibTeX" : "Copy BibTeX"}</button>
       </div>`
    );
    document.getElementById("modalCopyBibBtn")?.addEventListener("click", () => copyText(bibtexText));
  }

  function getCurrentPageFile() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function renderShell() {
    const lang = getLang();
    const b = DATA.brand[lang];
    const currentFile = getCurrentPageFile();

    const headerMount = document.getElementById("site-header-mount");
    if (headerMount) {
      const navHtml = DATA.nav
        .map((item) => {
          const active = currentFile === item.href ? "active" : "";
          return `<a class="nav-link ${active}" href="${item.href}">${item[lang]}</a>`;
        })
        .join("");

      const joinStyle = currentFile === "join.html" ? "style='background:#1b3b6f'" : "";
      headerMount.innerHTML = `
        <div class="site-header-wrap" id="siteHeaderWrap">
          <header class="site-header" id="siteHeader">
            <a class="brand-link" href="index.html">
              ${getLabLogoSVG(36)}
              <div class="brand-text">
                <span class="brand-title">${b.shortName}</span>
                <span class="brand-sub">${b.subName}</span>
              </div>
            </a>
            <nav class="main-nav" aria-label="Main Navigation">${navHtml}</nav>
            <div class="nav-actions">
              <a class="nav-cta" href="join.html" ${joinStyle}>${lang === "zh" ? "加入我们" : "Join Us"}</a>
              <button class="lang-btn" id="langToggleBtn" type="button" title="Switch Language">
                ${lang === "zh" ? "EN" : "中文"}
              </button>
              <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Menu">☰</button>
            </div>
          </header>
          <div class="mobile-drawer" id="mobileDrawer">
            ${navHtml}
            <a class="nav-link ${currentFile === "join.html" ? "active" : ""}" href="join.html">${lang === "zh" ? "加入我们" : "Join Us"}</a>
          </div>
        </div>
      `;

      document.getElementById("langToggleBtn")?.addEventListener("click", () => {
        setLang(getLang() === "zh" ? "en" : "zh");
      });
      document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
        document.getElementById("mobileDrawer")?.classList.toggle("open");
      });
    }

    const footerMount = document.getElementById("site-footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                  ${getLabLogoSVG(38)}
                  <div>
                    <div style="color:#fff;font-weight:700;font-size:15.5px;">${b.fullName}</div>
                    <div style="font-size:12px;color:#94a3b8;">${b.subName}</div>
                  </div>
                </div>
                <p style="margin:0;color:#cbd5e1;line-height:1.65;">
                  ${lang === "zh"
                    ? "聚焦管理科学与工程、服务型制造、智能产品服务系统与可持续运营决策。本设计版框架不含任何学校/学院标识。"
                    : "Management Science & Engineering, Smart PSS & Sustainable Operations."}
                </p>
              </div>
              <div>
                <h4 class="footer-heading">${lang === "zh" ? "快捷导航" : "Navigation"}</h4>
                <ul class="footer-links">
                  ${DATA.nav.map((n) => `<li><a href="${n.href}">${n[lang]}</a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h4 class="footer-heading">${lang === "zh" ? "学术档案与年报" : "Links & Reports"}</h4>
                <ul class="footer-links">
                  <li><a href="systems.html#datasets">${lang === "zh" ? "开源数据集与基准算例" : "Datasets & Benchmarks"}</a></li>
                  <li><a href="research.html#projects">${lang === "zh" ? "科研项目与基金资助" : "Funded Projects"}</a></li>
                  <li><a href="javascript:void(0)" onclick="LabApp.showToast('${lang === "zh" ? "年度报告 PDF 预留下载位" : "Annual Report PDF slot"}')">${lang === "zh" ? "课题组年度报告 PDF [预留位]" : "Annual Report PDF [Slot]"}</a></li>
                  <li><span style="color:#94a3b8;">Google Scholar / ORCID [预留位]</span></li>
                </ul>
              </div>
              <div>
                <h4 class="footer-heading">${lang === "zh" ? "联系与开源" : "Contact"}</h4>
                <ul class="footer-links">
                  <li>${lang === "zh" ? "邮箱：" : "Email: "}<a href="javascript:void(0)" onclick="LabApp.copyText('${b.email}')">${b.email}</a></li>
                  <li>${lang === "zh" ? "地址：" : "Office: "}${b.address}</li>
                  <li>${lang === "zh" ? "GitHub 组织：" : "GitHub: "}<span style="color:#94a3b8;">[github.com/org-placeholder]</span></li>
                  <li>${lang === "zh" ? "公众号二维码：" : "WeChat QR: "}<span style="color:#94a3b8;">[可选预留位]</span></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>${b.copyright}</span>
              <span>${lang === "zh" ? "纯静态 HTML + CSS + JS 架构 · 支持托管至 GitHub Pages" : "Static HTML + CSS + JS · Ready for GitHub Pages"}</span>
            </div>
          </div>
        </footer>
        <button class="back-to-top" id="backToTopBtn" type="button" title="${lang === "zh" ? "返回顶部" : "Back to Top"}">↑</button>
        <div class="modal-backdrop" id="globalModalBackdrop" role="dialog" aria-modal="true">
          <div class="modal-dialog">
            <div class="modal-header">
              <strong id="globalModalTitle" style="color:#1b3b6f;font-size:16px;"></strong>
              <button class="modal-close" id="globalModalClose" type="button" aria-label="Close">✕</button>
            </div>
            <div id="globalModalBody"></div>
          </div>
        </div>
        <div class="toast" id="globalToast"></div>
      `;

      document.getElementById("backToTopBtn")?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      document.getElementById("globalModalClose")?.addEventListener("click", closeModal);
      document.getElementById("globalModalBackdrop")?.addEventListener("click", (e) => {
        if (e.target.id === "globalModalBackdrop") closeModal();
      });
    }
  }

  window.addEventListener("scroll", () => {
    const headerWrap = document.getElementById("siteHeaderWrap");
    const topBtn = document.getElementById("backToTopBtn");
    if (headerWrap) headerWrap.classList.toggle("scrolled", window.scrollY > 24);
    if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 360);
  });

  function showToast(msg) {
    const el = document.getElementById("globalToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(getLang() === "zh" ? "已复制到剪贴板" : "Copied to clipboard");
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(getLang() === "zh" ? "已复制到剪贴板" : "Copied to clipboard");
    }
  }

  function openModal(title, htmlContent) {
    const backdrop = document.getElementById("globalModalBackdrop");
    const t = document.getElementById("globalModalTitle");
    const b = document.getElementById("globalModalBody");
    if (!backdrop || !t || !b) return;
    t.textContent = title;
    b.innerHTML = htmlContent;
    backdrop.classList.add("open");
  }

  function closeModal() {
    document.getElementById("globalModalBackdrop")?.classList.remove("open");
  }

  /* ==========================================================================
     真正的网状辐射型科研知识图谱 SVG（中心枢纽向四周扩散，含跨方向协同边）
     ========================================================================== */
  function renderKnowledgeGraphSVG(selectedNodeId, lang) {
    const themes = DATA.themes;

    // 中心枢纽
    const core = { x: 420, y: 255, r: 44, label: lang === "zh" ? "PSS·可持续\n课题组" : "PSS & Ops\nCore" };

    // 三大研究方向（向左上、右上、正下三向放射）
    const pillars = [
      { id: themes[0].id, x: 225, y: 155, r: 34, label: lang === "zh" ? "01 智能PSS" : "01 Smart PSS" },
      { id: themes[1].id, x: 615, y: 155, r: 34, label: lang === "zh" ? "02 知识推荐" : "02 Knowledge" },
      { id: themes[2].id, x: 420, y: 392, r: 34, label: lang === "zh" ? "03 可持续运营" : "03 Sust. Ops" }
    ];

    // 6 个子课题卫星节点（环绕外圈分布）
    const topics = [
      { id: themes[0].treeNodes[0].id, pIdx: 0, x: 105, y: 82,  label: lang === "zh" ? themes[0].treeNodes[0].shortZh : themes[0].treeNodes[0].shortEn },
      { id: themes[0].treeNodes[1].id, pIdx: 0, x: 96,  y: 230, label: lang === "zh" ? themes[0].treeNodes[1].shortZh : themes[0].treeNodes[1].shortEn },
      { id: themes[1].treeNodes[0].id, pIdx: 1, x: 735, y: 82,  label: lang === "zh" ? themes[1].treeNodes[0].shortZh : themes[1].treeNodes[0].shortEn },
      { id: themes[1].treeNodes[1].id, pIdx: 1, x: 744, y: 230, label: lang === "zh" ? themes[1].treeNodes[1].shortZh : themes[1].treeNodes[1].shortEn },
      { id: themes[2].treeNodes[0].id, pIdx: 2, x: 245, y: 455, label: lang === "zh" ? themes[2].treeNodes[0].shortZh : themes[2].treeNodes[0].shortEn },
      { id: themes[2].treeNodes[1].id, pIdx: 2, x: 595, y: 455, label: lang === "zh" ? themes[2].treeNodes[1].shortZh : themes[2].treeNodes[1].shortEn }
    ];

    // 3 个关联软件/应用外环节点
    const systems = [
      { id: "sys-2", pIdx: 0, x: 270, y: 54,  label: lang === "zh" ? "系统B：PSS配置" : "Sys B: Config" },
      { id: "sys-1", pIdx: 1, x: 570, y: 54,  label: lang === "zh" ? "系统A：资源推荐" : "Sys A: RecSys" },
      { id: "sys-3", pIdx: 2, x: 420, y: 492, label: lang === "zh" ? "系统C：风险评估" : "Sys C: FMEA" }
    ];

    // 跨方向知识协同虚线边（体现真正网状图谱关联）
    const crossLinks = [
      [topics[0], topics[4]], // 多源需求挖掘 <-> 动态 FMEA 评估
      [topics[1], topics[3]], // 自适应配置优化 <-> 知识图谱演进
      [topics[2], topics[0]], // 科技资源推荐 <-> 多源需求挖掘
      [topics[3], topics[5]]  // 知识图谱演进 <-> 可持续供应链
    ];

    const activeTopic = topics.find((t) => t.id === selectedNodeId) || topics[0];

    let svg = `
      <svg viewBox="0 0 840 530" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:radial-gradient(circle at 50% 48%, #ffffff 0%, #f5f7fb 100%);border-radius:8px;border:1px solid #e2e8f0;">
        <defs>
          <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#cbd5e1" opacity="0.6"/>
          </pattern>
        </defs>
        <rect width="840" height="530" fill="url(#dotGrid)"/>
        <!-- 同心辅助参考环 -->
        <circle cx="${core.x}" cy="${core.y}" r="138" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 4"/>
        <circle cx="${core.x}" cy="${core.y}" r="265" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4 4"/>
    `;

    // 1. Cross-links (dashed subtle semantic connections)
    crossLinks.forEach(([a, b]) => {
      const mx = (a.x + b.x) / 2 + (a.y === b.y ? 0 : 18);
      const my = (a.y + b.y) / 2 - 18;
      const isRelated = a.id === activeTopic.id || b.id === activeTopic.id;
      svg += `<path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" fill="none" stroke="${isRelated ? "#c2592b" : "#cbd5e1"}" stroke-width="${isRelated ? 1.8 : 1}" stroke-dasharray="4 4" opacity="${isRelated ? 0.9 : 0.65}"/>`;
    });

    // 2. Core -> Pillars edges
    pillars.forEach((p, idx) => {
      const active = idx === activeTopic.pIdx;
      svg += `<line x1="${core.x}" y1="${core.y}" x2="${p.x}" y2="${p.y}" stroke="${active ? "#1b3b6f" : "#cbd5e1"}" stroke-width="${active ? 2.6 : 1.5}"/>`;
    });

    // 3. Pillars -> Topics & Systems edges
    topics.forEach((t) => {
      const p = pillars[t.pIdx];
      const active = t.id === activeTopic.id;
      svg += `<line x1="${p.x}" y1="${p.y}" x2="${t.x}" y2="${t.y}" stroke="${active ? "#c2592b" : "#cbd5e1"}" stroke-width="${active ? 2.5 : 1.4}"/>`;
    });

    systems.forEach((s) => {
      const p = pillars[s.pIdx];
      const active = s.pIdx === activeTopic.pIdx;
      svg += `<line x1="${p.x}" y1="${p.y}" x2="${s.x}" y2="${s.y}" stroke="${active ? "#1d6fa5" : "#dce4ef"}" stroke-width="${active ? 2 : 1.2}" stroke-dasharray="3 3"/>`;
    });

    // 4. Draw Core Node
    const coreLines = core.label.split("\n");
    svg += `
      <g>
        <circle cx="${core.x}" cy="${core.y}" r="${core.r + 6}" fill="rgba(27, 59, 111, 0.1)"/>
        <circle cx="${core.x}" cy="${core.y}" r="${core.r}" fill="#1b3b6f"/>
        <text x="${core.x}" y="${core.y - 3}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${coreLines[0]}</text>
        <text x="${core.x}" y="${core.y + 13}" text-anchor="middle" fill="#bae6fd" font-size="10.5">${coreLines[1]}</text>
      </g>`;

    // 5. Draw Pillar Nodes
    pillars.forEach((p, idx) => {
      const active = idx === activeTopic.pIdx;
      svg += `
        <g class="graph-node" data-graph-node="${themes[idx].treeNodes[0].id}">
          <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${active ? "#1d6fa5" : "#ffffff"}" stroke="${active ? "#1d6fa5" : "#1b3b6f"}" stroke-width="2"/>
          <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="${active ? "#ffffff" : "#1b3b6f"}" font-size="11.5" font-weight="700">${p.label}</text>
        </g>`;
    });

    // 6. Draw System Nodes (Pill badges)
    systems.forEach((s) => {
      const active = s.pIdx === activeTopic.pIdx;
      svg += `
        <g class="graph-node" onclick="window.location.href='system-detail.html?id=${s.id}'">
          <rect x="${s.x - 62}" y="${s.y - 16}" width="124" height="32" rx="16" fill="${active ? "#eaf0f8" : "#ffffff"}" stroke="${active ? "#1d6fa5" : "#cbd5e1"}" stroke-width="${active ? 1.8 : 1.2}"/>
          <text x="${s.x}" y="${s.y + 4}" text-anchor="middle" fill="#1b3b6f" font-size="11" font-weight="${active ? 700 : 500}">${s.label}</text>
        </g>`;
    });

    // 7. Draw Topic Satellite Nodes
    topics.forEach((t) => {
      const isSel = t.id === activeTopic.id;
      svg += `
        <g class="graph-node" data-graph-node="${t.id}">
          ${isSel ? `<rect x="${t.x - 69}" y="${t.y - 22}" width="138" height="44" rx="8" fill="rgba(194, 89, 43, 0.14)"/>` : ""}
          <rect x="${t.x - 64}" y="${t.y - 17}" width="128" height="34" rx="6" fill="${isSel ? "#c2592b" : "#ffffff"}" stroke="${isSel ? "#c2592b" : "#94a3b8"}" stroke-width="1.6"/>
          <text x="${t.x}" y="${t.y + 4}" text-anchor="middle" fill="${isSel ? "#ffffff" : "#0f172a"}" font-size="11.5" font-weight="${isSel ? 700 : 600}">${t.label}</text>
        </g>`;
    });

    svg += `</svg>`;
    return svg;
  }

  /* 高保真软件界面矢量线框图占位（提亮版配色） */
  function renderSystemMockupSVG(variant, lang) {
    const labelMap = {
      graph: lang === "zh" ? "界面示意图占位：知识图谱与科技资源推荐工作台" : "UI Mockup: Knowledge Graph & Recommender",
      dashboard: lang === "zh" ? "界面示意图占位：PSS 模块化配置与帕累托决策看板" : "UI Mockup: PSS Configuration Dashboard",
      matrix: lang === "zh" ? "界面示意图占位：文本挖掘与动态 FMEA 风险矩阵" : "UI Mockup: Lifecycle Quality & FMEA Matrix",
      pipeline: lang === "zh" ? "界面示意图占位：科研系统扩展槽位（可替换真实截图）" : "UI Mockup: Extensible Platform Slot"
    };
    const title = labelMap[variant] || labelMap.dashboard;

    if (variant === "graph") {
      return `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:6px;background:#ffffff;border:1px solid #cbd5e1;">
          <rect width="480" height="28" fill="#1b3b6f"/>
          <circle cx="16" cy="14" r="3.5" fill="#93c5fd"/><circle cx="28" cy="14" r="3.5" fill="#93c5fd"/><circle cx="40" cy="14" r="3.5" fill="#93c5fd"/>
          <text x="58" y="18" fill="#f8fafc" font-size="10" font-family="sans-serif">${title}</text>
          <rect x="12" y="40" width="110" height="176" rx="4" fill="#f5f7fb"/>
          <rect x="20" y="52" width="94" height="18" rx="3" fill="#cbd5e1"/>
          <rect x="20" y="78" width="78" height="10" rx="2" fill="#e2e8f0"/>
          <rect x="20" y="96" width="88" height="10" rx="2" fill="#e2e8f0"/>
          <rect x="20" y="114" width="70" height="10" rx="2" fill="#1d6fa5" opacity="0.3"/>
          <rect x="134" y="40" width="332" height="176" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
          <line x1="220" y1="125" x2="300" y2="85" stroke="#94a3b8" stroke-width="1.8"/>
          <line x1="300" y1="85" x2="395" y2="115" stroke="#1d6fa5" stroke-width="2"/>
          <line x1="220" y1="125" x2="310" y2="170" stroke="#94a3b8" stroke-width="1.8"/>
          <line x1="310" y1="170" x2="395" y2="115" stroke="#94a3b8" stroke-width="1.8"/>
          <circle cx="220" cy="125" r="22" fill="#1b3b6f"/><text x="220" y="129" text-anchor="middle" fill="#fff" font-size="9">画像</text>
          <circle cx="300" cy="85" r="18" fill="#1d6fa5"/><text x="300" y="89" text-anchor="middle" fill="#fff" font-size="9">资源</text>
          <circle cx="310" cy="170" r="16" fill="#64748b"/><text x="310" y="174" text-anchor="middle" fill="#fff" font-size="9">情境</text>
          <circle cx="395" cy="115" r="20" fill="#c2592b"/><text x="395" y="119" text-anchor="middle" fill="#fff" font-size="9">推荐</text>
        </svg>`;
    }

    if (variant === "matrix") {
      return `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:6px;background:#ffffff;border:1px solid #cbd5e1;">
          <rect width="480" height="28" fill="#1b3b6f"/>
          <circle cx="16" cy="14" r="3.5" fill="#93c5fd"/><circle cx="28" cy="14" r="3.5" fill="#93c5fd"/><circle cx="40" cy="14" r="3.5" fill="#93c5fd"/>
          <text x="58" y="18" fill="#f8fafc" font-size="10" font-family="sans-serif">${title}</text>
          <rect x="14" y="42" width="215" height="172" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
          <rect x="28" y="56" width="56" height="44" rx="3" fill="#e2e8f0"/><rect x="92" y="56" width="56" height="44" rx="3" fill="#cbd5e1"/><rect x="156" y="56" width="56" height="44" rx="3" fill="#fca5a5" opacity="0.7"/>
          <rect x="28" y="106" width="56" height="44" rx="3" fill="#e2e8f0"/><rect x="92" y="106" width="56" height="44" rx="3" fill="#fde68a" opacity="0.8"/><rect x="156" y="106" width="56" height="44" rx="3" fill="#fca5a5" opacity="0.85"/>
          <rect x="28" y="156" width="56" height="44" rx="3" fill="#bbf7d0" opacity="0.85"/><rect x="92" y="156" width="56" height="44" rx="3" fill="#e2e8f0"/><rect x="156" y="156" width="56" height="44" rx="3" fill="#fde68a" opacity="0.7"/>
          <rect x="242" y="42" width="224" height="172" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
          <rect x="256" y="58" width="196" height="22" rx="3" fill="#e2e8f0"/>
          <rect x="256" y="92" width="160" height="13" rx="2" fill="#1d6fa5" opacity="0.8"/>
          <rect x="256" y="116" width="128" height="13" rx="2" fill="#1b3b6f" opacity="0.8"/>
          <rect x="256" y="140" width="180" height="13" rx="2" fill="#c2592b" opacity="0.8"/>
          <rect x="256" y="164" width="110" height="13" rx="2" fill="#64748b" opacity="0.5"/>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:6px;background:#ffffff;border:1px solid #cbd5e1;">
        <rect width="480" height="28" fill="#1b3b6f"/>
        <circle cx="16" cy="14" r="3.5" fill="#93c5fd"/><circle cx="28" cy="14" r="3.5" fill="#93c5fd"/><circle cx="40" cy="14" r="3.5" fill="#93c5fd"/>
        <text x="58" y="18" fill="#f8fafc" font-size="10" font-family="sans-serif">${title}</text>
        <rect x="14" y="40" width="104" height="44" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
        <rect x="128" y="40" width="104" height="44" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/>
        <rect x="242" y="40" width="104" height="44" rx="4" fill="#fff7ed" stroke="#fed7aa"/>
        <rect x="356" y="40" width="110" height="44" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
        <rect x="14" y="96" width="286" height="120" rx="4" fill="#ffffff" stroke="#e2e8f0"/>
        <polyline points="28,195 80,165 135,175 190,130 245,142 285,112" fill="none" stroke="#1d6fa5" stroke-width="2.6"/>
        <circle cx="80" cy="165" r="3.5" fill="#1b3b6f"/><circle cx="190" cy="130" r="3.5" fill="#1b3b6f"/><circle cx="285" cy="112" r="3.5" fill="#c2592b"/>
        <rect x="312" y="96" width="154" height="120" rx="4" fill="#f5f7fb"/>
        <rect x="326" y="114" width="126" height="16" rx="3" fill="#cbd5e1"/>
        <rect x="326" y="142" width="100" height="11" rx="3" fill="#cbd5e1"/>
        <rect x="326" y="164" width="115" height="11" rx="3" fill="#cbd5e1"/>
        <rect x="326" y="186" width="84" height="18" rx="4" fill="#1b3b6f"/>
      </svg>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = getLang() === "en" ? "en" : "zh-CN";
    renderShell();
  });
})();
