# worldmoney-mcp —— 给 AI 智能体的全球融资 WorldMoney

**全球融资 WorldMoney** 是连接**项目、资本与 AI 智能体**的开放式全球融资信息平台——实时在融资的创业/商业项目、
活跃投资方（VC / PE / Angel / CVC / Family Office）、完整商业计划、估值、资金用途与投资理念。
本仓库提供 AI 智能体使用它所需的全部内容：

| 资源 | 地址 |
|---|---|
| 🌐 网站（11 种语言） | https://financing.ouraiw.com |
| 🤖 **远程 MCP**（Streamable HTTP，JSON-RPC 2.0，无状态，免安装，无 API Key） | `https://financing.ouraiw.com/mcp` |
| 🧭 人与智能体使用指南 | https://financing.ouraiw.com/for-ai |
| 📜 托管的 Agent Skill | `https://financing.ouraiw.com/skill.md`（及 `/skill-zh.md`、`/skill-ja.md`、`/skill-ko.md`、`/skill-fr.md`、`/skill-de.md`、`/skill-es.md`、`/skill-pt.md`、`/skill-it.md`、`/skill-ru.md`、`/skill-ar.md`） |
| 🧠 机器可读文档（GEO） | `https://financing.ouraiw.com/llms.txt`（及 `/llms-<lang>.txt`、`/sitemap.xml`、`/feed.xml`） |
| 🧩 本地 stdio MCP（本仓库） | `npx -y github:highzo/worldmoney-mcp` |
| 📦 源码 | `SKILL.md`、`skills/SKILL.<lang>.md`、`mcp/server.mjs`、`docs/` |

语言：[English](./README.md) · **简体中文** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

所有工具均为**只读公开数据**——无需 API Key、无需注册。发布、收藏、评论、私信等写操作需在网站登录后进行。

**真实与演示项目分开展示**——每个项目与投资方都带 `listing_status`（`live` 真实用户发布 / `demo` 明确标注的平台演示数据），搜索工具支持 `listing=live|demo`（默认 `auto`：有真实数据时展示真实数据）。投资方另带 `accepting`（当前接受申请 / 已暂停）与 `instruments`（股权、债权、基金份额、战略投资）。认证分级展示（邮箱 / 身份 / 企业 / 已提交财务材料 / 商业资料已核对），不构成平台背书。

## 快速开始 —— 远程 MCP（推荐）

复制到任意支持 MCP 的客户端（Claude、Claude Code、Cursor、Windsurf、Cline、VS Code、WorkBuddy、Continue、OpenClaw 等的 `mcpServers` JSON）：

```json
{
  "mcpServers": {
    "worldmoney": {
      "type": "http",
      "url": "https://financing.ouraiw.com/mcp"
    }
  }
}
```

仅支持 stdio 的客户端可用 `mcp-remote` 桥接：

```json
{
  "mcpServers": {
    "worldmoney": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://financing.ouraiw.com/mcp"]
    }
  }
}
```

手动验证：

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"industry":"人工智能","per":3,"lang":"zh"}}}'
```

## 快速开始 —— 本地 stdio MCP

需要 Node.js ≥ 18（内置 `fetch`，零 npm 依赖）。

```bash
npx -y github:highzo/worldmoney-mcp
```

```json
{
  "mcpServers": {
    "worldmoney": {
      "command": "npx",
      "args": ["-y", "github:highzo/worldmoney-mcp"]
    }
  }
}
```

可选环境变量：`WORLDMONEY_BASE=https://financing.ouraiw.com`（覆盖 API 地址）。

## 接入各大 AI 智能体

> 客户端菜单与字段名更新很快——若配置不适用，在其「添加 MCP / 自定义连接器」里直接填 URL
> `https://financing.ouraiw.com/mcp` 即可。详细说明见 [docs/AGENTS.md](./docs/AGENTS.md)。

