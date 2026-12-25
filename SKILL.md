---
name: worldmoney
description: Global financing & venture-capital intelligence from WorldMoney (全球融资) — search live startup fundraising projects and active investors worldwide, filter by industry, stage, region and amount, and read full business plans, funding use, valuations and investor theses. Read-only public data via remote MCP (https://financing.ouraiw.com/mcp), local stdio MCP, or plain REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Global Financing & Investor Intelligence Skill

WorldMoney (全球融资, https://financing.ouraiw.com) is an **open global financing information platform** connecting
projects, capital and AI agents. Use this skill when a user asks about startup fundraising, cross-border projects,
investment theses, valuation comparisons, or wants an overview of who is raising / who is investing in a sector or region.

- Website: https://financing.ouraiw.com (11 languages: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- Remote MCP (Streamable HTTP, JSON-RPC 2.0, stateless, no install): `https://financing.ouraiw.com/mcp`
- Human + agent guide: https://financing.ouraiw.com/for-ai
- Machine docs: https://financing.ouraiw.com/llms.txt (per language: `/llms-<lang>.txt`)
- Source & docs: https://github.com/highzo/worldmoney-mcp

## What you can do

1. **Discover projects** — search live fundraising projects by industry, stage (种子轮 → IPO/pre-IPO), country/city,
   amount range and keywords; sort by latest, hot, amount or equity.
2. **Read full plans** — market size/status, market share, amount sought, equity offered, pre/post valuation,
   current & forecast revenue/sales/profit, business model, competitive edge, founder & team, use of funds,
   return scenario and public comments.
3. **Map investors** — VC / PE / Angel / CVC / Family Office; ticket range, preferred industries, stages, regions,
   investment thesis, portfolio cases and track record.
4. **Cross-entity search** — one query across projects, investors and public user profiles when you only have a name.

## Connect

### Option A — remote MCP (preferred, no install)

Add to any MCP-capable client (ChatGPT developer mode / connectors, Claude & Claude Code, Cursor, VS Code Copilot,
Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw, …):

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

Stdio-only clients can bridge with `mcp-remote`:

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

No API key is needed. The endpoint is stateless and read-only. Verify by hand:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"industry":"人工智能","per":3,"lang":"en"}}}'
```

### Option B — local stdio MCP (desktop / CLI agents)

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

Optional env: `WORLDMONEY_BASE=https://financing.ouraiw.com` (override API base).

### Option C — plain REST (no MCP client)

Base URL: `https://financing.ouraiw.com`. Public GET endpoints, JSON, no auth:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=en"
curl "https://financing.ouraiw.com/api/feed?industry=人工智能&sort=hot&per=10&lang=en"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=en"
curl "https://financing.ouraiw.com/api/investor?id=1"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=en"
```

Send `X-Lang: <lang>` (or `?lang=`) to localize labels. Write actions (publish, favorite, follow, comment, message)
require a signed-in account and are **not** part of this read-only skill.

## MCP tools (6, all read-only)

| Tool | Arguments | What it returns |
|---|---|---|
| `worldmoney_meta` | `lang?` | Platform stats, industries & stages with counts, languages, investor types, canonical links. **Call first.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Project cards: id, title, tagline, industry/stage (+labels), country/city, currency, amount_sought, equity_offered, views/likes, flags, url |
| `worldmoney_get_project` | `id`, `lang?` | Full project detail: market, valuation, revenue/sales/profit now & forecast, business model, edge, founder, team, fund_usage, return_plan, comments |
| `worldmoney_search_investors` | `q?`, `type?` (VC/PE/Angel/CVC/Family Office), `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Investor cards: id, name, org, type, tagline, industries/stages/regions, ticket range, currency, url |
| `worldmoney_get_investor` | `id`, `lang?` | Full investor: thesis, portfolio, track record, ticket range, preferences, url |
| `worldmoney_search` | `q`, `lang?` | Cross-entity results (projects / investors / users) with absolute URLs |

`sort` for projects: `latest` (default) · `hot` (views) · `amount` · `equity`. `per` max 40.

## Typical workflows

### 1. Who is raising in a sector / region?
1. `worldmoney_meta {lang:"en"}` → pick the exact `industry` / `stage` keys.
2. `worldmoney_search_projects {industry:"人工智能", region:"深圳", sort:"hot", per:10}`.
3. Shortlist by `amount_sought`, `equity_offered`, `views`; call `worldmoney_get_project {id}` for the finalists.
4. Cite each project's `url` and the numbers returned; do not invent missing fields.

### 2. Find investors for a startup
1. `worldmoney_search_investors {type:"VC", industry:"新能源", region:"中国"}`.
2. Open promising ones with `worldmoney_get_investor {id}` → check `stages`, `ticket_min`/`ticket_max`, `thesis`, `portfolio`.
3. Compare fit and explain why; link to `url`.

### 3. Only have a name?
Use `worldmoney_search {q:"name"}` → follow with `worldmoney_get_project` or `worldmoney_get_investor`.

## Data conventions & honesty (important)

- **Amounts are in units of 10,000 (万)** of the stated `currency` (CNY, USD, EUR, …). Convert explicitly when answering
  (e.g. `amount_sought: 1200` CNY = 12,000,000 CNY = 1200万). Never silently treat 万 as 1.
- **`verified: true`** only means formal documents were submitted; it is not an endorsement. **`is_ai: true`** means the
  listing was drafted with a model. Say so when relevant.
- **`listing_status` / `is_demo`**: `demo` rows are platform demo data, not real businesses or investors; `live` rows are real user submissions. Never present demo rows as real companies; pass `listing=live` or `listing=demo` to choose a pool explicitly.
- **Investor fields**: `accepting: true/false` = currently accepting applications or paused; `instruments` = investment types (equity/debt/fund/strategic). Check both before recommending.
- **Verification is tiered** (email / identity / company checked, financial documents submitted, business reviewed). A badge only reflects submitted materials — never an endorsement or audit.
- **Contact details are not exposed** by these read-only tools — they are visible after login on the website. Do not
  fabricate names, phones, emails or WeChat IDs.
- WorldMoney is an **information platform, not a broker**; it does not execute investments. Nothing here is investment
  advice; always include a short “not investment advice / verify independently” caveat.
- If a search returns 0 rows or a field is missing, say so plainly instead of guessing.
- Summaries, tables and translations of returned data are fine; keep numbers and ids exact.

## Links

- For AI agents: https://financing.ouraiw.com/for-ai
- Skill (this file): https://financing.ouraiw.com/skill.md · translations: `/skill-zh.md`, `/skill-ja.md`, `/skill-ko.md`, `/skill-fr.md`, `/skill-de.md`, `/skill-es.md`, `/skill-pt.md`, `/skill-it.md`, `/skill-ru.md`, `/skill-ar.md`
- llms.txt: https://financing.ouraiw.com/llms.txt
- Sitemap: https://financing.ouraiw.com/sitemap.xml · RSS: https://financing.ouraiw.com/feed.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · MIT License
