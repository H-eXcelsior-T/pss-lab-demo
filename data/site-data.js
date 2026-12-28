/**
 * PSS、可持续运营 课题组网站设计版数据文件 (v4.0)
 * 对标 CVEO 主页顺序与导航结构 + 补全数据集、资助项目、获奖折叠面板、论文 Teaser 与成员联动
 */
window.LAB_DATA = {
  brand: {
    zh: {
      shortName: "PSS、可持续运营 课题组",
      monogram: "PSS·SO",
      fullName: "PSS、可持续运营 课题组",
      subName: "Product-Service Systems & Sustainable Operations",
      tagline: "管理科学与工程 · 服务型制造 · 数智化运营决策",
      heroTitle: "PSS、可持续运营 课题组",
      heroSubtitle: "Product-Service Systems (PSS) & Sustainable Operations Research Group",
      heroDesc: "[课题组定位简介占位（建议 70–100 字）：聚焦制造企业服务化转型、智能产品服务系统配置、数智化知识管理与可持续供应链运营优化，致力于将管理科学理论建模与决策软件原型结合，服务复杂产业高质量发展。]",
      address: "[办公地点占位：城市 / 园区 / 房间号]",
      email: "contact@[lab-domain-placeholder].org",
      copyright: "© 2026 PSS、可持续运营 课题组 · All Rights Reserved",
      photoCredit: "背景摄影：Trougnouf (Benoit Brummer) · Wikimedia Commons (CC BY 4.0)"
    },
    en: {
      shortName: "PSS & Sustainable Ops",
      monogram: "PSS·SO",
      fullName: "PSS & Sustainable Operations Group",
      subName: "Management Science & Engineering",
      tagline: "Management Science & Engineering · Smart PSS · Sustainable Operations",
      heroTitle: "PSS & Sustainable Operations Research Group",
      heroSubtitle: "Smart Product-Service Systems, Knowledge Engineering & Sustainable Supply Chains",
      heroDesc: "[Group overview placeholder (50–70 words): Focusing on manufacturing servitization, smart PSS configuration, knowledge recommendation, and sustainable operations—bridging quantitative modeling with decision-support software prototypes.]",
      address: "[Office Location Placeholder: Building / Room]",
      email: "contact@[lab-domain-placeholder].org",
      copyright: "© 2026 PSS & Sustainable Operations Research Group",
      photoCredit: "Hero Photo: Trougnouf (Benoit Brummer) · Wikimedia Commons (CC BY 4.0)"
    }
  },

  /* 顶部导航：重点参考 CVEO 结构 */
  nav: [
    { id: "home", href: "index.html", zh: "首页", en: "Home" },
    { id: "news", href: "news.html", zh: "新闻动态", en: "News" },
    { id: "publications", href: "publications.html", zh: "科研成果", en: "Publications" },
    { id: "systems", href: "systems.html", zh: "软件与数据", en: "Software & Data" },
    { id: "people", href: "people.html", zh: "团队成员", en: "People" },
    { id: "research", href: "research.html", zh: "研究与项目", en: "Research & Grants" },
    { id: "collab", href: "join.html#collab", zh: "合作交流", en: "Collaboration" }
  ],

  kpis: [
    { id: "pubs", value: "[XX+]", href: "publications.html", zh: "收录学术论文", en: "Published Papers" },
    { id: "projects", value: "[XX]", href: "research.html#projects", zh: "国家级 / 校企科研项目", en: "Research Projects" },
    { id: "members", value: "[XX]", href: "people.html", zh: "团队成员与校友", en: "Members & Alumni" },
    { id: "systems", value: "[XX]", href: "systems.html", zh: "自研软件与专利软著", en: "Software & Patents" }
  ],

  pillars: [
    {
      code: "VISION · 研究愿景",
      zhTitle: "[愿景占位：赋能服务型制造与可持续运营]",
      enTitle: "[Vision: Smart Servitization & Sustainability]",
      zhDesc: "[2–3 句话说明课题组长远关注的管理科学核心命题与产业价值，强调数智化与可持续双轮驱动。]",
      enDesc: "[2–3 sentences describing the long-term research vision in smart PSS and sustainable operations.]"
    },
    {
      code: "METHODOLOGY · 方法特色",
      zhTitle: "[方法论占位：运筹优化 × 知识挖掘 × AI]",
      enTitle: "[Methodology: OR × Knowledge Mining × AI]",
      zhDesc: "[说明方法体系的交叉特色：多源需求实证挖掘 + 领域知识图谱推理 + 运筹决策优化 + 原型软件验证闭环。]",
      enDesc: "[Describe methodological integration: empirical mining, knowledge graphs, optimization, and software prototypes.]"
    },
    {
      code: "IMPACT · 实践落地",
      zhTitle: "[落地占位：从顶刊理论到决策支持平台]",
      enTitle: "[Impact: From Theory to Decision Platforms]",
      zhDesc: "[说明理论模型如何沉淀为可运行的决策支持软件，并在制造企业、科技资源平台与供应链运营中实际落地。]",
      enDesc: "[Explain how theoretical advances convert into decision platforms and industrial applications.]"
    }
  ],

  news: [
    {
      id: "news-1",
      date: "2026.XX",
      categoryZh: "论文",
      categoryEn: "Paper",
      titleZh: "[最新动态占位 1：代表性研究被管理科学/工业工程国际权威期刊录用]",
      titleEn: "[News Placeholder 1: Paper Accepted by Leading Journal]",
      summaryZh: "[一句话摘要：说明该研究针对的服务化/运营管理痛点与方法创新。]",
      summaryEn: "[One-sentence summary of the research problem and methodological innovation.]",
      link: "publications.html"
    },
    {
      id: "news-2",
      date: "2026.XX",
      categoryZh: "软件",
      categoryEn: "Software",
      titleZh: "[最新动态占位 2：PSS 模块化配置与科技资源推荐原型系统 V1.0 发布]",
      titleEn: "[News Placeholder 2: Decision Support System V1.0 Released]",
      summaryZh: "[一句话摘要：介绍该原型系统的主要决策功能及校内/演示访问说明。]",
      summaryEn: "[One-sentence summary of the system features and access portal.]",
      link: "systems.html"
    },
    {
      id: "news-3",
      date: "2026.XX",
      categoryZh: "招生",
      categoryEn: "Opening",
      titleZh: "[最新动态占位 3：课题组招收 2027 级硕士、博士及科研助理通知]",
      titleEn: "[News Placeholder 3: Openings for PhD, Master & RA]",
      summaryZh: "[一句话摘要：欢迎管理科学与工程、工业工程、计算机、应用数学背景同学联系。]",
      summaryEn: "[Welcome applicants from MSE, IE, CS, and Applied Mathematics.]",
      link: "join.html"
    },
    {
      id: "news-4",
      date: "2026.XX",
      categoryZh: "交流",
      categoryEn: "Event",
      titleZh: "[最新动态占位 4：国内外学术年会报告及产学研合作研讨动态]",
      titleEn: "[News Placeholder 4: Conference Talks & Industry Workshop]",
      summaryZh: "[一句话摘要：记录团队参加国际国内管理科学与运营管理会议情况。]",
      summaryEn: "[Summary of academic conferences and industry collaboration meetings.]",
      link: "news.html"
    }
  ],

  themes: [
    {
      id: "pss",
      num: "01",
      shortZh: "智能产品服务系统 (PSS)",
      shortEn: "Smart PSS",
      zhTitle: "服务型制造与智能 PSS",
      enTitle: "Smart Product-Service Systems",
      zhQuestion: "在多源异构需求波动下，如何实现复杂产品服务的模块化协同配置？",
      enQuestion: "How to configure modular product-service bundles under heterogeneous needs?",
      zhDesc: "[方向简介占位：聚焦制造企业服务化转型、个性化定制配置、客户需求演化挖掘与服务网络协同优化。]",
      enDesc: "[Description placeholder: Servitization, modular configuration, requirement mining, and service network optimization.]",
      tags: ["PSS 配置", "需求挖掘", "模块化设计"],
      treeNodes: [
        {
          id: "node-pss-1",
          shortZh: "多源需求挖掘",
          shortEn: "Req. Mining",
          titleZh: "多源异构需求挖掘与动态画像建模",
          titleEn: "Multi-source Requirement Mining & Profiling",
          venue: "[期刊占位：IJPR / IJOPM / 管理科学学报]",
          abstractZh: "[研究节点详情占位：整合工业运维日志与用户在线评论等多源数据，结合模糊 Kano 与图网络方法捕捉动态需求演化，为后续 PSS 模块化配置提供精准输入。]",
          abstractEn: "[Detail placeholder: Integrating service logs and online reviews to model evolving PSS requirements.]",
          relatedSystemId: "sys-2",
          relatedSystem: "系统 B：[PSS 模块化配置平台]",
          bibtex: "@article{placeholder_pss_2026,\n  title={Requirement Mining for Smart Product-Service Systems},\n  author={Author, A. and Song, W.},\n  journal={Journal Placeholder},\n  year={2026}\n}"
        },
        {
          id: "node-pss-2",
          shortZh: "自适应配置优化",
          shortEn: "PSS Configuration",
          titleZh: "智能产品服务系统自适应配置优化",
          titleEn: "Adaptive Configuration Optimization for Smart PSS",
          venue: "[期刊占位：EJOR / Computers & Industrial Engineering]",
          abstractZh: "[研究节点详情占位：构建多目标运筹优化模型，协同权衡客户定制满意度、全周期服务成本与资源约束，输出可落地的服务包组合方案。]",
          abstractEn: "[Detail placeholder: Multi-objective optimization model balancing customization value, cost, and constraints.]",
          relatedSystemId: "sys-2",
          relatedSystem: "系统 B：[PSS 模块化配置平台]",
          bibtex: "@article{placeholder_config_2025,\n  title={Adaptive Configuration of Modular PSS},\n  author={Author, B. and Song, W.},\n  journal={Journal Placeholder},\n  year={2025}\n}"
        }
      ]
    },
    {
      id: "knowledge",
      num: "02",
      shortZh: "知识工程与科技推荐",
      shortEn: "Knowledge & Rec",
      zhTitle: "数智创新与知识资源推荐",
      enTitle: "Digital Innovation & Knowledge Rec",
      zhQuestion: "面向跨学科海量科技资源，如何结合情境感知实现精准知识组织与推荐？",
      enQuestion: "How to organize sci-tech knowledge and deliver context-aware recommendations?",
      zhDesc: "[方向简介占位：围绕企业数智化创新管理、领域知识图谱构建、科研/技术资源匹配推荐系统及大模型增强检索。]",
      enDesc: "[Description placeholder: Digital innovation management, domain knowledge graphs, and context-aware recommender systems.]",
      tags: ["知识图谱", "科技资源推荐", "情境感知"],
      treeNodes: [
        {
          id: "node-km-1",
          shortZh: "科技资源推荐",
          shortEn: "Resource Rec",
          titleZh: "基于用户画像与情境的科技资源推荐方法",
          titleEn: "Context-Aware Sci-Tech Resource Recommendation",
          venue: "[期刊占位：Information Processing & Management / 系统工程理论与实践]",
          abstractZh: "[研究节点详情占位：构建“学者/企业画像—技术图谱—应用场景”三元异构知识网络，解决冷启动与跨领域技术匹配难题。]",
          abstractEn: "[Detail placeholder: Heterogeneous knowledge graph modeling for scholar/enterprise resource matching.]",
          relatedSystemId: "sys-1",
          relatedSystem: "系统 A：[科技资源智能推荐平台]",
          bibtex: "@article{placeholder_km_2026,\n  title={Context-Aware Scientific Resource Recommendation},\n  author={Author, C. and Song, W.},\n  journal={Journal Placeholder},\n  year={2026}\n}"
        },
        {
          id: "node-km-2",
          shortZh: "知识图谱演进",
          shortEn: "Knowledge Graph",
          titleZh: "面向创新决策的领域知识图谱构建与推理",
          titleEn: "Domain Knowledge Graph Reasoning for Innovation",
          venue: "[期刊占位：Expert Systems with Applications / 科研管理]",
          abstractZh: "[研究节点详情占位：研究多源技术专利与文献的知识抽取、实体对齐与链路预测方法，支撑研发协同决策。]",
          abstractEn: "[Detail placeholder: Knowledge extraction, entity alignment, and link prediction across patents and papers.]",
          relatedSystemId: "sys-1",
          relatedSystem: "系统 A：[科技资源智能推荐平台]",
          bibtex: "@article{placeholder_kg_2025,\n  title={Domain Knowledge Graph Reasoning for Innovation Management},\n  author={Author, E. and Song, W.},\n  journal={Journal Placeholder},\n  year={2025}\n}"
        }
      ]
    },
    {
      id: "quality",
      num: "03",
      shortZh: "可持续运营与质量管理",
      shortEn: "Sustainable Ops",
      zhTitle: "可持续运营与全生命周期质量",
      enTitle: "Sustainable Ops & Lifecycle Quality",
      zhQuestion: "在不确定扰动与双碳约束下，如何量化失效风险并提升供应链韧性？",
      enQuestion: "How to quantify lifecycle failure risks and strengthen supply chain resilience?",
      zhDesc: "[方向简介占位：涵盖数据驱动 FMEA 风险评估、在线评论质量缺陷挖掘、绿色供应链博弈与可持续运营决策。]",
      enDesc: "[Description placeholder: Data-driven FMEA, defect mining, green supply chain game models, and sustainable operations.]",
      tags: ["动态 FMEA", "供应链韧性", "可持续运营"],
      treeNodes: [
        {
          id: "node-qm-1",
          shortZh: "动态 FMEA 评估",
          shortEn: "Dynamic FMEA",
          titleZh: "融合在线评论挖掘的智能产品失效风险评估",
          titleEn: "Failure Mode Risk Assessment via Review Mining",
          venue: "[期刊占位：Reliability Engineering & System Safety / JAMS]",
          abstractZh: "[研究节点详情占位：将非结构化售后反馈文本与传统专家 FMEA 融合，建立考虑多方偏好一致性的动态风险排序模型。]",
          abstractEn: "[Detail placeholder: Integrating online customer feedback mining with dynamic FMEA risk prioritization.]",
          relatedSystemId: "sys-3",
          relatedSystem: "系统 C：[质量风险智能评估工具]",
          bibtex: "@article{placeholder_qm_2025,\n  title={Data-Driven Failure Risk Assessment},\n  author={Author, D. and Song, W.},\n  journal={Journal Placeholder},\n  year={2025}\n}"
        },
        {
          id: "node-qm-2",
          shortZh: "可持续供应链",
          shortEn: "Green Supply Chain",
          titleZh: "双碳约束下制造供应链韧性与低碳协同策略",
          titleEn: "Low-Carbon Supply Chain Resilience & Coordination",
          venue: "[期刊占位：International Journal of Production Economics]",
          abstractZh: "[研究节点详情占位：建立碳排放约束与供应中断扰动下的多主体博弈与契约协调模型，评估可持续运营绩效。]",
          abstractEn: "[Detail placeholder: Game-theoretic coordination models under carbon caps and disruption risks.]",
          relatedSystemId: "sys-3",
          relatedSystem: "系统 C：[质量风险智能评估工具]",
          bibtex: "@article{placeholder_sc_2024,\n  title={Sustainable Supply Chain Resilience Modeling},\n  author={Author, F. and Song, W.},\n  journal={Journal Placeholder},\n  year={2024}\n}"
        }
      ]
    }
  ],

  systems: [
    {
      id: "sys-1",
      zhTitle: "[系统 A 占位：科技资源智能推荐与知识管理平台]",
      enTitle: "[System A: Sci-Tech Resource Recommendation Platform]",
      statusType: "campus",
      statusZh: "校内运行 / 规划中",
      statusEn: "Campus / Planned",
      licenseZh: "内部研发原型",
      licenseEn: "Research Prototype",
      zhDesc: "[系统定位一句话占位：面向科研人员与技术管理者的智能检索与协同推荐软件，支持知识图谱浏览与情境匹配。]",
      enDesc: "[One-line positioning: Intelligent retrieval and recommendation workbench with knowledge graph exploration.]",
      overviewZh: [
        "[软件概述第 1 段占位：阐述跨学科科研人员在检索海量文献、专利、技术专家与仪器设备等科技资源时面临的“信息过载”与“情境失配”管理痛点。]",
        "[软件概述第 2 段占位：说明本平台如何结合学者画像、领域知识图谱与上下文推理，提供可解释的精准推荐与项目协同工作空间，且核心未公开数据留存课题组本地服务器。]"
      ],
      overviewEn: [
        "[Overview Paragraph 1: Addressing information overload and context mismatch in retrieving multi-source sci-tech resources.]",
        "[Overview Paragraph 2: Combining scholar profiling, domain knowledge graphs, and explainable ranking on our standalone server.]"
      ],
      featuresZh: [
        "多维度科研画像建模与动态需求解析",
        "领域知识图谱可视化关联检索与路径解释",
        "情境感知混合推荐算法与排序输出",
        "项目级科研资源收藏、团队批注与协同管理",
        "支持文献 / 专利 / 成果元数据批量导入导出"
      ],
      featuresEn: [
        "Multi-dimensional scholar profiling & query parsing",
        "Interactive domain knowledge graph & path explanation",
        "Context-aware hybrid recommendation engine",
        "Project-level resource bookmarking & team collaboration",
        "Batch import/export for papers, patents, and metadata"
      ],
      tags: ["Docker", "FastAPI / Vue", "知识图谱", "推荐引擎", "科技资源管理"],
      relatedPubIds: ["pub-2"],
      accessMode: "apply",
      accessNoteZh: "当前版本部署于课题组服务器内网环境，校内成员可通过官方 VPN 访问；校外合作单位可联系申请临时演示账号。",
      accessNoteEn: "Deployed on the lab server. Campus members can access via official VPN; external partners may request a trial account.",
      accessUrl: "join.html",
      accessBtnZh: "申请试用与合作咨询",
      accessBtnEn: "Request Trial / Collaboration",
      developerZh: "PSS、可持续运营 课题组",
      developerEn: "PSS & Sustainable Operations Group",
      supportZh: "[科研项目支撑占位：例如国家自然科学基金项目 / 省部级科技计划支撑成果]",
      supportEn: "[Grant Support Placeholder: National / Provincial Research Fund]",
      modulesTableTitleZh: "核心功能模块与决策引擎",
      modulesTableTitleEn: "Core Modules & Decision Engines",
      modulesTable: [
        { name: "ProfileBuilder", inputZh: "学者论文、项目摘要、检索行为", inputEn: "Papers, grants, query logs", descZh: "构建动态研究兴趣画像与能力标签向量", descEn: "Builds dynamic scholar interest profiles" },
        { name: "KGExplorer", inputZh: "技术实体、专利引用、共现关系", inputEn: "Entities, patent citations", descZh: "生成多跳知识路径并支持图谱交互钻取", descEn: "Multi-hop graph reasoning & visual drill-down" },
        { name: "ContextRanker", inputZh: "当前任务情境约束 + 候选池", inputEn: "Task context + candidate pool", descZh: "融合语义与图结构特征输出 Top-N 推荐及理由", descEn: "Ranks Top-N resources with explanation" },
        { name: "WorkspaceSync", inputZh: "团队项目目录、批注文件", inputEn: "Project folders & notes", descZh: "支持组内权限隔离、数据持久化与备份导出", descEn: "Role-based team workspace & export" }
      ],
      showcase: [
        { titleZh: "首页检索与情境推荐工作台", titleEn: "Search & Context Recommender", variant: "graph" },
        { titleZh: "跨领域技术知识图谱钻取视图", titleEn: "Knowledge Graph Drill-down", variant: "graph" },
        { titleZh: "推荐可解释性权重对比面板", titleEn: "Explainability Weight Panel", variant: "dashboard" },
        { titleZh: "项目资源包与协同管理后台", titleEn: "Project Workspace Admin", variant: "matrix" }
      ],
      mockupVariant: "graph"
    },
    {
      id: "sys-2",
      zhTitle: "[系统 B 占位：智能产品服务系统（PSS）模块化配置平台]",
      enTitle: "[System B: Smart PSS Modular Configuration Workbench]",
      statusType: "public",
      statusZh: "对外演示入口占位",
      statusEn: "Public Demo Slot",
      licenseZh: "演示版 / 开源核心",
      licenseEn: "Public Demo / Open Core",
      zhDesc: "[系统定位一句话占位：支持制造企业输入客户需求权重与约束条件，自动计算最优产品—服务组合方案并评估成本效益。]",
      enDesc: "[One-line positioning: Interactive configuration optimizer balancing customization and service cost.]",
      overviewZh: [
        "[软件概述第 1 段占位：针对高端装备制造企业由“卖产品”向“提供全生命周期产品服务包”转型过程中，面临的方案配置维度爆炸、成本收益难权衡等痛点。]",
        "[软件概述第 2 段占位：内置需求权重解析、模块相容性约束校验与多目标运筹优化求解器，无需复杂编程即可在网页端快速对比不同 PSS 组合的帕累托最优方案。]"
      ],
      overviewEn: [
        "[Overview Paragraph 1: Tackling combinatorial complexity and cost-value trade-offs in manufacturing servitization.]",
        "[Overview Paragraph 2: Built-in requirement weighting, compatibility checks, and multi-objective Pareto optimization.]"
      ],
      featuresZh: [
        "客户模糊需求输入与层次化权重交互调节",
        "物理产品模块与全生命周期服务模块协同约束校验",
        "多目标运筹优化求解与帕累托前沿可视化对比",
        "服务方案成本估算、交付周期预览与清单导出",
        "支持历史典型行业配置模板复用与版本留痕"
      ],
      featuresEn: [
        "Interactive fuzzy requirement weighting",
        "Product-service module compatibility validation",
        "Multi-objective Pareto optimization visualization",
        "Lifecycle cost estimation & Bill-of-Service export",
        "Industry template reuse & configuration versioning"
      ],
      tags: ["Python Solver", "OpenResty", "运筹配置", "决策看板", "服务型制造"],
      relatedPubIds: ["pub-1", "pub-4"],
      accessMode: "command",
      accessNoteZh: "支持通过网页端在线演示体验，或使用 Docker Compose 在本地/团队服务器一键拉起运行：",
      accessNoteEn: "Available via web demo or self-hosted via Docker Compose:",
      commandText: "git clone https://github.com/org-placeholder/pss-config-workbench.git\ncd pss-config-workbench && docker compose up -d",
      accessUrl: "join.html",
      accessBtnZh: "访问演示入口 [占位]",
      accessBtnEn: "Open Demo [Slot]",
      developerZh: "PSS、可持续运营 课题组",
      developerEn: "PSS & Sustainable Operations Group",
      supportZh: "[科研项目支撑占位：如重点科研项目与发明专利成果转化原型]",
      supportEn: "[Grant & Patent Support Placeholder]",
      modulesTableTitleZh: "核心求解与配置模块",
      modulesTableTitleEn: "Core Optimization & Configuration Modules",
      modulesTable: [
        { name: "FuzzyWeighting", inputZh: "客户模糊评价、业务场景偏好", inputEn: "Fuzzy customer preferences", descZh: "计算需求指标综合权重与敏感度区间", descEn: "Computes requirement weights & sensitivity" },
        { name: "RuleValidator", inputZh: "模块BOM、服务SLA约束规则", inputEn: "Module BOM & SLA rules", descZh: "自动排查冲突模块组合，确保方案工程可行", descEn: "Validates engineering & service compatibility" },
        { name: "ParetoSolver", inputZh: "满意度、全周期成本、碳排目标", inputEn: "Satisfaction, cost, carbon", descZh: "求解多目标优化前沿并生成备选方案集", descEn: "Generates Pareto-optimal PSS bundles" },
        { name: "BOSExporter", inputZh: "选定最优配置方案", inputEn: "Selected PSS bundle", descZh: "一键导出结构化产品服务清单与报价测算表", descEn: "Exports Bill-of-Service & cost report" }
      ],
      showcase: [
        { titleZh: "客户需求权重调节与约束面板", titleEn: "Requirement Weighting UI", variant: "dashboard" },
        { titleZh: "多目标帕累托前沿交互对比图", titleEn: "Pareto Frontier Comparison", variant: "dashboard" },
        { titleZh: "模块依赖关系图谱校验视图", titleEn: "Module Dependency Graph", variant: "graph" },
        { titleZh: "服务包成本与风险矩阵总览", titleEn: "Cost & Risk Summary", variant: "matrix" }
      ],
      mockupVariant: "dashboard"
    },
    {
      id: "sys-3",
      zhTitle: "[系统 C 占位：基于文本挖掘的质量与失效风险评估工具]",
      enTitle: "[System C: Data-Driven Quality & FMEA Risk Tool]",
      statusType: "campus",
      statusZh: "校内测试验证中",
      statusEn: "Internal Beta",
      licenseZh: "内部测试版",
      licenseEn: "Internal Beta",
      zhDesc: "[系统定位一句话占位：面向产品全生命周期售后评价与维修工单文本，自动抽取故障模式并计算动态风险优先级。]",
      enDesc: "[One-line positioning: Automated defect extraction and dynamic risk prioritization from lifecycle text.]",
      overviewZh: [
        "[软件概述第 1 段占位：传统 FMEA 风险评估高度依赖专家主观打分且难以覆盖大规模用户售后反馈，导致潜在质量隐患响应滞后。]",
        "[软件概述第 2 段占位：本工具融合非结构化文本挖掘、情感强度量化与多属性群决策模型，实现故障模式自动识别与动态风险矩阵排序。]"
      ],
      overviewEn: [
        "[Overview Paragraph 1: Traditional FMEA relies heavily on manual expert scoring and misses large-scale user feedback.]",
        "[Overview Paragraph 2: Combines NLP defect mining, sentiment scoring, and group decision ranking into a dynamic FMEA matrix.]"
      ],
      featuresZh: [
        "海量用户评论、客服工单与维修日志批量清洗导入",
        "领域高频故障模式自动抽取、聚类与同义归并",
        "考虑多方偏好一致性的动态 FMEA 风险优先级排序",
        "交互式高危失效热力风险矩阵与趋势预警看板"
      ],
      featuresEn: [
        "Batch ingestion & cleaning of user reviews and service logs",
        "Automated failure mode extraction and clustering",
        "Dynamic FMEA risk prioritization with group consensus",
        "Interactive risk heatmap matrix and early-warning trends"
      ],
      tags: ["NLP", "FMEA", "风险矩阵", "质量分析", "生命周期管理"],
      relatedPubIds: ["pub-3"],
      accessMode: "apply",
      accessNoteZh: "目前处于校内实测验证阶段，支持校内授权成员及合作研究团队申请离线/内网测试数据包接入。",
      accessNoteEn: "Currently in internal validation. Authorized members and partners may request pilot dataset testing.",
      accessUrl: "join.html",
      accessBtnZh: "联系申请测试试用",
      accessBtnEn: "Request Beta Access",
      developerZh: "PSS、可持续运营 课题组",
      developerEn: "PSS & Sustainable Operations Group",
      supportZh: "[科研项目支撑占位：质量工程与可靠度评估相关课题成果]",
      supportEn: "[Quality Engineering Research Support Placeholder]",
      modulesTableTitleZh: "文本挖掘与风险评估流水线",
      modulesTableTitleEn: "Text Mining & Risk Assessment Pipeline",
      modulesTable: [
        { name: "TextIngestor", inputZh: "CSV/Excel 评论与售后工单", inputEn: "CSV/Excel reviews & logs", descZh: "去重、分词与领域停用词过滤预处理", descEn: "Cleaning, tokenization & domain filtering" },
        { name: "FailureMiner", inputZh: "清洗后文本语料", inputEn: "Cleaned text corpus", descZh: "抽取“部件—故障模式—负面情感”三元组", descEn: "Extracts component-failure-sentiment triples" },
        { name: "DynamicFMEA", inputZh: "频次分布 + 专家严重度权重", inputEn: "Frequency + expert severity", descZh: "融合客观频次与主观风险偏好计算动态 RPN", descEn: "Computes dynamic RPN scores" },
        { name: "MatrixViewer", inputZh: "风险排序结果", inputEn: "Prioritized risk list", descZh: "生成 2D 风险矩阵图并输出改进优先级建议", descEn: "Renders interactive 2D risk heatmap" }
      ],
      showcase: [
        { titleZh: "动态 FMEA 二维风险热力矩阵", titleEn: "Dynamic FMEA Heatmap", variant: "matrix" },
        { titleZh: "售后故障模式聚类与趋势看板", titleEn: "Defect Trend Dashboard", variant: "dashboard" },
        { titleZh: "故障部件关联图谱溯源视图", titleEn: "Component Failure Graph", variant: "graph" },
        { titleZh: "批处理数据清洗与导入界面", titleEn: "Batch Data Ingestion UI", variant: "matrix" }
      ],
      mockupVariant: "matrix"
    },
    {
      id: "sys-4",
      zhTitle: "[系统 D 占位：其余科研系统扩展模板槽位（5–10 套）]",
      enTitle: "[System D: Extensible Research System Slots (5–10 Apps)]",
      statusType: "dev",
      statusZh: "待补充接入",
      statusEn: "Slot Reserved",
      licenseZh: "标准化扩展槽位",
      licenseEn: "Template Slot",
      zhDesc: "[预留说明占位：工作站规划承载 5–10 个科研网站与软件系统。后续每完成一个系统验收，只需在 site-data.js 新增一条配置即可自动生成全套详情页。]",
      enDesc: "[Reserved slot: Add a new object in site-data.js to automatically generate a full software detail page.]",
      overviewZh: [
        "[模板复用说明 1：本详情页通过 URL 参数（如 system-detail.html?id=sys-4）动态读取数据，无需为每套软件重复编写 HTML 页面。]",
        "[模板复用说明 2：后续填写真实内容时，只需把示例截图放入 assets/images/，并在配置中填入真实网址、文档链接与关联论文 ID 即可。]"
      ],
      overviewEn: [
        "[Template Guide 1: Powered by URL params (system-detail.html?id=...), avoiding duplicate HTML files.]",
        "[Template Guide 2: Drop real screenshots into assets/images/ and update site-data.js when ready.]"
      ],
      featuresZh: [
        "单数据文件驱动，新增系统自动生成列表卡片与详情页",
        "支持切换“开源安装命令”或“校内/扫码申请”两种获取卡片",
        "支持绑定站内相关论文 ID 并直达 BibTeX 引用",
        "支持 4 张界面/效果对比大图点击放大灯箱展示"
      ],
      featuresEn: [
        "Data-driven: auto-generates list card & full detail page",
        "Supports both CLI install card & application/QR card",
        "Links directly to related publications & BibTeX modal",
        "2x2 Showcase gallery with lightbox zoom"
      ],
      tags: ["可扩展模板", "统一入口", "OpenResty", "Docker Compose"],
      relatedPubIds: ["pub-1", "pub-2"],
      accessMode: "apply",
      accessNoteZh: "预留接入说明：待新系统通过工作站部署验收后，在此更新正式访问入口或开源仓库地址。",
      accessNoteEn: "Reserved access note: Update with live URL or GitHub repo upon system acceptance.",
      accessUrl: "systems.html",
      accessBtnZh: "返回全部科研软件",
      accessBtnEn: "Back to All Systems",
      developerZh: "PSS、可持续运营 课题组",
      developerEn: "PSS & Sustainable Operations Group",
      supportZh: "[项目与获奖支撑预留位]",
      supportEn: "[Grant / Award Placeholder]",
      modulesTableTitleZh: "标准部署与接入清单（模板占位）",
      modulesTableTitleEn: "Standard Deployment Checklist",
      modulesTable: [
        { name: "FrontendUI", inputZh: "用户浏览器访问请求", inputEn: "Browser requests", descZh: "统一响应式 Web 界面与静态资源托管", descEn: "Responsive web interface" },
        { name: "BackendAPI", inputZh: "JSON/文件业务载荷", inputEn: "JSON/File payloads", descZh: "核心计算接口与权限校验服务", descEn: "Core solver & auth API" },
        { name: "ReverseProxy", inputZh: "HTTPS 443 入口流量", inputEn: "HTTPS 443 traffic", descZh: "由工作站 OpenResty 按域名分发至容器内网口", descEn: "Routed via OpenResty" }
      ],
      showcase: [
        { titleZh: "主工作台概览截图槽位 01", titleEn: "Workspace View Slot 01", variant: "dashboard" },
        { titleZh: "关联分析图谱截图槽位 02", titleEn: "Graph View Slot 02", variant: "graph" },
        { titleZh: "风险/评价结果截图槽位 03", titleEn: "Matrix View Slot 03", variant: "matrix" },
        { titleZh: "导出与配置页截图槽位 04", titleEn: "Export View Slot 04", variant: "pipeline" }
      ],
      mockupVariant: "pipeline"
    }
  ],

  /* 新增：开源数据集、基准算例与实验代码库（借鉴 WHU-CVEO & LAMDA） */
  datasets: [
    {
      id: "ds-1",
      zhTitle: "[数据集 01：SmartPSS-Bench 智能产品服务配置基准算例集]",
      enTitle: "[Dataset 01: SmartPSS-Bench Configuration Instances]",
      typeZh: "基准算例 / Python 脚本",
      typeEn: "Benchmark / Code",
      size: "JSON / CSV · [XX MB]",
      license: "CC BY 4.0 [占位]",
      zhDesc: "[简介占位：包含多规模产品模块 BOM、服务 SLA 约束与客户模糊需求权重测试算例，用于验证 PSS 配置优化算法性能。]",
      enDesc: "[Summary placeholder: Multi-scale modular BOM, service SLA constraints, and fuzzy demand instances.]",
      relatedPub: "pub-1"
    },
    {
      id: "ds-2",
      zhTitle: "[数据集 02：SciTech-KG-Sample 脱敏科技资源知识图谱样例库]",
      enTitle: "[Dataset 02: SciTech-KG-Sample Anonymized Graph]",
      typeZh: "知识图谱 / RDF·JSON",
      typeEn: "Knowledge Graph",
      size: "JSON-LD · [XX MB]",
      license: "MIT / 学术申请 [占位]",
      zhDesc: "[简介占位：涵盖脱敏学者能力标签、专利关键词共现与技术应用场景实体关系，支持推荐算法复现对比。]",
      enDesc: "[Summary placeholder: Anonymized scholar tags, patent co-occurrence, and scenario entities.]",
      relatedPub: "pub-2"
    },
    {
      id: "ds-3",
      zhTitle: "[数据集 03：Lifecycle-Review-FMEA 脱敏售后评论与失效模式语料]",
      enTitle: "[Dataset 03: Lifecycle-Review-FMEA Corpus]",
      typeZh: "标注语料 / NLP",
      typeEn: "Annotated Corpus",
      size: "CSV · [XX MB]",
      license: "学术使用协议 [占位]",
      zhDesc: "[简介占位：经过人工校核与彻底脱敏的产品故障模式—部件—情感极性标注语料集，用于质量风险挖掘基准评测。]",
      enDesc: "[Summary placeholder: Anonymized component-failure-sentiment corpus for quality risk mining.]",
      relatedPub: "pub-3"
    }
  ],

  /* 新增：资助科研项目列表（用于 research.html#projects 与成员关联） */
  projects: [
    {
      id: "prj-1",
      levelZh: "国家级项目 [占位]",
      levelEn: "National Grant [Placeholder]",
      period: "2024 – 2027",
      statusZh: "在研",
      statusEn: "Ongoing",
      zhTitle: "[国家自然科学基金面上/重点项目占位：数据驱动的智能产品服务系统自适应配置与协同运营机制研究]",
      enTitle: "[NSFC Grant Placeholder: Data-Driven Adaptive Configuration & Collaborative Operations for Smart PSS]",
      code: "项目批准号：[7XXXXXXX 占位]",
      roleZh: "主持",
      roleEn: "PI"
    },
    {
      id: "prj-2",
      levelZh: "省部级 / 专项课题 [占位]",
      levelEn: "Provincial / Special Grant",
      period: "2023 – 2026",
      statusZh: "在研",
      statusEn: "Ongoing",
      zhTitle: "[省部级科技计划占位：面向多源科技资源协同的智能知识推荐关键技术与平台研发]",
      enTitle: "[Provincial Project Placeholder: Context-Aware Knowledge Recommendation for Sci-Tech Resources]",
      code: "项目编号：[XXXXXX 占位]",
      roleZh: "主持 / 核心参与",
      roleEn: "PI / Co-PI"
    },
    {
      id: "prj-3",
      levelZh: "企业横向合作 [占位]",
      levelEn: "Industry Project [Placeholder]",
      period: "2025 – 2026",
      statusZh: "在研",
      statusEn: "Ongoing",
      zhTitle: "[制造企业横向课题占位：高端装备全生命周期售后质量风险评估与可持续服务供应链优化]",
      enTitle: "[Industry Collaboration Placeholder: Lifecycle Quality Risk & Sustainable Service Supply Chain]",
      code: "合作单位：[制造龙头企业占位]",
      roleZh: "项目负责",
      roleEn: "Lead"
    }
  ],

  /* 新增：可折叠“科技奖励、专利软著与学生竞赛”清单（借鉴 WHU-CVEO） */
  honors: [
    { year: "2026", typeZh: "学术荣誉", typeEn: "Honor", titleZh: "[导师/团队学术荣誉占位，如爱思唯尔中国高被引学者 / 全球前2%科学家等]", titleEn: "[Academic Honor Placeholder: Highly Cited Researcher / Top 2% Scientist]" },
    { year: "2025", typeZh: "省部级奖励", typeEn: "Award", titleZh: "[省部级科技进步奖 / 管理科学优秀成果奖占位]", titleEn: "[Provincial Science & Management Award Placeholder]" },
    { year: "2025", typeZh: "学生竞赛", typeEn: "Competition", titleZh: "[研究生工业工程应用竞赛 / 数学建模 / 运筹优化大赛国家级奖项占位]", titleEn: "[National Graduate IE / OR Competition Award Placeholder]" },
    { year: "2024", typeZh: "优秀论文", typeEn: "Best Paper", titleZh: "[国际/国内管理科学与工程学术年会最佳论文奖 / 优秀研究生论文占位]", titleEn: "[Conference Best Paper / Outstanding Thesis Award Placeholder]" }
  ],

  /* 成果库：支持期刊/会议/专利/软著分类、作者联动筛选、Teaser缩略图 */
  publications: [
    {
      id: "pub-1",
      pubType: "journal",
      pubTypeZh: "期刊论文",
      pubTypeEn: "Journal",
      year: "2026",
      theme: "pss",
      themeLabelZh: "智能产品服务系统",
      themeLabelEn: "Smart PSS",
      tier: "UTD24 / ABS 4* [占位]",
      featured: true,
      teaserVariant: "dashboard",
      authorNames: ["[成员姓名 01]", "[宋文燕 教授]"],
      authorTag: "通讯作者",
      title: "[论文标题占位 1：Data-Driven Modular Configuration for Smart Product-Service Systems under Uncertainty]",
      authors: "[成员姓名 01] (博士生), [合作者], [宋文燕 教授*]",
      venue: "[期刊名称占位，如 Journal of the Academy of Marketing Science / IJOPM], 2026",
      bibtex: "@article{song2026placeholder1,\n  title={Data-Driven Modular Configuration for Smart Product-Service Systems},\n  author={First, Author and Song, Wenyan},\n  journal={Journal Placeholder},\n  year={2026}\n}"
    },
    {
      id: "pub-2",
      pubType: "journal",
      pubTypeZh: "期刊论文",
      pubTypeEn: "Journal",
      year: "2025",
      theme: "knowledge",
      themeLabelZh: "知识工程与推荐",
      themeLabelEn: "Knowledge & Rec",
      tier: "SCI 一区 / 管理权威 [占位]",
      featured: true,
      teaserVariant: "graph",
      authorNames: ["[成员姓名 02]", "[宋文燕 教授]"],
      authorTag: "博士生一作",
      title: "[论文标题占位 2：Context-Aware Scientific Resource Recommendation Using Heterogeneous Knowledge Graphs]",
      authors: "[成员姓名 02] (博士生), [宋文燕 教授*], [合作学者]",
      venue: "[期刊名称占位，如 International Journal of Production Research / 系统工程理论与实践], 2025",
      bibtex: "@article{song2025placeholder2,\n  title={Context-Aware Scientific Resource Recommendation},\n  author={Student, Name and Song, Wenyan},\n  journal={Journal Placeholder},\n  year={2025}\n}"
    },
    {
      id: "pub-3",
      pubType: "journal",
      pubTypeZh: "期刊论文",
      pubTypeEn: "Journal",
      year: "2025",
      theme: "quality",
      themeLabelZh: "可持续与质量管理",
      themeLabelEn: "Quality & Sustainability",
      tier: "SCI 一区 [占位]",
      featured: false,
      teaserVariant: "matrix",
      authorNames: ["[成员姓名 03]", "[宋文燕 教授]"],
      authorTag: "硕士生一作",
      title: "[论文标题占位 3：Lifecycle Failure Risk Prioritization Based on Online Review Mining and User Profiling]",
      authors: "[成员姓名 03] (硕士生), [宋文燕 教授*]",
      venue: "[期刊名称占位，如 Reliability Engineering & System Safety], 2025",
      bibtex: "@article{song2025placeholder3,\n  title={Lifecycle Failure Risk Prioritization via Review Mining},\n  author={Master, Name and Song, Wenyan},\n  journal={Journal Placeholder},\n  year={2025}\n}"
    },
    {
      id: "pub-4",
      pubType: "conference",
      pubTypeZh: "会议论文",
      pubTypeEn: "Conference",
      year: "2025",
      theme: "quality",
      themeLabelZh: "可持续与质量管理",
      themeLabelEn: "Quality & Sustainability",
      tier: "国际顶会 [占位]",
      featured: false,
      teaserVariant: "matrix",
      authorNames: ["[成员姓名 04]", "[宋文燕 教授]"],
      authorTag: "口头报告",
      title: "[会议论文占位 4：Low-Carbon Supply Chain Resilience Modeling under Multi-Tier Disruptions]",
      authors: "[成员姓名 04] (硕士生), [宋文燕 教授*]",
      venue: "[会议名称占位，如 INFORMS Annual Meeting / POMS / 中国系统工程学会年会], 2025",
      bibtex: "@inproceedings{song2025conf4,\n  title={Low-Carbon Supply Chain Resilience Modeling},\n  author={Student, Name and Song, Wenyan},\n  booktitle={Proceedings Placeholder},\n  year={2025}\n}"
    },
    {
      id: "pub-5",
      pubType: "patent",
      pubTypeZh: "发明专利",
      pubTypeEn: "Patent",
      year: "2024",
      theme: "pss",
      themeLabelZh: "智能产品服务系统",
      themeLabelEn: "Smart PSS",
      tier: "授权发明专利 [占位]",
      featured: false,
      teaserVariant: "dashboard",
      authorNames: ["[成员姓名 01]", "[宋文燕 教授]"],
      authorTag: "已授权",
      title: "[发明专利占位 5：一种基于多源需求融合的产品服务自适应配置方法及系统]",
      authors: "[宋文燕 教授], [成员姓名 01] 等",
      venue: "中国国家发明专利授权号：[ZL2024XXXXXXXX.X 占位], 2024",
      bibtex: "@misc{patent2024placeholder5,\n  title={Adaptive Configuration Method for Product-Service Systems},\n  author={Inventors Placeholder},\n  year={2024},\n  note={China Invention Patent Placeholder}\n}"
    },
    {
      id: "pub-6",
      pubType: "software_cr",
      pubTypeZh: "软件著作权",
      pubTypeEn: "Software CR",
      year: "2025",
      theme: "knowledge",
      themeLabelZh: "知识工程与推荐",
      themeLabelEn: "Knowledge & Rec",
      tier: "国家软著 [占位]",
      featured: false,
      teaserVariant: "graph",
      authorNames: ["[成员姓名 02]", "[宋文燕 教授]"],
      authorTag: "软著登记",
      title: "[软件著作权占位 6：面向科研协同的科技资源情境推荐系统 V1.0]",
      authors: "[成员姓名 02], [宋文燕 教授] 等",
      venue: "国家版权局软件著作权登记号：[2025SRXXXXXXX 占位], 2025",
      bibtex: "@misc{softcr2025placeholder6,\n  title={Context-Aware Sci-Tech Resource Recommendation System V1.0},\n  author={Developers Placeholder},\n  year={2025},\n  note={Software Copyright Placeholder}\n}"
    }
  ],

  people: {
    pi: {
      nameZh: "[课题组负责人姓名占位（如：宋文燕 教授）]",
      nameEn: "[PI Name Placeholder (e.g., Prof. Wenyan Song)]",
      titleZh: "[职称与博/硕导身份占位 · 个人学术荣誉标签占位]",
      titleEn: "[Professor & PhD Supervisor Placeholder]",
      bioZh: "[负责人简明学术履历占位：研究方向、学术兼职与代表性成果概况，建议 120 字以内，保持精炼客观。]",
      bioEn: "[PI brief biography placeholder: academic background, research interests, editorial/committee service.]",
      email: "pi-email@[lab-domain-placeholder].org"
    },
    members: [
      {
        id: "m-1",
        roleZh: "博士生占位",
        roleEn: "PhD Candidate",
        name: "[成员姓名 01]",
        year: "2023 级",
        topicZh: "智能 PSS 模块化配置与需求挖掘",
        topicEn: "Smart PSS Configuration & Mining",
        bioZh: "[成员简介占位：关注制造服务化需求建模、多目标运筹优化及系统 B 原型架构开发。]",
        bioEn: "[Bio placeholder: Focuses on PSS requirement modeling, multi-objective optimization, and System B.]",
        linkedSystemId: "sys-2",
        email: "member01@[lab-domain-placeholder].org"
      },
      {
        id: "m-2",
        roleZh: "博士生占位",
        roleEn: "PhD Candidate",
        name: "[成员姓名 02]",
        year: "2024 级",
        topicZh: "领域知识图谱与科技资源推荐",
        topicEn: "Knowledge Graph & Resource Rec",
        bioZh: "[成员简介占位：主攻异构图神经网络推荐算法、科技资源语义对齐与系统 A 研发维护。]",
        bioEn: "[Bio placeholder: Focuses on heterogeneous graph recommendation and System A engineering.]",
        linkedSystemId: "sys-1",
        email: "member02@[lab-domain-placeholder].org"
      },
      {
        id: "m-3",
        roleZh: "硕士生占位",
        roleEn: "Master Student",
        name: "[成员姓名 03]",
        year: "2024 级",
        topicZh: "文本挖掘与动态 FMEA 质量评估",
        topicEn: "Text Mining & Dynamic FMEA",
        bioZh: "[成员简介占位：研究基于在线评论挖掘的失效风险排序方法，参与系统 C 测试开发。]",
        bioEn: "[Bio placeholder: Focuses on review-driven FMEA risk ranking and System C validation.]",
        linkedSystemId: "sys-3",
        email: "member03@[lab-domain-placeholder].org"
      },
      {
        id: "m-4",
        roleZh: "硕士生占位",
        roleEn: "Master Student",
        name: "[成员姓名 04]",
        year: "2025 级",
        topicZh: "可持续供应链韧性与低碳运营",
        topicEn: "Sustainable Supply Chain Resilience",
        bioZh: "[成员简介占位：研究双碳目标下的多层级供应链中断传播与博弈协调机制。]",
        bioEn: "[Bio placeholder: Focuses on low-carbon supply chain disruption propagation and coordination.]",
        linkedSystemId: "sys-3",
        email: "member04@[lab-domain-placeholder].org"
      }
    ],
    placements: [
      { zhTitle: "高校与科研院所", enTitle: "Academia & Institutes", items: "[占位：国内外高校教职、博士后、国家级科研院所]" },
      { zhTitle: "央企与制造龙头", enTitle: "Aerospace & Manufacturing", items: "[占位：高端装备制造企业、研究总院运筹与管理岗]" },
      { zhTitle: "头部互联网与科技", enTitle: "Tech & Internet Firms", items: "[占位：算法工程师、运筹优化、数据科学、产品经理岗]" },
      { zhTitle: "深造与联合培养", enTitle: "Further Study", items: "[占位：海内外知名高校联合培养博士/博士后深造]" }
    ]
  }
};