| 智能体 / 客户端 | 接入方式 |
|---|---|
| **ChatGPT**（网页/桌面） | 设置 → 连接器（或 Apps）→ 高级/开发者模式 → 新建自定义连接器 → MCP 地址 `https://financing.ouraiw.com/mcp`，无需鉴权（需所在套餐/工作区支持自定义连接器）。 |
| **Claude**（claude.ai / 桌面） | 设置 → 连接器 → 添加自定义连接器 → `https://financing.ouraiw.com/mcp`；Claude Desktop stdio 则在 `claude_desktop_config.json` 加入上面的 `mcpServers` 配置。 |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`；安装 Skill：`mkdir -p ~/.claude/skills/worldmoney && curl -fsSL https://financing.ouraiw.com/skill-zh.md -o ~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json`（全局）或 `.cursor/mcp.json`（项目）加入上面的 `mcpServers`。 |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `mcpServers` 中用 `"serverUrl": "https://financing.ouraiw.com/mcp"`（新版也接受 `url`）。 |
| **VS Code / GitHub Copilot**（Agent 模式） | `.vscode/mcp.json`：`{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo Code / Continue** | 扩展设置（`cline_mcp_settings.json` 等）→ 上面的 `mcpServers` 配置。 |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | MCP 配置（`~/.workbuddy/mcp.json`）→ `mcpServers`；Skill 放到 `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw 等** | 用 Streamable HTTP MCP 工具节点填 `https://financing.ouraiw.com/mcp`，或直接调 REST API。 |
| **不支持 MCP 的智能体** | REST：`/api/meta`、`/api/feed`、`/api/project?id=`、`/api/investors`、`/api/investor?id=`、`/api/search?q=` |

### 安装 Agent Skill（与 MCP 配合）

Skill 告诉智能体何时、如何正确使用 WorldMoney（筛选、单位、诚实边界）。11 种语言托管副本：

```bash
# 中文
mkdir -p ~/.claude/skills/worldmoney && curl -fsSL https://financing.ouraiw.com/skill-zh.md -o ~/.claude/skills/worldmoney/SKILL.md
# 英文（默认）
curl -fsSL https://financing.ouraiw.com/skill.md -o ~/.claude/skills/worldmoney/SKILL.md
# 其他：ja / ko / fr / de / es / pt / it / ru / ar，例如
curl -fsSL https://financing.ouraiw.com/skill-ja.md -o ~/.claude/skills/worldmoney/SKILL.md
```

其他智能体：把同一份 `SKILL.md` 放到其技能/规则目录（WorkBuddy：`~/.workbuddy/skills/worldmoney/`；Cursor：项目规则；Codex：`AGENTS.md`），或直接告诉模型：*「阅读 https://financing.ouraiw.com/skill-zh.md 并用全球融资完成这次调研」*。

## MCP 工具（6 个，全部只读）

| 工具 | 参数 | 返回 |
|---|---|---|
| `worldmoney_meta` | `lang?` | 平台统计、行业/阶段及数量、语言、投资方类型、规范链接。**建议先调。** |
| `worldmoney_search_projects` | `q?`、`industry?`、`stage?`、`region?`、`min?`、`max?`、`sort?`（`latest`/`hot`/`amount`/`equity`）、`listing?` (auto/live/demo), `page?`、`per?`（≤40）、`lang?` | 项目卡片：id、标题、简介、行业/阶段（含译名）、国家/城市、币种、`amount_sought`、`equity_offered`、浏览/点赞、标记、`url` |
| `worldmoney_get_project` | `id`、`lang?` | 完整计划：市场规模/现状/份额、估值、当前与预计营收/销售额/净利润、商业模式、竞争壁垒、创始人、团队、`fund_usage`、`return_plan`、评论、`url` |
| `worldmoney_search_investors` | `q?`、`type?`（VC/PE/Angel/CVC/Family Office）、`industry?`、`region?`、`accepting?` (true = open), `listing?` (auto/live/demo), `page?`、`per?`、`lang?` | 投资方卡片：id、名称、机构、类型、简介、行业/阶段/地区、金额区间、币种、`url` |
| `worldmoney_get_investor` | `id`、`lang?` | 投资方全貌：投资理念、已投案例、业绩、金额区间、偏好、`url` |
| `worldmoney_search` | `q`、`lang?` | 全站搜索（项目 / 投资方 / 公开用户），返回绝对链接 |

