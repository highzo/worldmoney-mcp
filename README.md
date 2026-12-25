# worldmoney-mcp — WorldMoney (全球融资) for AI Agents

**WorldMoney** is an open global financing information platform connecting **projects, capital and AI agents** —
live startup fundraising projects, active investors (VC / PE / Angel / CVC / Family Office), full business plans,
valuations, fund usage and investment theses. This repository distributes everything an AI agent needs to use it:

| Resource | URL |
|---|---|
| 🌐 Website (11 languages) | https://financing.ouraiw.com |
| 🤖 **Remote MCP server** (Streamable HTTP, JSON-RPC 2.0, stateless, no install, no API key) | `https://financing.ouraiw.com/mcp` |
| 🧭 Human + agent guide | https://financing.ouraiw.com/for-ai |
| 📜 Hosted Agent Skill | `https://financing.ouraiw.com/skill.md` (+ `/skill-zh.md`, `/skill-ja.md`, `/skill-ko.md`, `/skill-fr.md`, `/skill-de.md`, `/skill-es.md`, `/skill-pt.md`, `/skill-it.md`, `/skill-ru.md`, `/skill-ar.md`) |
| 🧠 Machine docs (GEO) | `https://financing.ouraiw.com/llms.txt` (+ `/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 Local stdio MCP (this repo) | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Source | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Languages: **English** · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

All tools are **read-only public data** — no API key, no sign-up. Write actions (publishing, favorites, comments,
messages) stay on the website behind a signed-in account.

**Real and demo listings are separated** — every project and investor carries `listing_status` (`live` = real user submission, `demo` = clearly-labelled platform demo data) and the search tools accept `listing=live|demo` (default `auto`: live when any live record exists). Investors also expose `accepting` (currently accepting applications / paused) and `instruments` (equity, debt, fund, strategic). Verification is tiered (email / identity / company / documents submitted / reviewed) and is never an endorsement.

## Quick start — Remote MCP (recommended)

Copy this into any MCP-capable client (`mcpServers` JSON form used by Claude, Claude Code, Cursor, Windsurf, Cline,
VS Code, WorkBuddy, Continue, OpenClaw, …):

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

Verify by hand:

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

## Quick start — Local stdio MCP

Requires Node.js ≥ 18 (built-in `fetch`, zero npm dependencies).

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

Optional: `WORLDMONEY_BASE=https://financing.ouraiw.com` to override the API base.

## Connect each major AI agent

> Client UI names and field names evolve quickly — if a snippet does not fit, use the generic HTTP URL
> `https://financing.ouraiw.com/mcp` in that client's "Add MCP / custom connector" screen. See [docs/AGENTS.md](./docs/AGENTS.md) for details.

| Agent / client | How to connect |
|---|---|
| **ChatGPT** (web / desktop) | Settings → Connectors (or Apps) → Advanced / Developer mode → Create custom connector → MCP server URL `https://financing.ouraiw.com/mcp`, no auth. Requires a plan/workspace where custom connectors are enabled. |
| **Claude** (claude.ai / Desktop) | Settings → Connectors → Add custom connector → URL `https://financing.ouraiw.com/mcp`. For Claude Desktop stdio, add the `mcpServers` block above to `claude_desktop_config.json`. |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp` — and install the skill: `mkdir -p ~/.claude/skills/worldmoney && curl -fsSL https://financing.ouraiw.com/skill.md -o ~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | Add to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project): the `mcpServers` block above. |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `mcpServers` with `"serverUrl": "https://financing.ouraiw.com/mcp"` (newer builds also accept `url`). |
| **VS Code / GitHub Copilot** (agent mode) | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo Code / Continue** | Their MCP settings (`cline_mcp_settings.json` / `mcp_settings.json`) → `mcpServers` block above. |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | MCP config (`~/.workbuddy/mcp.json`) → `mcpServers` block; skill: `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw / other** | Use the MCP endpoint URL as a Streamable HTTP / HTTP MCP tool; or call the REST API directly. |
| **Any agent without MCP** | REST: `https://financing.ouraiw.com/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Install the Agent Skill (in addition to MCP)

The skill teaches an agent when and how to use WorldMoney (filters, units, honesty rules). Hosted copies in 11 languages:

```bash
# English (default)
mkdir -p ~/.claude/skills/worldmoney && curl -fsSL https://financing.ouraiw.com/skill.md -o ~/.claude/skills/worldmoney/SKILL.md
# Chinese
curl -fsSL https://financing.ouraiw.com/skill-zh.md -o ~/.claude/skills/worldmoney/SKILL.md
# Any other language: ja ko fr de es pt it ru ar
curl -fsSL https://financing.ouraiw.com/skill-ja.md -o ~/.claude/skills/worldmoney/SKILL.md
```

Other agents: put the same `SKILL.md` in your agent's skills/rules folder (WorkBuddy: `~/.workbuddy/skills/worldmoney/`,
Cursor: project rules, Codex: `AGENTS.md`), or simply tell the model: *“Read https://financing.ouraiw.com/skill.md and use WorldMoney for this research.”*

