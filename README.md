# 小龙虾 Agent 群展示页

这是一个用于申请材料和线上演示的静态项目，展示“个人 Agent / 公司项目自动化工作台”的多 Agent 协作流程、运行日志、影响力指标和 04 申请文案。

## 本地预览

直接打开 `index.html` 即可，或使用任意静态服务器：

```bash
cd agent-proof-showcase
npx serve .
```

## 部署

- GitHub Pages：把本目录提交到仓库，Pages 指向该目录或仓库根目录。
- Vercel / Netlify：导入仓库，构建命令留空，输出目录填 `agent-proof-showcase`。
- 宝塔 / Nginx：上传本目录下的 `index.html`、`styles.css`、`app.js`。

## 申请 04 文案

```text
我正在构建“小龙虾 Agent 群”，它是一个面向个人效率和公司项目交付的 AI Agent 自动化中枢。项目解决的核心痛点是：日常开发、运营复盘和跨平台数据处理依赖大量重复人工操作，信息散落在代码仓库、浏览器后台、飞书文档/表格和终端日志中，导致交付慢、复盘难、异常定位成本高。我用 Codex、Claude Code、Hermes Agent 等工具搭建了多 Agent 协作流程：Planner 先把需求拆成可执行任务，Coder 生成脚本和页面，Browser Agent 负责登录后台、采集与回放验证，QA Agent 检查数据一致性和边界情况，Reporter Agent 自动生成飞书式复盘表、运行日志和项目报告。当前已经落地到电商/营销自动化场景，例如多店铺短信营销记录导出、清洗、生成复盘 Excel/HTML 大盘，并沉淀为可重复运行的工作流。该项目包含长链推理、多 Agent 并行协作、人工确认节点和结果回写，目标是把个人 Agent 能力扩展成公司项目的稳定交付基础设施。
```