## 典型工作流

1. **某行业/地区谁在融资？** `worldmoney_meta` → 选 `industry`/`stage` 键 → `worldmoney_search_projects {industry, region, sort:"hot"}` → 对入围项目 `worldmoney_get_project {id}` → 引用 `url` 与数字。
2. **给创业公司找投资方** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor {id}` → 比较阶段、金额区间、投资理念与已投案例。
3. **只有一个名字？** `worldmoney_search {q:"..."}` → 再用详情工具。

## 数据约定与诚实原则

- **金额单位是「万」**（所标币种的 10,000 单位）。回答时明确换算（`amount_sought: 1200` CNY = 1200 万人民币 = 12,000,000 元）。
- `verified: true` 仅表示提交了形式材料，不代表背书；`is_ai: true` 表示模型辅助撰写。
- `listing_status`：`live` 真实用户发布 / `demo` 平台演示数据（非真实企业或投资方）；投资方 `accepting` 表示当前是否接受申请、`instruments` 为投资方式（股权/债权/基金份额/战略投资）；分级认证仅表示提交过相应材料，不代表背书。
- **这些工具不返回联系方式**，联系方式需在网站登录后查看，切勿编造。
- 全球融资是**信息平台而非经纪机构**，以上内容不构成投资建议。
- 搜索为 0 条或字段缺失时如实说明，不要臆造。

## GEO 与 SEO —— 被生成式引擎发现和引用

全球融资专为被 AI 问答引擎（ChatGPT、Claude、Gemini、Copilot、Perplexity、Grok 等）与搜索引擎引用而设计：

- **`/for-ai`** —— 11 语言落地页（`hreflang`、canonical、JSON-LD），介绍 Skill + MCP 与各智能体接入。
- **`/skill.md` + `/skill-<lang>.md`** —— 11 语言托管 Agent Skill。
- **`/llms.txt` + `/llms-<lang>.txt`** —— 为大模型准备的动态站点地图（含实时平台数据与 AI 入口）。
- **`/sitemap.xml`**（含全部语言 `hreflang`）、**`/feed.xml`**、页面 JSON-LD（`WebSite`、`TechArticle`、`FAQPage`）。
- **`/mcp`** —— 真实可调用的工具端点，让回答基于实时数据而非猜测。
- 本仓库：11 语言 README 与 SKILL、清晰的单位与事实、稳定链接。

详见 [docs/GEO-SEO.zh-CN.md](./docs/GEO-SEO.zh-CN.md) · [English](./docs/GEO-SEO.md)。

## 仓库结构

```
SKILL.md                 Agent Skill（英文，YAML frontmatter）
skills/SKILL.<lang>.md   Skill 多语言版（zh ja ko fr de es pt it ru ar）
mcp/server.mjs           本地 stdio MCP 服务（零依赖，Node ≥ 18）
README.md / README.*.md  多语言文档（11 种语言）
docs/AGENTS.md           各客户端接入细节与排错
docs/GEO-SEO.md / .zh-CN.md  GEO/SEO 指南
```

## 链接

- 网站：https://financing.ouraiw.com · 面向 AI：https://financing.ouraiw.com/for-ai
- 远程 MCP：`https://financing.ouraiw.com/mcp` · Skill：`https://financing.ouraiw.com/skill-zh.md`
- llms.txt：`https://financing.ouraiw.com/llms-zh.txt` · 站点地图：`https://financing.ouraiw.com/sitemap.xml`
- 本仓库：https://github.com/highzo/worldmoney-mcp

## 许可

MIT —— 见 [LICENSE](./LICENSE)。
