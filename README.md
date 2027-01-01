# 北航 RODI 课题组（韧性运营与智能决策课题组）官网

- **所属单位**：北京航空航天大学经济管理学院
- **英文名称**：Beihang RODI Research Group (Resilient Operations & Decision Intelligence)
- **技术架构**：纯静态 HTML + CSS + JS，单套网址支持一键实时中英文切换（并支持 `?lang=en` 直达英文视图）

---

## 目录结构

```text
├── index.html          # 课题组主页（非对称编辑排版 + 动态知识图谱）
├── research.html       # 核心研究方向、交互图谱、国家级项目与国际合作
├── agents.html         # 工业决策智能体系统总览（支持任意扩展数量）
├── agent.html          # 智能体详情页（?id=chainmind | fmea | mas-aps）
├── publications.html   # 论文、专著与授权专利多维检索与 BibTeX 导出
├── paper.html          # 单篇代表作与专著深度解读页（?id=<slug>）
├── songwenyan.html     # 宋文燕教授个人学术主页
├── collaboration.html  # 企业合作路径、专项咨询与高管课程
├── join.html           # 博士后、博硕研究生、访问学者与本科科研助理招募
├── news.html           # 实验室动态归档
├── data/
│   └── lab-content.js  # 全站唯一数据配置文件（核心维护入口）
├── css/style.css       # 全局样式系统
├── js/
│   ├── main.js         # 导航、页脚、中英切换、弹窗与表单
│   └── graph.js        # 交互式动效科研知识图谱引擎
└── assets/images/      # 视觉素材目录
```

---

## 日常内容更新维护指南（无需改动任何 HTML 代码）

全站所有论文、专利、项目、智能体与新闻均集中存放在 **`data/lab-content.js`**。后续维护无需任何构建工具，可直接在本地编辑推送，或直接在 GitHub 网页端打开 `data/lab-content.js` 点击右上角铅笔图标（Edit）在线修改并 Commit：

1. **新增一篇论文 / 专著**：
   - 在 `data/lab-content.js` 的 `publications` 数组顶部复制粘贴一条对象，填写 `id`、`direction`（`"resilience"` / `"smart-pss"` / `"quality-risk"`）、`title`、`authors`、`journal`、`findingsZh/En`、`agentId`、`bibtex`。
   - **自动联动**：提交后，成果检索库、单篇论文深度解读页（`paper.html?id=<新id>`）以及**首页与研究页的动态知识图谱节点及连线**全部自动生成，无需手动改图谱或新建 HTML 文件。
2. **新增一项国家发明专利 / 科研项目**：
   - 在 `patents` 或 `grants` 数组顶部追加一条记录并指定 `direction`，成果库、项目表与知识图谱自动同步更新。
3. **新增一条课题组新闻**：
   - 在 `news` 数组顶部追加一条记录，首页动态栏与新闻归档页自动置顶展示。
4. **更新顶栏核心指标（如引用量、H 指数、论文总数）**：
   - 修改 `kpis` 数组中的对应数字与日期标注即可全站同步。
5. **避免浏览器缓存提示**：
   - 如修改了 `css/style.css`、`js/main.js` 或 `data/lab-content.js` 希望老访客立即生效，可在各 HTML 中将 `?v=6.0` 批量递增为 `?v=6.1` 后提交推送。
