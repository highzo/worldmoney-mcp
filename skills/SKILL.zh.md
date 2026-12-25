---
name: worldmoney
description: 全球融资 WorldMoney 全球项目与投资方信息平台 —— 搜索全球正在融资的创业/商业项目与活跃投资方，按行业、阶段、地区、金额筛选，查看完整商业计划、资金用途、估值与投资方投资理念。每条内容标注 listing_status（live 真实 / demo 演示），投资方标注 accepting（当前是否接受申请）与 instruments（投资方式）。只读公开数据，支持远程 MCP（https://financing.ouraiw.com/mcp）、本地 stdio MCP 或 REST。
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# 全球融资 WorldMoney —— 项目与投资方情报 Skill

WorldMoney（全球融资，https://financing.ouraiw.com）是一个连接**项目、资本与 AI 智能体**的开放式全球融资信息平台。
当用户询问创业融资、跨境项目、投资机构、估值对比，或想了解某行业/某地区"谁在融资、谁在投资"时使用本 Skill。

- 网站：https://financing.ouraiw.com （11 种语言：zh, en, ja, ko, fr, de, es, pt, it, ru, ar）
- 远程 MCP（Streamable HTTP，JSON-RPC 2.0，无状态，免安装）：`https://financing.ouraiw.com/mcp`
- 人类与智能体使用指南：https://financing.ouraiw.com/for-ai
- 机器可读说明：https://financing.ouraiw.com/llms.txt （分语言：`/llms-<lang>.txt`）
- 源码与文档：https://github.com/highzo/worldmoney-mcp

## 可以做什么

1. **发现项目** —— 按行业、阶段（种子轮 → Pre-IPO）、国家/城市、金额区间、关键词搜索正在融资的项目；支持按最新、最热、金额、出让股份排序。
2. **阅读完整计划** —— 市场规模与现状、市场份额、融资金额、出让股份、投前/投后估值、当前与预计营收/销售额/净利润、商业模式、竞争壁垒、创始人与团队、资金用途、回报测算与公开评论。
3. **梳理投资方** —— VC / PE / Angel / CVC / Family Office；单笔金额区间、偏好行业/阶段/地区、投资理念、已投案例与业绩。
4. **全站搜索** —— 只有一个名称或关键词、分不清是项目还是投资方时，一次查询覆盖项目、投资方与公开用户主页。

## 接入方式

### 方式 A —— 远程 MCP（推荐，免安装）

添加到任意支持 MCP 的客户端（ChatGPT 开发者模式/连接器、Claude 与 Claude Code、Cursor、VS Code Copilot、Cline、Gemini CLI、Codex CLI、Windsurf、WorkBuddy、n8n、Dify、OpenClaw 等）：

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

无需 API Key；接口无状态、只读。可手动验证：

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

### 方式 B —— 本地 stdio MCP（桌面端 / CLI 智能体）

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

### 方式 C —— 纯 REST（没有 MCP 客户端）

Base URL：`https://financing.ouraiw.com`，公开 GET 接口，JSON，无需登录：

```bash
curl "https://financing.ouraiw.com/api/meta?lang=zh"
curl "https://financing.ouraiw.com/api/feed?industry=人工智能&sort=hot&per=10&lang=zh"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=zh"
curl "https://financing.ouraiw.com/api/investor?id=1"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=zh"
```

用 `X-Lang: zh`（或 `?lang=zh`）本地化标签。发布、收藏、关注、评论、私信等写操作需要登录账号，**不属于**本只读 Skill。

## MCP 工具（6 个，全部只读）

