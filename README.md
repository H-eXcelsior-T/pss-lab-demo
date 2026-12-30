# 产业链韧性与智能服务实验室官网工程（Static Bilingual Build）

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
