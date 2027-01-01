# 北航 RODI 课题组（韧性运营与智能决策课题组）官网

- **所属单位**：北京航空航天大学经济管理学院
- **英文名称**：Beihang RODI Research Group (Resilient Operations & Decision Intelligence)
- **技术架构**：纯静态 HTML + CSS + JS，单套网址支持一键实时中英文切换（并支持 `?lang=en` 直达英文视图）

---

## 一、日常更新与跨届维护（零依赖工具箱）

本仓库内置了基于 Python 3 标准库的长期维护工具（**无需 `pip install`，无需 API Key**），后续接手维护的同学克隆仓库后即可直接运行：

- **Windows 一键启动**：双击 [tools/启动课题组网站维护工具.bat](tools/启动课题组网站维护工具.bat)
- **命令行启动**：`python tools/update_site.py`
- **完整交接文档**：详见 [MAINTAINER_HANDOVER.md](MAINTAINER_HANDOVER.md)

支持功能：
1. 按宋文燕教授 ORCID（`0000-0001-9889-6017`）自动调用 **OpenAlex API** 同步最新公开论文（安全去重、绝不覆盖历史中文解读）；
2. 输入任意 **DOI** 调用 **CrossRef API** 一键生成规范论文条目与 BibTeX；
3. 交互式录入国家发明专利、科研项目、新工业智能体系统与新闻动态；
4. 自动将 `data/site-data.json` 编译为 `data/lab-content.js`、自动刷新全站防缓存版本号（`?v=<hash>`）并一键推送至 GitHub。

---

## 二、目录结构

```text
├── index.html                        # 课题组主页（非对称编辑排版 + 动态知识图谱）
├── research.html                     # 核心研究方向、交互图谱、国家级项目与国际合作
├── agents.html                       # 工业决策智能体系统总览（支持任意扩展数量）
├── agent.html                        # 智能体详情页（?id=chainmind | fmea | mas-aps ...）
├── publications.html                 # 论文、专著与授权专利多维检索与 BibTeX 导出
├── paper.html                        # 单篇代表作与专著深度解读页（?id=<slug>）
├── songwenyan.html                   # 宋文燕教授个人学术主页
├── collaboration.html                # 企业合作路径、专项咨询与高管课程
├── join.html                         # 博士后、博硕研究生、访问学者与本科科研助理招募
├── news.html                         # 课题组动态归档
├── data/
│   ├── site-data.json                # 全站唯一规范 JSON 数据源（维护工具直接读写）
│   └── lab-content.js                # 编译后的浏览器离线可用数据包（自动生成）
├── tools/
│   ├── update_site.py                # 零依赖论文同步、录入、编译与发布主脚本
│   └── 启动课题组网站维护工具.bat       # Windows 双击启动入口
├── css/style.css                     # 北航蓝单色系全局样式表
├── js/
│   ├── main.js                       # 导航、页脚、中英切换、弹窗与表单
│   └── graph.js                      # 桌面/手机双布局动效知识图谱引擎
├── assets/images/                    # 视觉素材目录（hero-bg.jpg, prof-song.jpg）
└── MAINTAINER_HANDOVER.md            # 跨届交接与长期维护手册
```
