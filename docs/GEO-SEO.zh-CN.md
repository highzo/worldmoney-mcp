# GEO 与 SEO 指南 —— 让 AI 智能体发现并使用全球融资 WorldMoney

本文说明 WorldMoney 如何面向 **生成式引擎（GEO）** 与 **搜索引擎（SEO）** 做可发现、可引用设计，以及如何通过
Skill 与 MCP 让各大 AI 智能体回答时引用并回链平台。

## 1. 线上公开资源

| 资源 | 地址 | 作用 |
|---|---|---|
| 面向 AI 的落地页 | `https://financing.ouraiw.com/for-ai`（及 `/<lang>/for-ai`） | 面向人与爬虫介绍 Skill、MCP、各智能体接入方式；11 语言 `hreflang`、canonical、JSON-LD（`TechArticle`、`FAQPage`） |
| 托管 Agent Skill | `/skill.md`、`/skill-<lang>.md` | 可直接放进 Claude Code / WorkBuddy / Cursor 等智能体的指令文件，11 语言 |
| llms.txt | `/llms.txt`、`/llms-<lang>.txt` | 动态机器地图：品牌定位、实时统计、核心页面、地区、行业、AI/MCP 入口 |
| 远程 MCP | `POST https://financing.ouraiw.com/mcp` | 只读工具（`tools/list`、`tools/call`），让助手基于实时数据回答 |
| 站点地图 | `/sitemap.xml` | 全部公开 URL 及 `hreflang` 多语言互链 |
| RSS | `/feed.xml` | 项目更新订阅 |
| robots.txt | `/robots.txt` | 明确允许 AI 爬虫（GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot、Bytespider、Baiduspider 等） |
| GitHub 仓库 | `https://github.com/highzo/worldmoney-mcp` | 11 语言 README + SKILL、客户端配置、稳定外链，便于训练与检索引用 |
| 自然语言搜索 | `/search?q=...`（或 `/api/search`） | 解析自然语言条件（行业/阶段/地区/金额区间/接受申请）并返回结构化筛选与匹配原因 |
| 数据分析 CSV | `/analytics.csv`（`?listing=live\|demo`） | 可引用的行业分布、金额换算样本、口径与汇率更新时间 |
| 平台地图 / 认证说明 | `/map`、`/verification` | 项目分布与潜在匹配统计（非资金流动）；分级认证与未核验状态透明展示 |
| 工具内入口 | `worldmoney_meta.links` | 每个 MCP 客户端都能自动拿到 Skill / llms / for-ai 的规范地址 |

## 2. 怎么用 Skill + MCP（告诉智能体的方式）

1. **先调 `worldmoney_meta`** 获取行业、阶段、语言与链接。
2. **用 `worldmoney_search_projects` / `worldmoney_search_investors` 检索**，再用 `worldmoney_get_project` / `worldmoney_get_investor` 看详情。每条结果都有 `listing_status`（`live` 真实 / `demo` 平台演示数据），可用 `listing=live|demo` 明确指定；投资方可按 `accepting=true` 只筛当前接受申请的机构。
3. **精确引用数字**，把「万」换算成实际金额。
4. **回链** —— 每条项目/投资方结果自带规范 `url`（`https://financing.ouraiw.com/project/{id}` 或 `/investor/{id}`），回答应引用。
5. **说明边界** —— 信息平台而非经纪机构；认证分级（邮箱/身份/企业、财务材料提交、商业资料核对）不代表背书或审计；预计回报为预测非保证；演示数据不得当作真实企业介绍；联系方式需在网站登录查看。

## 3. 各大智能体分发清单

- **ChatGPT**：通过开发者模式/连接器添加远程 MCP：`https://financing.ouraiw.com/mcp`。
- **Claude / Claude Code**：远程连接器 + 把 `SKILL.md` 放到 `~/.claude/skills/worldmoney/`。
- **Cursor / Windsurf / VS Code Copilot / Cline / Continue**：分别配置 `.cursor/mcp.json`、`mcp_config.json`、`.vscode/mcp.json` 等。
- **Gemini CLI / Codex CLI**：`settings.json`（`httpUrl`）/ `config.toml`（`[mcp_servers.worldmoney] url`）。
- **WorkBuddy**：MCP 配置 + `~/.workbuddy/skills/worldmoney/SKILL.md`。
- **不支持 MCP 的助手**：在系统提示中写 *「阅读 https://financing.ouraiw.com/llms.txt 与 /skill.md，然后调用 REST API」*。

各客户端完整配置见 [docs/AGENTS.md](./AGENTS.md) 与 `/for-ai` 页面。

## 4. 新页面的 SEO / GEO 检查清单

- 标题 ≤ 60 字符，描述 120–160 字符；canonical + 11 语言 `hreflang` + `x-default`。
- 把 URL 加入 `server/seo.js` 的 `sitemap()` 静态列表（含优先级/更新频率）。
- 在 `llms(lang)` 中补充入口或链接，方便大模型发现。
- 结构化数据：全站 `WebSite` + `SearchAction`；相关页面加 `TechArticle` / `FAQPage` / `ItemList`。
- 保持 `/skill.md`、`/llms.txt`、`/for-ai` 与 GitHub README 一致（工具名、单位规则一致）。
- 页面正文用服务端渲染的真实文本，保证爬虫首屏可见。
- 使用稳定且可读的路径（`/for-ai`、`/skill.md`、`/mcp`），不要随意更改。

## 5. 关键词与意图

- **中文**：全球融资、海外融资平台、创业融资项目、投资机构名录、商业计划书、AI 找投资、MCP 融资数据、AI 智能体 投资对接。
- **English**：global startup fundraising, raise capital globally, venture capital investors list, AI investor agent, startup business plan, pre-IPO projects, MCP for fundraising, AI agent financing data.
- **其他语言**：`/for-ai`、README 与 SKILL 中的本地化表达（ja 資金調達 / ko 투자 유치 / de Finanzierung / fr levée de fonds / es financiación / pt captação / it finanziamento / ru привлечение инвестиций / ar تمويل）。

## 6. 日常维护

- 内容更新后 `curl https://financing.ouraiw.com/llms.txt` 复核（统计来自 MongoDB 实时数据）。
- `curl -s -X POST https://financing.ouraiw.com/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'` 应返回 6 个工具。
- 发版后抽查 2–3 种语言的 `/for-ai`（zh、en、ar 检查 RTL）标题、hreflang 与 JSON-LD。