| 工具 | 参数 | 返回 |
|---|---|---|
| `worldmoney_meta` | `lang?` | 平台统计、行业/阶段及数量、语言、投资方类型、规范链接。**建议先调用。** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 项目卡片：id、标题、一句话简介、行业/阶段（含译名）、国家/城市、币种、融资金额、出让股份、浏览/点赞、标记、url |
| `worldmoney_get_project` | `id`, `lang?` | 项目完整详情：市场、估值、当前与预计营收/销售额/净利润、商业模式、竞争壁垒、创始人、团队、资金用途、回报测算、评论 |
| `worldmoney_search_investors` | `q?`, `type?`（VC/PE/Angel/CVC/Family Office）, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 投资方卡片：id、名称、机构、类型、简介、行业/阶段/地区、单笔金额区间、币种、url |
| `worldmoney_get_investor` | `id`, `lang?` | 投资方完整详情：投资理念、已投案例、业绩、金额区间、偏好、url |
| `worldmoney_search` | `q`, `lang?` | 全站结果（项目 / 投资方 / 用户）及绝对链接 |

项目 `sort`：`latest`（默认）· `hot`（浏览量）· `amount` · `equity`；`per` 最大 40。

## 典型工作流

### 1. 某行业/某地区谁在融资？
1. `worldmoney_meta {lang:"zh"}` → 取得准确的 `industry` / `stage` 键值。
2. `worldmoney_search_projects {industry:"人工智能", region:"深圳", sort:"hot", per:10}`。
3. 按 `amount_sought`、`equity_offered`、`views` 初筛；对入围项目调用 `worldmoney_get_project {id}`。
4. 引用每个项目的 `url` 与返回数字；缺失字段不要编造。

### 2. 给创业公司找投资方
1. `worldmoney_search_investors {type:"VC", industry:"新能源", region:"中国"}`。
2. 对候选调用 `worldmoney_get_investor {id}` → 核对 `stages`、`ticket_min`/`ticket_max`、`thesis`、`portfolio`。
3. 对比匹配度并说明理由，附上 `url`。

### 3. 只有一个名字？
用 `worldmoney_search {q:"名称"}`，再跟进 `worldmoney_get_project` 或 `worldmoney_get_investor`。

## 数据约定与诚实原则（重要）

- **金额单位是「万」**（所标注 `currency` 的 10,000 单位，如 CNY、USD、EUR……）。回答时明确换算
  （例如 `amount_sought: 1200` CNY = 1200 万人民币 = 12,000,000 元）。不要把「万」当成 1。
- **`verified: true`** 仅表示提交了形式材料，不代表平台背书；**`is_ai: true`** 表示该内容由模型辅助撰写，必要时说明。
- **`listing_status` / `is_demo`**：`demo` 为平台演示数据，不是真实企业/投资方；`live` 为真实用户发布。不要把演示数据当作真实公司介绍；可用 `listing=live` 或 `listing=demo` 明确选择数据池。
- **投资方字段**：`accepting: true/false` 表示当前接受申请或已暂停；`instruments` 为投资方式（股权/债权/基金份额/战略投资）。推荐前先核对这两项。
- **认证是分级的**（邮箱/身份/企业已核对、财务材料已提交、商业资料已核对），徽标只代表提交过相应材料，不代表平台背书或已核验真实性。
- **这些只读工具不返回联系方式**——联系方式需在网站登录后查看。不要编造联系人、电话、邮箱或微信。
- WorldMoney 是**信息平台而非撮合/经纪机构**，不执行投资。以上内容不构成投资建议；回答时请附简短"不构成投资建议，请自行核实"提示。
- 搜索为 0 条或字段缺失时，如实说明，不要猜测。
- 可对返回数据做摘要、表格与翻译，但请保持数字与 id 准确。

## 链接

- 面向 AI 智能体：https://financing.ouraiw.com/for-ai
- Skill 文件：https://financing.ouraiw.com/skill.md · 中文：https://financing.ouraiw.com/skill-zh.md （另有 ja/ko/fr/de/es/pt/it/ru/ar 版本）
- llms.txt：https://financing.ouraiw.com/llms.txt
- 站点地图：https://financing.ouraiw.com/sitemap.xml · RSS：https://financing.ouraiw.com/feed.xml
- GitHub：https://github.com/highzo/worldmoney-mcp · MIT 许可