## MCP tools (6, read-only)

| Tool | Arguments | What it returns |
|---|---|---|
| `worldmoney_meta` | `lang?` | Platform stats, industries & stages with counts, languages, investor types, canonical links. **Call first.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Project cards: id, title, tagline, industry/stage (+ localized labels), country/city, currency, `amount_sought`, `equity_offered`, views/likes, flags, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Full plan: market size/status/share, valuation, current & forecast revenue/sales/profit, business model, edge, founder, team, `fund_usage`, `return_plan`, comments, `url` |
| `worldmoney_search_investors` | `q?`, `type?` (VC/PE/Angel/CVC/Family Office), `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Investor cards: id, name, org, type, tagline, industries/stages/regions, ticket range, currency, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Full investor: thesis, portfolio, track record, ticket range, preferences, `url` |
| `worldmoney_search` | `q`, `lang?` | Cross-entity search (projects / investors / public users) with absolute URLs |

## Typical workflows

1. **Who is raising in a sector / region?** `worldmoney_meta` → pick `industry`/`stage` keys → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project {id}` for finalists → cite `url` and numbers.
2. **Find investors for a startup** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor {id}` → compare stages, ticket size, thesis and portfolio.
3. **Only a name?** `worldmoney_search {q:"..."}` → follow up with a detail tool.

## Data conventions & honesty

- **Amounts are in units of 10,000 (万)** of the stated currency. Convert explicitly (`amount_sought: 1200` CNY = 12,000,000 CNY).
- `verified: true` only means formal documents were submitted — not an endorsement. `is_ai: true` means model-assisted drafting.
- `listing_status`: `live` = real user submission, `demo` = platform demo data (not a real business/investor). Investors expose `accepting` (currently accepting applications) and `instruments` (equity/debt/fund/strategic). Tiered verification only reflects submitted materials, never an endorsement.
- **Contacts are not returned** by these tools; they require a signed-in website account. Never fabricate them.
- WorldMoney is an **information platform, not a broker**, and nothing here is investment advice.
- If a search returns 0 rows or a field is missing, say so — do not invent data.

## GEO & SEO — discoverable by generative engines

WorldMoney is built to be cited by AI answer engines (ChatGPT, Claude, Gemini, Copilot, Perplexity, Grok, …) and
search engines when people ask about global fundraising projects, investors or sectors:

- **`/for-ai`** — multilingual landing page (11 languages, `hreflang`, canonical, JSON-LD) explaining Skill + MCP for humans and crawlers.
- **`/skill.md` + `/skill-<lang>.md`** — hosted Agent Skill in 11 languages.
- **`/llms.txt` + `/llms-<lang>.txt`** — machine-readable site maps for LLMs, updated live with platform facts.
- **`/sitemap.xml`** with `hreflang` for all languages, **`/feed.xml`** RSS, JSON-LD (`WebSite`, `TechArticle`, `FAQPage`) on pages.
- **`/mcp`** — a real tool endpoint that agents can call, so answers are grounded in live data rather than guesses.
- This repository: README in 11 languages, SKILL in 11 languages, clear facts and units, stable URLs.

Details and a checklist for keeping GEO/SEO healthy: [docs/GEO-SEO.md](./docs/GEO-SEO.md) · [中文](./docs/GEO-SEO.zh-CN.md).

## Repository layout

```
SKILL.md                 Agent Skill (English, YAML frontmatter, Claude/WorkBuddy compatible)
skills/SKILL.<lang>.md   Skill translations (zh ja ko fr de es pt it ru ar)
mcp/server.mjs           Local stdio MCP server (zero dependencies, Node ≥ 18)
README.md / README.*.md  Documentation (11 languages)
docs/AGENTS.md           Per-client setup details and troubleshooting
docs/GEO-SEO.md          GEO/SEO playbook (EN) · docs/GEO-SEO.zh-CN.md (中文)
```

## Links

- Website: https://financing.ouraiw.com · For AI: https://financing.ouraiw.com/for-ai
- Remote MCP: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: `https://financing.ouraiw.com/sitemap.xml`
- This repo: https://github.com/highzo/worldmoney-mcp

## License

MIT — see [LICENSE](./LICENSE).
