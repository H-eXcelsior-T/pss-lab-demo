/* ==========================================================================
   Resilient Supply Chain & Smart Service Lab (Beihang University SEM)
   Lightweight progressive enhancement runtime:
   - Accessible modal & BibTeX viewer / copy
   - Mobile navigation drawer toggle
   - Client-side publication filtering & batch BibTeX export
   - Interactive knowledge graph (desktop keyboard + mobile list)
   - Bilingual inquiry / collaboration email builder (ZH / EN strictly isolated)
   ========================================================================== */
(function () {
  "use strict";

  function getLang() {
    var lang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    return lang.indexOf("en") === 0 ? "en" : "zh";
  }

  function ensureChrome() {
    if (!document.getElementById("labToast")) {
      var toast = document.createElement("div");
      toast.id = "labToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    if (!document.getElementById("labModal")) {
      var modal = document.createElement("div");
      modal.id = "labModal";
      modal.className = "modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML =
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<h3 id="labModalTitle" style="margin:0;font-size:17px;color:#102a4e;"></h3>' +
            '<button class="modal-close" id="labModalClose" type="button" aria-label="Close">&times;</button>' +
          '</div>' +
          '<div id="labModalBody"></div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
      document.getElementById("labModalClose").addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("open")) {
          closeModal();
        }
      });
    }
  }

  function showToast(msg) {
    ensureChrome();
    var el = document.getElementById("labToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 2400);
  }

  function openModal(title, htmlContent) {
    ensureChrome();
    document.getElementById("labModalTitle").textContent = title;
    document.getElementById("labModalBody").innerHTML = htmlContent;
    document.getElementById("labModal").classList.add("open");
  }

  function closeModal() {
    var modal = document.getElementById("labModal");
    if (modal) modal.classList.remove("open");
  }

  function copyText(text) {
    var lang = getLang();
    var okMsg = lang === "en" ? "Copied to clipboard." : "已复制到剪贴板";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (err) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function openBibtexModal(bibText) {
    var lang = getLang();
    var esc = String(bibText || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    openModal(
      lang === "en" ? "BibTeX Citation" : "BibTeX 引用信息",
      '<pre class="code-block">' + esc + '</pre>' +
      '<div style="margin-top:14px;display:flex;justify-content:flex-end;">' +
        '<button class="btn btn-primary btn-sm" id="modalCopyBibBtn" type="button">' +
          (lang === "en" ? "Copy BibTeX" : "复制 BibTeX") +
        '</button>' +
      '</div>'
    );
    var btn = document.getElementById("modalCopyBibBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        copyText(bibText);
      });
    }
  }

  function initMobileNav() {
    var btn = document.getElementById("mobileMenuBtn");
    var drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;
    btn.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  function initBibtexButtons() {
    document.querySelectorAll("[data-bib-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBibtexModal(btn.getAttribute("data-bib-text"));
      });
    });
    document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(btn.getAttribute("data-copy-text"));
      });
    });
  }

  function initPublicationsFilter() {
    var searchEl = document.getElementById("pubSearchInput");
    var dirEl = document.getElementById("pubDirFilter");
    var typeEl = document.getElementById("pubTypeFilter");
    var yearEl = document.getElementById("pubYearFilter");
    var resetBtn = document.getElementById("pubResetFilterBtn");
    var exportBtn = document.getElementById("pubExportBibBtn");
    var countEl = document.getElementById("pubCountInfo");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-pub-item]"));
    if (!items.length || !searchEl) return;

    var lang = getLang();
    var params = new URLSearchParams(window.location.search);
    if (params.get("theme") && dirEl) dirEl.value = params.get("theme");
    if (params.get("type") && typeEl) typeEl.value = params.get("type");

    function applyFilters() {
      var kw = (searchEl.value || "").trim().toLowerCase();
      var dir = dirEl ? dirEl.value : "all";
      var tp = typeEl ? typeEl.value : "all";
      var yr = yearEl ? yearEl.value : "all";
      var visible = 0;

      items.forEach(function (el) {
        var ok = true;
        if (dir !== "all" && el.getAttribute("data-dir") !== dir) ok = false;
        if (tp !== "all" && el.getAttribute("data-type") !== tp) ok = false;
        if (yr !== "all" && el.getAttribute("data-year") !== yr) ok = false;
        if (kw) {
          var hay = (el.getAttribute("data-search") || "").toLowerCase();
          if (hay.indexOf(kw) === -1) ok = false;
        }
        el.style.display = ok ? "" : "none";
        if (ok) visible += 1;
      });

      if (countEl) {
        countEl.textContent = lang === "en"
          ? "Showing " + visible + " of " + items.length + " records"
          : "当前匹配 " + visible + " 条记录（共 " + items.length + " 条）";
      }
    }

    [searchEl, dirEl, typeEl, yearEl].forEach(function (ctrl) {
      if (!ctrl) return;
      ctrl.addEventListener("input", applyFilters);
      ctrl.addEventListener("change", applyFilters);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        searchEl.value = "";
        if (dirEl) dirEl.value = "all";
        if (typeEl) typeEl.value = "all";
        if (yearEl) yearEl.value = "all";
        applyFilters();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var bibs = [];
        items.forEach(function (el) {
          if (el.style.display !== "none") {
            var b = el.getAttribute("data-bibtex");
            if (b) bibs.push(b);
          }
        });
        if (!bibs.length) {
          showToast(lang === "en" ? "No visible records to export." : "当前筛选结果为空");
          return;
        }
        openBibtexModal(bibs.join("\n\n"));
      });
    }

    applyFilters();
  }

  function initResearchGraph() {
    var detailPanel = document.getElementById("graphDetailPanel");
    var dataEl = document.getElementById("researchNodesJson");
    if (!detailPanel || !dataEl) return;

    var nodes = [];
    try {
      nodes = JSON.parse(dataEl.textContent || "[]");
    } catch (e) {
      return;
    }
    if (!nodes.length) return;

    var lang = getLang();
    var nodeMap = {};
    nodes.forEach(function (n) { nodeMap[n.id] = n; });

    function selectNode(id) {
      var nd = nodeMap[id];
      if (!nd) return;

      document.querySelectorAll("[data-graph-node]").forEach(function (el) {
        var active = el.getAttribute("data-graph-node") === id;
        var rect = el.querySelector("rect");
        if (rect) {
          rect.setAttribute("fill", active ? "#9e4722" : "#ffffff");
          rect.setAttribute("stroke", active ? "#9e4722" : "#1b5e7a");
        }
        var txt = el.querySelector("text");
        if (txt) {
          txt.setAttribute("fill", active ? "#ffffff" : "#102a4e");
        }
        el.setAttribute("aria-pressed", active ? "true" : "false");
      });

      document.querySelectorAll("[data-mobile-node]").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-mobile-node") === id);
      });

      detailPanel.innerHTML =
        '<div class="pub-badges">' +
          '<span class="tier-badge">' + nd.directionLabel + '</span>' +
          '<span class="tag-pill tag-pill-accent">' + nd.venue + '</span>' +
        '</div>' +
        '<h3 style="margin:10px 0 8px;color:#102a4e;font-size:19px;">' + nd.title + '</h3>' +
        '<p style="margin:0 0 14px;color:#334155;font-size:14px;line-height:1.7;">' + nd.summary + '</p>' +
        '<div style="background:#f7f9fc;border:1px solid #e2e8f0;border-radius:6px;padding:12px 14px;margin-bottom:16px;font-size:13px;">' +
          '<div style="margin-bottom:6px;"><strong>' + (lang === "en" ? "Key Finding: " : "核心发现：") + '</strong>' + nd.finding + '</div>' +
          '<div><strong>' + (lang === "en" ? "Related Agent: " : "支撑工具：") + '</strong><a href="' + nd.agentUrl + '" style="color:#1b5e7a;font-weight:600;">' + nd.agentName + ' &rarr;</a></div>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          (nd.paperUrl ? '<a class="btn btn-primary btn-sm" href="' + nd.paperUrl + '">' + (lang === "en" ? "Read Paper Summary &rarr;" : "查看论文详情页 &rarr;") + '</a>' : '') +
          '<button class="btn btn-secondary btn-sm" type="button" id="activeNodeBibBtn">BibTeX</button>' +
        '</div>';

      var bibBtn = document.getElementById("activeNodeBibBtn");
      if (bibBtn) {
        bibBtn.addEventListener("click", function () {
          openBibtexModal(nd.bibtex);
        });
      }
    }

    document.querySelectorAll("[data-graph-node]").forEach(function (el) {
      el.addEventListener("click", function () {
        selectNode(el.getAttribute("data-graph-node"));
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectNode(el.getAttribute("data-graph-node"));
        }
      });
    });

    document.querySelectorAll("[data-mobile-node]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectNode(btn.getAttribute("data-mobile-node"));
      });
    });

    selectNode(nodes[0].id);
  }

  function initInquiryForms() {
    document.querySelectorAll("[data-inquiry-form]").forEach(function (form) {
      var lang = getLang();
      var formKind = form.getAttribute("data-inquiry-form"); // "collab" | "join" | "agent"
      var emailTo = form.getAttribute("data-email-to") || "songwenyan@buaa.edu.cn";

      function buildText() {
        var name = (form.querySelector("[name=name]") || {}).value || "";
        var org = (form.querySelector("[name=org]") || {}).value || "";
        var topic = (form.querySelector("[name=topic]") || {}).value || "";
        var note = (form.querySelector("[name=note]") || {}).value || "";

        if (lang === "en") {
          return (
            "Dear Prof. Song,\n\n" +
            "Name: " + (name || "[Your Name]") + "\n" +
            "Affiliation / Current Role: " + (org || "[Your Organization]") + "\n" +
            "Inquiry Type: " + (topic || formKind) + "\n\n" +
            "Details:\n" + (note || "[Please attach background or collaboration questions]") + "\n\n" +
            "Best regards,\n" + (name || "[Your Name]")
          );
        }
        return (
          "宋老师您好：\n\n" +
          "姓名：" + (name || "[请填写姓名]") + "\n" +
          "单位/学校及身份：" + (org || "[请填写单位或学校年级]") + "\n" +
          "联系事项：" + (topic || formKind) + "\n\n" +
          "具体说明：\n" + (note || "[请简要说明研究背景或企业业务场景]") + "\n\n" +
          "此致\n敬礼！"
        );
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var body = buildText();
        var subject = lang === "en"
          ? "[Lab Inquiry] " + ((form.querySelector("[name=topic]") || {}).value || formKind)
          : "[实验室官网联系] " + ((form.querySelector("[name=topic]") || {}).value || formKind);
        window.location.href = "mailto:" + emailTo + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      });

      var copyBtn = form.querySelector("[data-copy-inquiry]");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          copyText(buildText());
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initBibtexButtons();
    initPublicationsFilter();
    initResearchGraph();
    initInquiryForms();
  });

  window.LabApp = {
    openBibtexModal: openBibtexModal,
    copyText: copyText,
    showToast: showToast,
    openModal: openModal,
    closeModal: closeModal
  };
})();
