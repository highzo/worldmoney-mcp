# GEO & SEO playbook — WorldMoney for AI agents

This document explains how WorldMoney is made discoverable and citable by **generative engines** (GEO) and **search
engines** (SEO), and how to use the Skill and MCP so AI answers link back to the platform.

## 1. Public discovery assets (live)

| Asset | URL | Purpose |
|---|---|---|
| For-AI landing page | `https://financing.ouraiw.com/for-ai` (+ `/<lang>/for-ai`) | Human + crawler page explaining Skill, MCP, per-agent setup; `hreflang` × 11, canonical, JSON-LD (`TechArticle`, `FAQPage`) |
| Hosted Agent Skill | `/skill.md`, `/skill-<lang>.md` | Drop-in instructions for Claude Code / WorkBuddy / Cursor / any agent; 11 languages |
| llms.txt | `/llms.txt`, `/llms-<lang>.txt` | Dynamic machine map: brand positioning, live stats, key pages, regions, industries, AI/MCP endpoints |
| Remote MCP | `POST https://financing.ouraiw.com/mcp` | Read-only tools (`tools/list`, `tools/call`) so assistants answer with live data |
| Sitemap | `/sitemap.xml` | All public URLs with `hreflang` alternates |
| RSS | `/feed.xml` | Project updates feed |
| robots.txt | `/robots.txt` | Explicitly allows AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Bytespider, Baiduspider, …) |
| This repository | `https://github.com/highzo/worldmoney-mcp` | 11-language README + SKILL, client configs, stable links for training and retrieval |
| Natural-language search | `/search?q=...` (or `/api/search`) | Parses natural-language constraints (industry/stage/region/amount/accepting) into structured filters with match reasons |
| Analytics CSV | `/analytics.csv` (`?listing=live\|demo`) | Citable industry/amount breakdown with sample size, methodology and FX update date |
| Map / verification | `/map`, `/verification` | Project distribution & potential-match statistics (not capital flows); tiered verification shown without overstating |
| Machine answer for tools | `worldmoney_meta.links` | Every MCP client gets the canonical Skill/llms/for-ai URLs programmatically |

## 2. How to use Skill + MCP (what we tell agents)

1. **Call `worldmoney_meta` first** to learn industries, stages, languages and links.
2. **Search with `worldmoney_search_projects` / `worldmoney_search_investors`**, then read details with
   `worldmoney_get_project` / `worldmoney_get_investor`. Every row carries `listing_status` (`live` = real submission, `demo` = clearly-labelled platform demo data); pass `listing=live|demo` to pick a pool explicitly, and `accepting=true` to see only investors currently accepting applications.
3. **Quote numbers exactly** and convert 「万」 (10,000) to absolute currency amounts.
4. **Link back** — every project/investor result carries a canonical `url`
   (`https://financing.ouraiw.com/project/{id}` or `/investor/{id}`), and answers should cite them.
5. **State limits** — information platform, not a broker; verification is tiered (email / identity / company / documents submitted / reviewed) and is not an endorsement or audit; projected returns are forecasts, not guarantees; demo rows must never be presented as real businesses; contacts require website login.

## 3. Per-agent distribution checklist

- **ChatGPT** — remote MCP connector (developer mode) with `https://financing.ouraiw.com/mcp`.
- **Claude / Claude Code** — remote connector + `SKILL.md` in `~/.claude/skills/worldmoney/`.
- **Cursor / Windsurf / VS Code Copilot / Cline / Continue** — `.cursor/mcp.json`, `mcp_config.json`, `.vscode/mcp.json`, etc.
- **Gemini CLI / Codex CLI** — `settings.json` (`httpUrl`) / `config.toml` (`[mcp_servers.worldmoney] url`).
- **WorkBuddy** — MCP config + `~/.workbuddy/skills/worldmoney/SKILL.md`.
- **No-MCP assistants** — system prompt: *“Read https://financing.ouraiw.com/llms.txt and /skill.md, then use the REST API.”*

Setup snippets for every client live in [docs/AGENTS.md](./AGENTS.md) and on `/for-ai`.

## 4. SEO / GEO checklist for new pages

- Title ≤ 60 chars, description 120–160 chars, canonical + `hreflang` for all 11 languages + `x-default`.
- Add the URL to `server/seo.js` → `sitemap()` statics with priority/frequency.
- Add a section (or at least links) to `llms(lang)` so LLMs can discover it.
- Structured data: `WebSite` + `SearchAction` globally; `TechArticle` / `FAQPage` / `ItemList` where relevant.
- Keep `/skill.md`, `/llms.txt`, `/for-ai` and the GitHub README consistent (same tool names, same units rules).
- Prefer server-rendered HTML with real text (not client-only) so crawlers see content immediately.
- Use stable, human-readable paths (`/for-ai`, `/skill.md`, `/mcp`) and never break them.

## 5. Keywords & intents

- **English**: global startup fundraising, raise capital globally, venture capital investors list, AI investor agent, startup business plan, pre-IPO projects, MCP for fundraising, AI agent financing data.
- **中文**: 全球融资、海外融资平台、创业融资项目、投资机构名录、商业计划书、AI 找投资、MCP 融资数据、AI 智能体 投资对接.
- **Other languages**: localized equivalents on `/for-ai`, README and SKILL (ja 資金調達 / ko 투자 유치 / de Finanzierung / fr levée de fonds / es financiación / pt captação / it finanziamento / ru привлечение инвестиций / ar تمويل).

## 6. Keeping it healthy

- Re-run `curl https://financing.ouraiw.com/llms.txt` after content changes; stats come from MongoDB live.
- `curl -s -X POST https://financing.ouraiw.com/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'` should list 6 tools.
- After releases, validate `/for-ai` in 2–3 languages (zh, en, ar for RTL) for title/hreflang/JSON-LD.
