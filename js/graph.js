/* ==========================================================================
   Formal Animated & Interactive Research Knowledge Graph Engine (v6.0)
   Auto-builds topology from window.LAB_DATA (directions, papers, patents,
   grants, and decision agents). Adding any item to data/lab-content.js
   automatically adds & links its node here with zero manual SVG editing.
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
    }
    return node;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildGraphModel(lang, isMobile) {
    var D = window.LAB_DATA;
    var en = lang === "en";
    var W = isMobile ? 420 : 860;
    var H = isMobile ? 540 : 490;
    var cx = isMobile ? 210 : 430;
    var cy = isMobile ? 268 : 245;

    var nodes = [];
    var edges = [];

    // 1. Core hub (Beihang Blue Monochromatic Family)
    nodes.push({
      id: "core",
      kind: "core",
      cluster: "all",
      label: en ? "RODI Core" : "RODI 课题组",
      sublabel: en ? "Beihang SEM" : "北航经管",
      title: D.meta[lang].labName,
      subtitle: D.meta[lang].affiliation,
      desc: D.meta[lang].heroDesc,
      r: isMobile ? 31 : 34,
      color: "#002d5c",
      stroke: "#0052a3",
      textColor: "#ffffff",
      baseX: cx,
      baseY: cy,
      x: cx,
      y: cy,
      phase: 0,
      amp: 0,
      link: "songwenyan.html",
      linkText: en ? "Group Leader Profile →" : "课题组负责人 →"
    });

    var dirAngles = isMobile ? {
      resilience: (-118 * Math.PI) / 180,
      "smart-pss": (-38 * Math.PI) / 180,
      "quality-risk": (92 * Math.PI) / 180
    } : {
      resilience: (-148 * Math.PI) / 180,
      "smart-pss": (-14 * Math.PI) / 180,
      "quality-risk": (118 * Math.PI) / 180
    };
    var dirColors = {
      resilience: "#003d79",
      "smart-pss": "#0d559c",
      "quality-risk": "#2b6cb0"
    };
    var dirLabels2Line = {
      resilience: en ? ["Supply Chain", "Resilience"] : ["供应链韧性", "与安全"],
      "smart-pss": en ? ["Digital &", "Smart PSS"] : ["数智化与", "智能 PSS"],
      "quality-risk": en ? ["Quality 4.0", "& Risk AI"] : ["质量 4.0 与", "风险智能"]
    };

    var dirPos = {};
    D.directions.forEach(function (d, idx) {
      var ang = dirAngles[d.id] !== undefined ? dirAngles[d.id] : (idx * 2 * Math.PI) / 3;
      var distX = isMobile ? 102 : 136;
      var distY = isMobile ? 132 : 114;
      var dx = cx + Math.cos(ang) * distX;
      var dy = cy + Math.sin(ang) * distY;
      dirPos[d.id] = { x: dx, y: dy, ang: ang };

      nodes.push({
        id: "dir-" + d.id,
        kind: "direction",
        cluster: d.id,
        label: en ? d.enShort : d.zhShort,
        labelLines: dirLabels2Line[d.id],
        sublabel: d.num,
        title: en ? d.enTitle : d.zhTitle,
        subtitle: en ? d.enQuestion : d.zhQuestion,
        desc: en ? d.enDesc : d.zhDesc,
        tags: en ? d.enTags : d.zhTags,
        r: isMobile ? 28 : 31,
        color: dirColors[d.id] || "#1d4ed8",
        stroke: "#e2e8f0",
        baseX: dx,
        baseY: dy,
        x: dx,
        y: dy,
        fixedAnchor: true,
        phase: idx * 2.1,
        amp: 1.5,
        link: "research.html#" + d.id,
        linkText: en ? "Direction Details →" : "方向详述 →"
      });

      edges.push({
        id: "e-core-" + d.id,
        source: "core",
        target: "dir-" + d.id,
        cluster: d.id,
        animated: true,
        color: dirColors[d.id]
      });
    });

    // 3. Agents anchored around each cluster
    D.agents.forEach(function (a, idx) {
      var dp = dirPos[a.direction] || { x: cx, y: cy, ang: 0 };
      var aAng = dp.ang + (idx === 1 ? -0.55 : 0.52);
      var ax = dp.x + Math.cos(aAng) * (isMobile ? 76 : 108);
      var ay = dp.y + Math.sin(aAng) * (isMobile ? 74 : 86);
      ax = Math.max(44, Math.min(W - 44, ax));
      ay = Math.max(44, Math.min(H - 46, ay));

      nodes.push({
        id: "agent-" + a.id,
        kind: "agent",
        cluster: a.direction,
        label: en ? a.enName.replace(" Agent", "") : a.zhName.split(" · ")[0],
        sublabel: en ? "Agent" : "智能体",
        title: en ? a.enName : a.zhName,
        subtitle: en ? a.enPain : a.zhPain,
        desc: en ? a.enDesc : a.zhDesc,
        r: isMobile ? 19 : 20,
        color: "#0052a3",
        stroke: "#002d5c",
        baseX: ax,
        baseY: ay,
        x: ax,
        y: ay,
        phase: idx * 1.7 + 0.8,
        amp: 2.6,
        link: "agent.html?id=" + a.id,
        linkText: en ? "Open Agent Specs →" : "进入智能体专页 →"
      });

      edges.push({
        id: "e-dir-ag-" + a.id,
        source: "dir-" + a.direction,
        target: "agent-" + a.id,
        cluster: a.direction,
        animated: true,
        color: "#0052a3"
      });
    });

    // 4. Publications (compact core set on mobile so every node stays spacious & crisp!)
    var groupedPubs = {};
    D.publications.forEach(function (p) {
      if (!groupedPubs[p.direction]) groupedPubs[p.direction] = [];
      groupedPubs[p.direction].push(p);
    });

    Object.keys(groupedPubs).forEach(function (dirId) {
      var list = isMobile ? groupedPubs[dirId].slice(0, 3) : groupedPubs[dirId];
      var dp = dirPos[dirId] || { x: cx, y: cy, ang: 0 };
      var spread = Math.min(1.65, (isMobile ? 0.52 : 0.42) * list.length);
      list.forEach(function (p, i) {
        var frac = list.length === 1 ? 0 : (i / (list.length - 1)) - 0.5;
        var ang = dp.ang + frac * spread;
        var dist = (isMobile ? 86 : 122) + (i % 2) * (isMobile ? 22 : 34);
        var px = dp.x + Math.cos(ang) * dist;
        var py = dp.y + Math.sin(ang) * dist * (isMobile ? 0.92 : 0.86);
        px = Math.max(44, Math.min(W - 44, px));
        py = Math.max(38, Math.min(H - 44, py));

        nodes.push({
          id: "pub-" + p.id,
          kind: p.type === "book" ? "book" : "paper",
          cluster: dirId,
          label: p.shortVenue,
          sublabel: p.year,
          title: p.title,
          subtitle: p.authors + " · " + p.journal,
          desc: en ? p.questionEn : p.questionZh,
          finding: en ? p.findingsEn[0] : p.findingsZh[0],
          tier: en ? p.tierEn : p.tierZh,
          bibtex: p.bibtex,
          r: p.featured || p.type === "book" ? (isMobile ? 14 : 16) : (isMobile ? 12 : 13),
          color: p.type === "book" ? "#1e4b7a" : "#ffffff",
          stroke: p.type === "book" ? "#002d5c" : "#0052a3",
          baseX: px,
          baseY: py,
          x: px,
          y: py,
          phase: i * 1.1 + 0.5,
          amp: 2.8,
          link: "paper.html?id=" + p.id,
          linkText: en ? "Read Paper Summary →" : "阅读论文深度解读 →"
        });

        edges.push({
          id: "e-dp-" + p.id,
          source: "dir-" + dirId,
          target: "pub-" + p.id,
          cluster: dirId,
          animated: !!p.featured,
          color: "#1a6cc4"
        });

        if (p.agentId) {
          edges.push({
            id: "e-pa-" + p.id,
            source: "pub-" + p.id,
            target: "agent-" + p.agentId,
            cluster: dirId,
            animated: false,
            dashed: true,
            color: "#9dbce0"
          });
        }
      });
    });

    // 5. Key Grants & Patents
    D.grants.slice(0, isMobile ? 1 : 2).forEach(function (g, i) {
      var dp = dirPos[g.direction] || { x: cx, y: cy, ang: 0 };
      var ang = dp.ang - 0.85 - i * 0.28;
      var gx = Math.max(44, Math.min(W - 44, dp.x + Math.cos(ang) * (isMobile ? 88 : 118)));
      var gy = Math.max(38, Math.min(H - 44, dp.y + Math.sin(ang) * (isMobile ? 80 : 96)));

      nodes.push({
        id: "grant-" + g.id,
        kind: "grant",
        cluster: g.direction,
        label: g.code,
        sublabel: en ? "Grant" : "项目",
        title: en ? g.enTitle : g.zhTitle,
        subtitle: (en ? g.enLevel : g.zhLevel) + " · " + (en ? (g.enPeriod || g.period) : g.period),
        desc: (en ? "Role: " : "承担角色：") + (en ? g.roleEn : g.roleZh),
        r: 12,
        color: "#e8f1fb",
        stroke: "#3b6ea5",
        baseX: gx,
        baseY: gy,
        x: gx,
        y: gy,
        phase: i * 2.3 + 1.2,
        amp: 2.2,
        link: "research.html#grants",
        linkText: en ? "All Funded Grants →" : "查看在研项目 →"
      });

      edges.push({
        id: "e-dg-" + g.id,
        source: "dir-" + g.direction,
        target: "grant-" + g.id,
        cluster: g.direction,
        animated: false,
        color: "#9dbce0"
      });
    });

    D.patents.slice(0, isMobile ? 2 : 3).forEach(function (pt, i) {
      var dp = dirPos[pt.direction] || { x: cx, y: cy, ang: 0 };
      var ang = dp.ang + 0.92 + i * 0.24;
      var px = Math.max(44, Math.min(W - 44, dp.x + Math.cos(ang) * (isMobile ? 96 : 134)));
      var py = Math.max(38, Math.min(H - 44, dp.y + Math.sin(ang) * (isMobile ? 86 : 104)));

      nodes.push({
        id: "pat-" + pt.id,
        kind: "patent",
        cluster: pt.direction,
        label: pt.id.slice(0, 8),
        sublabel: en ? "Patent" : "专利",
        title: en ? pt.enTitle : pt.zhTitle,
        subtitle: pt.id + " · " + pt.date,
        desc: (en ? "Inventors: " : "发明人：") + (en ? pt.inventorsEn : pt.inventorsZh),
        r: 11,
        color: "#f1f5f9",
        stroke: "#64748b",
        baseX: px,
        baseY: py,
        x: px,
        y: py,
        phase: i * 1.9 + 0.4,
        amp: 2.2,
        link: "publications.html?type=patent",
        linkText: en ? "All Patents →" : "全部授权专利 →"
      });

      edges.push({
        id: "e-dp-pat-" + pt.id,
        source: "dir-" + pt.direction,
        target: "pat-" + pt.id,
        cluster: pt.direction,
        animated: false,
        color: "#9dbce0"
      });
    });

    // 6. Deterministic collision-repulsion pass
    var padX = isMobile ? 46 : 66;
    var padTop = isMobile ? 36 : 42;
    var padBot = isMobile ? 46 : 56;
    var minGap = isMobile ? 30 : 38;
    var maxOrbit = isMobile ? 128 : 175;

    for (var iter = 0; iter < 150; iter++) {
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var a = nodes[i];
          var b = nodes[j];
          var dx = b.baseX - a.baseX;
          var dy = b.baseY - a.baseY;
          var d = Math.hypot(dx, dy) || 0.1;
          var minD = a.r + b.r + minGap;
          if (d < minD) {
            var push = (minD - d) * 0.52;
            var ux = dx / d;
            var uy = dy / d;
            var aFixed = a.kind === "core" || a.fixedAnchor;
            var bFixed = b.kind === "core" || b.fixedAnchor;
            if (!aFixed && !bFixed) {
              a.baseX -= ux * push * 0.5;
              a.baseY -= uy * push * 0.5;
              b.baseX += ux * push * 0.5;
              b.baseY += uy * push * 0.5;
            } else if (!bFixed) {
              b.baseX += ux * push;
              b.baseY += uy * push;
            } else if (!aFixed) {
              a.baseX -= ux * push;
              a.baseY -= uy * push;
            }
          }
        }
      }
      nodes.forEach(function (n) {
        if (n.kind === "core" || n.fixedAnchor) return;
        var dp = dirPos[n.cluster];
        if (dp) {
          var toX = dp.x - n.baseX;
          var toY = dp.y - n.baseY;
          var dd = Math.hypot(toX, toY) || 1;
          if (dd > maxOrbit) {
            n.baseX += (toX / dd) * (dd - maxOrbit) * 0.08;
            n.baseY += (toY / dd) * (dd - maxOrbit) * 0.08;
          }
        }
        n.baseX = Math.max(padX, Math.min(W - padX, n.baseX));
        n.baseY = Math.max(padTop, Math.min(H - padBot, n.baseY));
        n.x = n.baseX;
        n.y = n.baseY;
      });
    }

    return { nodes: nodes, edges: edges, W: W, H: H, cx: cx, cy: cy, isMobile: isMobile };
  }

  function mountKnowledgeGraph(containerId) {
    var root = document.getElementById(containerId);
    if (!root || !window.LAB_DATA) return;

    var state = {
      filter: "all",
      selectedId: "pub-ejor-2025-hidden-critical-elements",
      hoveredId: null,
      dragging: null,
      mobileListMode: false,
      lastIsMobile: window.innerWidth <= 768,
      rafId: null,
      startTime: performance.now(),
      model: null
    };

    function cleanup() {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    }

    function render() {
      cleanup();
      var lang = window.LabApp.getLang();
      var en = lang === "en";
      var isMobile = window.innerWidth <= 768;
      state.lastIsMobile = isMobile;
      var model = buildGraphModel(lang, isMobile);
      state.model = model;

      var nodeById = {};
      model.nodes.forEach(function (n) { nodeById[n.id] = n; });
      if (!nodeById[state.selectedId]) state.selectedId = model.nodes[0].id;

      var filters = en ? [
        { id: "all", label: "All Nodes" },
        { id: "resilience", label: "01 Resilience" },
        { id: "smart-pss", label: "02 Smart PSS" },
        { id: "quality-risk", label: "03 Quality 4.0" },
        { id: "kind-paper", label: "Papers & Book" },
        { id: "kind-ip", label: "Grants & Patents" }
      ] : [
        { id: "all", label: "全景图谱" },
        { id: "resilience", label: "01 供应链韧性" },
        { id: "smart-pss", label: "02 数智化与 PSS" },
        { id: "quality-risk", label: "03 质量 4.0" },
        { id: "kind-paper", label: "论文与专著" },
        { id: "kind-ip", label: "项目与专利" }
      ];

      root.innerHTML =
        '<div class="graph-studio-shell">' +
          '<div class="graph-stage-card ' + (state.mobileListMode ? "mobile-list-mode" : "") + '" id="' + containerId + '-stage">' +
            '<div class="graph-toolbar">' +
              '<div class="graph-filters">' +
                filters.map(function (f) {
                  return '<button type="button" class="graph-chip ' + (state.filter === f.id ? "active" : "") + '" data-kg-filter="' + f.id + '">' + esc(f.label) + '</button>';
                }).join("") +
              '</div>' +
              '<div style="display:flex;gap:6px;flex-shrink:0;">' +
                '<button type="button" class="graph-chip graph-mode-btn" data-kg-mode="1">' + (state.mobileListMode ? (en ? "Graph View" : "图谱视图") : (en ? "List View" : "列表视图")) + '</button>' +
                '<button type="button" class="graph-chip" data-kg-reset="1">' + (en ? "Reset" : "重置") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="graph-canvas-wrap" id="' + containerId + '-canvas"></div>' +
            '<div class="graph-mobile-list" id="' + containerId + '-mobile"></div>' +
            '<div class="graph-legend-bar">' +
              '<div>' +
                '<span style="margin-right:12px;"><i class="legend-dot" style="background:#003d79;"></i>' + (en ? "Directions" : "研究方向") + '</span>' +
                '<span style="margin-right:12px;"><i class="legend-dot" style="background:#ffffff;border:1.5px solid #0052a3;"></i>' + (en ? "Papers" : "代表论文") + '</span>' +
                '<span style="margin-right:12px;"><i class="legend-dot" style="background:#1e4b7a;"></i>' + (en ? "Monograph" : "专著") + '</span>' +
                '<span style="margin-right:12px;"><i class="legend-dot" style="background:#0052a3;"></i>' + (en ? "Agents" : "智能体") + '</span>' +
                '<span><i class="legend-dot" style="background:#e8f1fb;border:1px solid #3b6ea5;"></i>' + (en ? "Grants / Patents" : "项目 / 专利") + '</span>' +
              '</div>' +
              '<span>' + (en ? "Drag nodes · Click to inspect" : "支持拖拽节点 · 悬停聚焦 · 点击查看详情") + '</span>' +
            '</div>' +
          '</div>' +
          '<aside class="graph-inspector" id="' + containerId + '-inspector"></aside>' +
        '</div>';

      // Bind filter buttons
      root.querySelectorAll("[data-kg-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.filter = btn.getAttribute("data-kg-filter");
          root.querySelectorAll("[data-kg-filter]").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-kg-filter") === state.filter);
          });
          applyHighlight();
          renderMobileList();
        });
      });

      var resetBtn = root.querySelector("[data-kg-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.filter = "all";
          model.nodes.forEach(function (n) {
            n.x = n.baseX;
            n.y = n.baseY;
            n.pinned = false;
          });
          root.querySelectorAll("[data-kg-filter]").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-kg-filter") === "all");
          });
          applyHighlight();
          renderMobileList();
        });
      }

      var modeBtn = root.querySelector("[data-kg-mode]");
      if (modeBtn) {
        modeBtn.addEventListener("click", function () {
          state.mobileListMode = !state.mobileListMode;
          var stageCard = document.getElementById(containerId + "-stage");
          if (stageCard) stageCard.classList.toggle("mobile-list-mode", state.mobileListMode);
          modeBtn.textContent = state.mobileListMode ? (en ? "Graph View" : "图谱视图") : (en ? "List View" : "列表视图");
        });
      }

      // Build SVG
      var canvasWrap = document.getElementById(containerId + "-canvas");
      var svg = el("svg", { viewBox: "0 0 " + model.W + " " + model.H, role: "group", "aria-label": en ? "Interactive Research Knowledge Graph" : "交互式科研知识图谱" });

      var defs = el("defs");
      var glow = el("filter", { id: containerId + "-glow", x: "-40%", y: "-40%", width: "180%", height: "180%" });
      glow.appendChild(el("feGaussianBlur", { stdDeviation: "3.2", result: "blur" }));
      var merge = el("feMerge");
      merge.appendChild(el("feMergeNode", { in: "blur" }));
      merge.appendChild(el("feMergeNode", { in: "SourceGraphic" }));
      glow.appendChild(merge);
      defs.appendChild(glow);
      svg.appendChild(defs);

      // Subtle architectural orbital rings on bright academic canvas
      var guideG = el("g", { opacity: "0.45" });
      (model.isMobile ? [108, 186] : [135, 235]).forEach(function (rad) {
        guideG.appendChild(el("circle", {
          cx: String(model.cx), cy: String(model.cy), r: String(rad),
          fill: "none", stroke: "#d4e2f2", "stroke-width": "1", "stroke-dasharray": "4 6"
        }));
      });
      svg.appendChild(guideG);

      var edgeG = el("g");
      var pulseG = el("g");
      var nodeG = el("g");
      svg.appendChild(edgeG);
      svg.appendChild(pulseG);
      svg.appendChild(nodeG);

      var edgeEls = {};
      var pulseDots = [];
      model.edges.forEach(function (edge, idx) {
        var path = el("path", {
          class: "graph-edge",
          "data-edge-id": edge.id
        });
        if (edge.dashed) path.setAttribute("stroke-dasharray", "4 4");
        edgeG.appendChild(path);
        edgeEls[edge.id] = path;

        if (edge.animated) {
          var dot = el("circle", {
            r: "2.8",
            fill: edge.color || "#7dd3fc",
            class: "graph-pulse-dot",
            filter: "url(#" + containerId + "-glow)"
          });
          pulseG.appendChild(dot);
          pulseDots.push({ edge: edge, dot: dot, speed: 0.24 + (idx % 4) * 0.04, offset: (idx * 0.23) % 1 });
        }
      });

      var nodeEls = {};
      model.nodes.forEach(function (nd) {
        var g = el("g", {
          class: "kg-node",
          tabindex: "0",
          role: "button",
          "aria-label": nd.title,
          "data-node-id": nd.id
        });

        if (nd.kind === "core" || nd.kind === "direction") {
          var pr = el("circle", { r: String(nd.r + 5), fill: "none", stroke: nd.stroke, "stroke-width": "1.2", class: "kg-pulse-ring" });
          g.appendChild(pr);
        }

        var ring = el("circle", { r: String(nd.r + 5), class: "kg-node-ring", stroke: "#0052a3" });
        g.appendChild(ring);

        var bodyCircle = el("circle", {
          r: String(nd.r),
          fill: nd.color,
          stroke: nd.stroke,
          "stroke-width": nd.kind === "core" ? "2.4" : "1.8"
        });
        g.appendChild(bodyCircle);

        if (nd.labelLines && nd.labelLines.length === 2) {
          var lbl2 = el("text", {
            x: "0",
            y: "-3",
            "text-anchor": "middle",
            fill: "#ffffff",
            "font-size": "10",
            "font-weight": "700",
            "pointer-events": "none"
          });
          var ts1 = el("tspan", { x: "0", dy: "0" });
          ts1.textContent = nd.labelLines[0];
          var ts2 = el("tspan", { x: "0", dy: "12" });
          ts2.textContent = nd.labelLines[1];
          lbl2.appendChild(ts1);
          lbl2.appendChild(ts2);
          g.appendChild(lbl2);
        } else {
          var lblY = nd.kind === "core" || nd.kind === "agent" ? 4 : (nd.r + 14);
          var lblFill = nd.kind === "core" || nd.kind === "agent" ? "#ffffff" : "#1f2937";
          var lbl = el("text", {
            x: "0",
            y: String(lblY),
            "text-anchor": "middle",
            fill: lblFill,
            "font-size": nd.kind === "core" ? "11.5" : "10",
            "font-weight": nd.kind === "core" || nd.kind === "agent" ? "700" : "600",
            "pointer-events": "none"
          });
          lbl.textContent = nd.label;
          g.appendChild(lbl);
        }

        // Pointer drag & click
        g.addEventListener("pointerdown", function (evt) {
          evt.preventDefault();
          var pt = clientToSvg(svg, evt.clientX, evt.clientY);
          state.dragging = { node: nd, startX: pt.x, startY: pt.y, moved: false };
          nd.pinned = true;
          g.setPointerCapture && g.setPointerCapture(evt.pointerId);
        });

        g.addEventListener("pointermove", function (evt) {
          if (!state.dragging || state.dragging.node !== nd) return;
          var pt = clientToSvg(svg, evt.clientX, evt.clientY);
          if (Math.hypot(pt.x - state.dragging.startX, pt.y - state.dragging.startY) > 3) {
            state.dragging.moved = true;
          }
          nd.x = Math.max(36, Math.min(model.W - 36, pt.x));
          nd.y = Math.max(36, Math.min(model.H - 36, pt.y));
          nd.baseX = nd.x;
          nd.baseY = nd.y;
        });

        g.addEventListener("pointerup", function () {
          if (state.dragging && state.dragging.node === nd) {
            state.selectedId = nd.id;
            renderInspector();
            applyHighlight();
            renderMobileList();
            state.dragging = null;
          }
        });

        g.addEventListener("mouseenter", function () {
          state.hoveredId = nd.id;
          applyHighlight();
        });
        g.addEventListener("mouseleave", function () {
          state.hoveredId = null;
          applyHighlight();
        });
        g.addEventListener("keydown", function (evt) {
          if (evt.key === "Enter" || evt.key === " ") {
            evt.preventDefault();
            state.selectedId = nd.id;
            renderInspector();
            applyHighlight();
          }
        });

        nodeG.appendChild(g);
        nodeEls[nd.id] = g;
      });

      canvasWrap.appendChild(svg);

      function clientToSvg(svgEl, cxPx, cyPx) {
        var rect = svgEl.getBoundingClientRect();
        return {
          x: ((cxPx - rect.left) / (rect.width || 1)) * model.W,
          y: ((cyPx - rect.top) / (rect.height || 1)) * model.H
        };
      }

      function nodeMatchesFilter(nd) {
        if (state.filter === "all") return true;
        if (nd.kind === "core") return true;
        if (state.filter === "kind-paper") return nd.kind === "paper" || nd.kind === "book" || nd.kind === "direction";
        if (state.filter === "kind-ip") return nd.kind === "grant" || nd.kind === "patent" || nd.kind === "direction";
        return nd.cluster === state.filter;
      }

      function applyHighlight() {
        var focusId = state.hoveredId || state.selectedId;
        var neighbors = {};
        if (focusId) {
          neighbors[focusId] = true;
          model.edges.forEach(function (e) {
            if (e.source === focusId) neighbors[e.target] = true;
            if (e.target === focusId) neighbors[e.source] = true;
          });
        }

        model.nodes.forEach(function (nd) {
          var g = nodeEls[nd.id];
          var pass = nodeMatchesFilter(nd);
          var dim = !pass || (state.hoveredId && !neighbors[nd.id]);
          g.classList.toggle("dimmed", !!dim);
          g.classList.toggle("selected", nd.id === state.selectedId);
        });

        model.edges.forEach(function (edge) {
          var path = edgeEls[edge.id];
          var srcOk = nodeMatchesFilter(nodeById[edge.source]);
          var tgtOk = nodeMatchesFilter(nodeById[edge.target]);
          var isAdj = focusId && (edge.source === focusId || edge.target === focusId);
          path.classList.toggle("highlighted", !!(srcOk && tgtOk && isAdj));
          path.classList.toggle("dimmed", !(srcOk && tgtOk) || (state.hoveredId && !isAdj));
        });
      }

      function curveCoords(s, t) {
        var mx = (s.x + t.x) / 2;
        var my = (s.y + t.y) / 2;
        var dx = t.x - s.x;
        var dy = t.y - s.y;
        var bend = 0.14;
        return { cx: mx - dy * bend, cy: my + dx * bend };
      }

      function quadPoint(s, c, t, u) {
        var inv = 1 - u;
        return {
          x: inv * inv * s.x + 2 * inv * u * c.cx + u * u * t.x,
          y: inv * inv * s.y + 2 * inv * u * c.cy + u * u * t.y
        };
      }

      function tick(now) {
        var elapsed = (now - state.startTime) / 1000;
        model.nodes.forEach(function (nd) {
          if (!nd.pinned && nd.amp > 0 && state.hoveredId !== nd.id) {
            nd.x = nd.baseX + Math.sin(elapsed * 0.85 + nd.phase) * nd.amp;
            nd.y = nd.baseY + Math.cos(elapsed * 0.72 + nd.phase) * nd.amp;
          }
          nodeEls[nd.id].setAttribute("transform", "translate(" + nd.x.toFixed(2) + "," + nd.y.toFixed(2) + ")");
        });

        model.edges.forEach(function (edge) {
          var s = nodeById[edge.source];
          var t = nodeById[edge.target];
          var c = curveCoords(s, t);
          edgeEls[edge.id].setAttribute(
            "d",
            "M " + s.x.toFixed(1) + " " + s.y.toFixed(1) +
            " Q " + c.cx.toFixed(1) + " " + c.cy.toFixed(1) + " " +
            t.x.toFixed(1) + " " + t.y.toFixed(1)
          );
        });

        pulseDots.forEach(function (pd) {
          var s = nodeById[pd.edge.source];
          var t = nodeById[pd.edge.target];
          var pass = nodeMatchesFilter(s) && nodeMatchesFilter(t);
          pd.dot.style.display = pass ? "" : "none";
          if (!pass) return;
          var c = curveCoords(s, t);
          var u = (elapsed * pd.speed + pd.offset) % 1;
          var pt = quadPoint(s, c, t, u);
          pd.dot.setAttribute("cx", pt.x.toFixed(1));
          pd.dot.setAttribute("cy", pt.y.toFixed(1));
        });

        state.rafId = requestAnimationFrame(tick);
      }

      function renderInspector() {
        var nd = nodeById[state.selectedId] || model.nodes[0];
        var kindLabelMap = en
          ? { core: "Research Group", direction: "Research Direction", paper: "Journal Article", book: "Springer Monograph", agent: "Decision Agent", grant: "Funded Grant", patent: "Invention Patent" }
          : { core: "课题组核心", direction: "核心研究方向", paper: "代表性论文", book: "英文专著", agent: "决策智能体", grant: "国家级项目", patent: "国家发明专利" };

        var insp = document.getElementById(containerId + "-inspector");
        insp.innerHTML =
          '<div class="tag-row" style="margin-bottom:12px;">' +
            '<span class="tag-pill tag-tier">' + esc(kindLabelMap[nd.kind] || nd.kind) + '</span>' +
            (nd.tier ? '<span class="tag-pill tag-bronze">' + esc(nd.tier) + '</span>' : '') +
          '</div>' +
          '<h3 style="margin:0 0 8px;font-family:var(--font-serif);font-size:20px;color:var(--ink-900);line-height:1.35;">' + esc(nd.title) + '</h3>' +
          (nd.subtitle ? '<div style="font-size:13px;color:var(--teal);font-weight:600;margin-bottom:12px;">' + esc(nd.subtitle) + '</div>' : '') +
          '<p style="margin:0 0 14px;font-size:14px;color:var(--ink-600);line-height:1.7;">' + esc(nd.desc) + '</p>' +
          (nd.finding ? '<div style="padding:12px 14px;background:var(--ivory);border-left:3px solid var(--bronze);font-size:13.5px;color:var(--ink-800);margin-bottom:16px;"><strong>' + (en ? "Key Finding: " : "核心发现：") + '</strong>' + esc(nd.finding) + '</div>' : '') +
          '<div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--line-subtle);display:flex;gap:10px;flex-wrap:wrap;">' +
            (nd.link ? '<a class="btn btn-primary btn-sm" href="' + esc(nd.link) + '">' + esc(nd.linkText) + '</a>' : '') +
            (nd.bibtex ? '<button class="btn btn-secondary btn-sm" type="button" id="' + containerId + '-bibBtn">BibTeX</button>' : '') +
          '</div>';

        var bibBtn = document.getElementById(containerId + "-bibBtn");
        if (bibBtn && nd.bibtex) {
          bibBtn.addEventListener("click", function () {
            window.LabApp.openBibtexModal(nd.bibtex);
          });
        }
      }

      function renderMobileList() {
        var mob = document.getElementById(containerId + "-mobile");
        if (!mob) return;
        var filtered = model.nodes.filter(function (n) { return n.kind !== "core" && nodeMatchesFilter(n); });
        mob.innerHTML = filtered.map(function (nd) {
          return '<button type="button" class="graph-mobile-item ' + (nd.id === state.selectedId ? "active" : "") + '" data-mob-id="' + esc(nd.id) + '">' +
            '<div style="font-size:11px;color:#0052a3;font-weight:700;">' + esc(nd.label) + (nd.sublabel ? ' · ' + esc(nd.sublabel) : '') + '</div>' +
            '<div style="font-size:13.5px;font-weight:600;margin-top:2px;color:#111827;">' + esc(nd.title) + '</div>' +
          '</button>';
        }).join("");
        mob.querySelectorAll("[data-mob-id]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.selectedId = btn.getAttribute("data-mob-id");
            renderInspector();
            renderMobileList();
          });
        });
      }

      applyHighlight();
      renderInspector();
      renderMobileList();
      state.rafId = requestAnimationFrame(tick);
    }

    render();
    document.addEventListener("lab:langchange", render);
    window.addEventListener("resize", function () {
      var nowMob = window.innerWidth <= 768;
      if (nowMob !== state.lastIsMobile) render();
    });
  }

  window.LabGraph = {
    mount: mountKnowledgeGraph
  };
})();
