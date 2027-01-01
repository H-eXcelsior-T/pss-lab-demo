/* ==========================================================================
   Resilient Supply Chain & Smart Service Lab · Shared Runtime (v6.0)
   - Instant ZH / EN language toggle (single URL + optional ?lang=en support)
   - Unified header, responsive mobile drawer, and clean official footer
   - Modal, BibTeX viewer, clipboard copy, architectural schematics, email forms
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "rs_lab_lang_v6";

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase();
    if (q === "en" || q === "zh") {
      try { localStorage.setItem(STORAGE_KEY, q); } catch (e) {}
      return q;
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) {}
    return "zh";
  }

  var currentLang = detectInitialLang();

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}
    document.documentElement.setAttribute("lang", currentLang === "en" ? "en" : "zh-CN");
    renderShell();
    document.dispatchEvent(new CustomEvent("lab:langchange", { detail: { lang: currentLang } }));
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function brandSVG() {
    return (
      '<svg class="brand-mark" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="1.5" y="1.5" width="37" height="37" rx="6" fill="#003d79"/>' +
        '<rect x="6" y="6" width="28" height="28" rx="3" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>' +
        '<text x="20" y="19.5" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" letter-spacing="0.8" font-family="system-ui,-apple-system,sans-serif">RO</text>' +
        '<line x1="10" y1="22.5" x2="30" y2="22.5" stroke="#60a5fa" stroke-width="1.2"/>' +
        '<text x="20" y="32" text-anchor="middle" fill="#dbeafe" font-size="9.5" font-weight="700" letter-spacing="1.4" font-family="system-ui,-apple-system,sans-serif">DI</text>' +
      '</svg>'
    );
  }

  function getActiveNavId() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    if (path === "" || path === "index.html") return "home";
    if (path === "research.html") return "research";
    if (path === "agents.html" || path === "agent.html") return "agents";
    if (path === "publications.html" || path === "paper.html") return "publications";
    if (path === "songwenyan.html") return "faculty";
    if (path === "collaboration.html") return "collab";
    return "";
  }

  function renderShell() {
    var D = window.LAB_DATA;
    if (!D) return;
    var lang = getLang();
    var en = lang === "en";
    var m = D.meta[lang];
    var activeId = getActiveNavId();

    var headerMount = document.getElementById("site-header-mount");
    if (headerMount) {
      var navLinks = D.nav.map(function (item) {
        var cls = item.id === activeId ? "nav-link active" : "nav-link";
        return '<a class="' + cls + '" href="' + esc(item.href) + '">' + esc(en ? item.en : item.zh) + '</a>';
      }).join("");

      headerMount.innerHTML =
        '<header class="site-header">' +
          '<div class="container header-inner">' +
            '<a class="brand-wrap" href="index.html">' +
              brandSVG() +
              '<div class="brand-text">' +
                '<span class="brand-name">' + esc(m.shortName) + '</span>' +
                '<span class="brand-sub">' + esc(m.affiliation) + '</span>' +
              '</div>' +
            '</a>' +
            '<nav class="main-nav" aria-label="Main navigation">' + navLinks + '</nav>' +
            '<div class="header-actions">' +
              '<button class="lang-btn" id="langSwitchBtn" type="button" aria-label="Switch language">' + (en ? "中文" : "EN") + '</button>' +
              '<a class="nav-cta" href="join.html">' + (en ? "Join Us" : "招贤纳新") + '</a>' +
              '<button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Menu" aria-expanded="false">&#9776;</button>' +
            '</div>' +
          '</div>' +
          '<div class="mobile-drawer" id="mobileDrawer">' +
            '<div class="mobile-drawer-links">' +
              navLinks +
              '<a class="nav-link" href="join.html" style="font-weight:700;color:var(--navy);">' + (en ? "Join Us" : "招贤纳新") + '</a>' +
            '</div>' +
          '</div>' +
        '</header>';

      var langBtn = document.getElementById("langSwitchBtn");
      if (langBtn) {
        langBtn.addEventListener("click", function () {
          setLang(en ? "zh" : "en");
        });
      }
      var menuBtn = document.getElementById("mobileMenuBtn");
      var drawer = document.getElementById("mobileDrawer");
      if (menuBtn && drawer) {
        menuBtn.addEventListener("click", function () {
          var isOpen = drawer.classList.toggle("open");
          menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
      }
    }

    var footerMount = document.getElementById("site-footer-mount");
    if (footerMount) {
      footerMount.innerHTML =
        '<footer class="site-footer">' +
          '<div class="container">' +
            '<div class="footer-grid">' +
              '<div>' +
                '<h4 class="footer-heading">' + esc(m.labName) + '</h4>' +
                '<p style="margin:0 0 6px;font-size:13.5px;color:#e2e8f0;font-weight:600;">' + esc(m.fullName) + ' · ' + esc(m.affiliation) + '</p>' +
                '<p style="margin:0 0 8px;font-size:13px;color:#94a3b8;">' + esc(m.address) + '</p>' +
                '<p style="margin:0;font-size:13px;">Email: <a href="mailto:' + esc(D.meta.email) + '" style="color:#93c5fd;">' + esc(D.meta.email) + '</a></p>' +
              '</div>' +
              '<div>' +
                '<h4 class="footer-heading">' + (en ? "Research" : "研究与成果") + '</h4>' +
                '<ul class="footer-links">' +
                  '<li><a href="research.html">' + (en ? "Research Directions & Graph" : "核心方向与知识图谱") + '</a></li>' +
                  '<li><a href="agents.html">' + (en ? "Decision Intelligence Agents" : "工业决策智能体系统") + '</a></li>' +
                  '<li><a href="publications.html">' + (en ? "Papers, Monograph & Patents" : "学术论文、专著与专利") + '</a></li>' +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<h4 class="footer-heading">' + (en ? "People & Industry" : "团队与合作") + '</h4>' +
                '<ul class="footer-links">' +
                  '<li><a href="songwenyan.html">' + (en ? "Prof. Wenyan Song" : "宋文燕教授学术主页") + '</a></li>' +
                  '<li><a href="collaboration.html">' + (en ? "Industry & Executive Education" : "企业合作与高管课程") + '</a></li>' +
                  '<li><a href="join.html">' + (en ? "Postdoc, PhD & Master Openings" : "博士后、博硕招生与访学") + '</a></li>' +
                  '<li><a href="news.html">' + (en ? "News Archive" : "新闻动态") + '</a></li>' +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<h4 class="footer-heading">' + (en ? "Academic Profiles" : "学术档案") + '</h4>' +
                '<ul class="footer-links">' +
                  '<li><a href="' + esc(en ? D.meta.links.buaaEn : D.meta.links.buaaZh) + '" target="_blank" rel="noopener">' + (en ? "Beihang Faculty Profile" : "北航官方教师主页") + '</a></li>' +
                  '<li><a href="' + esc(D.meta.links.scholar) + '" target="_blank" rel="noopener">Google Scholar</a></li>' +
                  '<li><a href="' + esc(D.meta.links.orcid || "https://orcid.org/0000-0001-9889-6017") + '" target="_blank" rel="noopener">ORCID</a></li>' +
                  '<li><a href="' + esc(D.meta.links.researchgate) + '" target="_blank" rel="noopener">ResearchGate</a></li>' +
                '</ul>' +
              '</div>' +
            '</div>' +
            '<div class="footer-bottom">' +
              '<span>' + esc(m.copyright) + '</span>' +
              '<span>' + esc(m.affiliation) + '</span>' +
            '</div>' +
          '</div>' +
        '</footer>';
    }
  }

  function ensureOverlays() {
    if (!document.getElementById("labToast")) {
      var t = document.createElement("div");
      t.id = "labToast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    if (!document.getElementById("labModal")) {
      var m = document.createElement("div");
      m.id = "labModal";
      m.className = "modal-backdrop";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.innerHTML =
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<h3 id="labModalTitle" style="margin:0;font-size:17px;color:#0c1829;"></h3>' +
            '<button class="modal-close" id="labModalClose" type="button" aria-label="Close">&times;</button>' +
          '</div>' +
          '<div id="labModalBody"></div>' +
        '</div>';
      document.body.appendChild(m);
      m.addEventListener("click", function (e) { if (e.target === m) closeModal(); });
      document.getElementById("labModalClose").addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && m.classList.contains("open")) closeModal();
      });
    }
  }

  function showToast(msg) {
    ensureOverlays();
    var el = document.getElementById("labToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2300);
  }

  function openModal(title, html) {
    ensureOverlays();
    document.getElementById("labModalTitle").textContent = title;
    document.getElementById("labModalBody").innerHTML = html;
    document.getElementById("labModal").classList.add("open");
  }

  function closeModal() {
    var m = document.getElementById("labModal");
    if (m) m.classList.remove("open");
  }

  function copyText(text) {
    var msg = getLang() === "en" ? "Copied to clipboard." : "已复制到剪贴板";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(msg); }).catch(function () { fallbackCopy(text, msg); });
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  function openBibtexModal(bibText) {
    var en = getLang() === "en";
    openModal(
      en ? "BibTeX Citation" : "BibTeX 引用",
      '<pre class="code-block">' + esc(bibText) + '</pre>' +
      '<div style="margin-top:14px;display:flex;justify-content:flex-end;">' +
        '<button class="btn btn-primary btn-sm" id="copyBibBtn" type="button">' + (en ? "Copy BibTeX" : "复制 BibTeX") + '</button>' +
      '</div>'
    );
    document.getElementById("copyBibBtn").addEventListener("click", function () {
      copyText(bibText);
    });
  }

  function renderAgentSchematic(variant, lang) {
    var en = lang === "en";
    if (variant === "chainmind") {
      return (
        '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="ChainMind Architecture">' +
          '<rect width="560" height="190" fill="#f4f8fd"/>' +
          '<line x1="138" y1="95" x2="205" y2="54" stroke="#9dbce0" stroke-width="1.6"/>' +
          '<line x1="138" y1="95" x2="205" y2="136" stroke="#0052a3" stroke-width="2"/>' +
          '<line x1="342" y1="54" x2="404" y2="95" stroke="#0052a3" stroke-width="1.6"/>' +
          '<line x1="342" y1="136" x2="404" y2="95" stroke="#003d79" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<rect x="24" y="70" width="114" height="50" rx="3" fill="#002d5c"/>' +
          '<text x="81" y="92" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">' + (en ? "Tier-N Network" : "多级配套网络") + '</text>' +
          '<text x="81" y="109" text-anchor="middle" fill="#c8dcf2" font-size="10">' + (en ? "BOM & Capacity" : "BOM 与产能网") + '</text>' +
          '<rect x="205" y="28" width="137" height="52" rx="3" fill="#fff" stroke="#0052a3" stroke-width="1.5"/>' +
          '<text x="273" y="51" text-anchor="middle" fill="#002d5c" font-size="11.5" font-weight="700">' + (en ? "Constraint Model" : "结构约束建模") + '</text>' +
          '<text x="273" y="68" text-anchor="middle" fill="#5c6b7f" font-size="10">' + (en ? "Lead-Time / SLA" : "交期与替代弹性") + '</text>' +
          '<rect x="205" y="110" width="137" height="52" rx="3" fill="#003d79"/>' +
          '<text x="273" y="133" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">' + (en ? "Hidden Hub Alert" : "隐性瓶颈预警") + '</text>' +
          '<text x="273" y="150" text-anchor="middle" fill="#dbeafe" font-size="10">' + (en ? "Cascade Dynamics" : "级联风险排序") + '</text>' +
          '<rect x="404" y="70" width="134" height="50" rx="3" fill="#0052a3"/>' +
          '<text x="471" y="92" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">' + (en ? "Mitigation Plan" : "韧性重构预案") + '</text>' +
          '<text x="471" y="109" text-anchor="middle" fill="#e8f1fb" font-size="10">' + (en ? "Sourcing & Buffer" : "多源替代与缓冲") + '</text>' +
        '</svg>'
      );
    }
    if (variant === "fmea") {
      return (
        '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="FMEA Agent Architecture">' +
          '<rect width="560" height="190" fill="#f4f8fd"/>' +
          '<rect x="24" y="30" width="144" height="54" rx="3" fill="#fff" stroke="#003d79" stroke-width="1.5"/>' +
          '<text x="96" y="53" text-anchor="middle" fill="#002d5c" font-size="11.5" font-weight="700">' + (en ? "Field Logs & Reviews" : "运维台账与评论") + '</text>' +
          '<text x="96" y="70" text-anchor="middle" fill="#5c6b7f" font-size="10">' + (en ? "Semantic Mining" : "隐患语义抽取") + '</text>' +
          '<rect x="24" y="106" width="144" height="54" rx="3" fill="#fff" stroke="#1a6cc4" stroke-width="1.5"/>' +
          '<text x="96" y="129" text-anchor="middle" fill="#002d5c" font-size="11.5" font-weight="700">' + (en ? "Cloud Uncertainty" : "云模型不确定性") + '</text>' +
          '<text x="96" y="146" text-anchor="middle" fill="#5c6b7f" font-size="10">' + (en ? "Fuzziness & Variance" : "模糊与随机刻画") + '</text>' +
          '<line x1="168" y1="57" x2="218" y2="95" stroke="#0052a3" stroke-width="1.6"/>' +
          '<line x1="168" y1="133" x2="218" y2="95" stroke="#0052a3" stroke-width="1.6"/>' +
          '<rect x="218" y="60" width="142" height="70" rx="3" fill="#002d5c"/>' +
          '<text x="289" y="89" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">' + (en ? "Propagation Graph" : "风险传播图引擎") + '</text>' +
          '<text x="289" y="108" text-anchor="middle" fill="#c8dcf2" font-size="10">' + (en ? "Coupling & Decay" : "耦合交互与衰减") + '</text>' +
          '<line x1="360" y1="95" x2="398" y2="95" stroke="#003d79" stroke-width="2"/>' +
          '<rect x="398" y="52" width="138" height="86" rx="3" fill="#0052a3"/>' +
          '<text x="467" y="86" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">' + (en ? "Action Priority" : "动态风险重排") + '</text>' +
          '<text x="467" y="105" text-anchor="middle" fill="#e8f1fb" font-size="10">' + (en ? "Tie-Free Ranking" : "消除 RPN 盲区") + '</text>' +
          '<text x="467" y="121" text-anchor="middle" fill="#e8f1fb" font-size="10">' + (en ? "Root Interception" : "阻断连锁失效") + '</text>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 560 190" width="100%" role="img" aria-label="MAS-APS Architecture">' +
        '<rect width="560" height="190" fill="#f4f8fd"/>' +
        '<rect x="24" y="24" width="126" height="40" rx="3" fill="#002d5c"/>' +
        '<text x="87" y="48" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">' + (en ? "Order Agent" : "订单需求智能体") + '</text>' +
        '<rect x="24" y="75" width="126" height="40" rx="3" fill="#003d79"/>' +
        '<text x="87" y="99" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">' + (en ? "Resource Agent" : "产线资源智能体") + '</text>' +
        '<rect x="24" y="126" width="126" height="40" rx="3" fill="#0052a3"/>' +
        '<text x="87" y="150" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">' + (en ? "Supply Agent" : "供应链协同智能体") + '</text>' +
        '<line x1="150" y1="44" x2="210" y2="95" stroke="#8ab8e6" stroke-width="1.6"/>' +
        '<line x1="150" y1="95" x2="210" y2="95" stroke="#8ab8e6" stroke-width="1.6"/>' +
        '<line x1="150" y1="146" x2="210" y2="95" stroke="#8ab8e6" stroke-width="1.6"/>' +
        '<rect x="210" y="48" width="146" height="94" rx="3" fill="#fff" stroke="#003d79" stroke-width="1.8"/>' +
        '<text x="283" y="84" text-anchor="middle" fill="#002d5c" font-size="12" font-weight="700">' + (en ? "Human-AI Loop" : "人机协同谈判排程") + '</text>' +
        '<text x="283" y="103" text-anchor="middle" fill="#5c6b7f" font-size="10">' + (en ? "Planner Overrides" : "人工锁定 + 帕累托寻优") + '</text>' +
        '<text x="283" y="120" text-anchor="middle" fill="#0052a3" font-size="10">' + (en ? "Rush-Order Pivot" : "急单插单动态重排") + '</text>' +
        '<line x1="356" y1="95" x2="394" y2="95" stroke="#003d79" stroke-width="2"/>' +
        '<rect x="394" y="40" width="142" height="110" rx="3" fill="#e8f1fb" stroke="#0052a3" stroke-width="1.5"/>' +
        '<text x="465" y="64" text-anchor="middle" fill="#002d5c" font-size="11.5" font-weight="700">' + (en ? "Executable Gantt" : "可执行排程甘特图") + '</text>' +
        '<rect x="410" y="78" width="70" height="12" rx="2" fill="#002d5c"/>' +
        '<rect x="434" y="98" width="84" height="12" rx="2" fill="#0052a3"/>' +
        '<rect x="416" y="118" width="60" height="12" rx="2" fill="#4f88c6"/>' +
      '</svg>'
    );
  }

  function bindInquiryForm(form) {
    if (!form || form._bound) return;
    form._bound = true;
    var emailTo = (window.LAB_DATA && window.LAB_DATA.meta.email) || "songwenyan@buaa.edu.cn";

    function buildBody() {
      var en = getLang() === "en";
      var name = (form.querySelector("[name=name]") || {}).value || "";
      var org = (form.querySelector("[name=org]") || {}).value || "";
      var topic = (form.querySelector("[name=topic]") || {}).value || "";
      var note = (form.querySelector("[name=note]") || {}).value || "";

      if (en) {
        return (
          "Dear Prof. Song,\n\n" +
          "Name: " + (name || "[Name]") + "\n" +
          "Affiliation / Role: " + (org || "[Affiliation]") + "\n" +
          "Topic: " + (topic || "Inquiry") + "\n\n" +
          "Details:\n" + (note || "[Details]") + "\n\n" +
          "Best regards,\n" + (name || "[Name]")
        );
      }
      return (
        "宋老师您好：\n\n" +
        "姓名：" + (name || "[请填写]") + "\n" +
        "单位 / 学校及身份：" + (org || "[请填写]") + "\n" +
        "联系事项：" + (topic || "咨询交流") + "\n\n" +
        "具体说明：\n" + (note || "[请简要说明]") + "\n\n" +
        "此致\n敬礼！"
      );
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var en = getLang() === "en";
      var topic = (form.querySelector("[name=topic]") || {}).value || "";
      var subject = en ? "[RODI Inquiry] " + topic : "[RODI 课题组联系] " + topic;
      window.location.href = "mailto:" + emailTo + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(buildBody());
    });

    var copyBtn = form.querySelector("[data-copy-inquiry]");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyText(buildBody());
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.setAttribute("lang", currentLang === "en" ? "en" : "zh-CN");
    renderShell();
  });

  window.LabApp = {
    getLang: getLang,
    setLang: setLang,
    esc: esc,
    showToast: showToast,
    openModal: openModal,
    closeModal: closeModal,
    copyText: copyText,
    openBibtexModal: openBibtexModal,
    renderAgentSchematic: renderAgentSchematic,
    bindInquiryForm: bindInquiryForm
  };
})();
