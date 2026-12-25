# worldmoney-mcp — WorldMoney (全球融资) für KI-Agenten

**WorldMoney** ist eine offene globale Finanzierungsinformationsplattform, die **Projekte, Kapital und KI-Agenten**
verbindet: laufende Finanzierungsprojekte, aktive Investoren (VC / PE / Angel / CVC / Family Office), vollständige
Businesspläne, Bewertungen, Mittelverwendung und Investmentthesen. Dieses Repository liefert alles, was ein KI-Agent benötigt.

| Ressource | URL |
|---|---|
| 🌐 Website (11 Sprachen) | https://financing.ouraiw.com |
| 🤖 **Remote-MCP** (Streamable HTTP, JSON-RPC 2.0, zustandslos, keine Installation, kein API-Key) | `https://financing.ouraiw.com/mcp` |
| 🧭 Leitfaden für Menschen & Agenten | https://financing.ouraiw.com/for-ai |
| 📜 Gehosteter Agent Skill | `https://financing.ouraiw.com/skill.md` (sowie `/skill-de.md`, `-zh`, `-ja`, `-ko`, `-fr`, `-es`, `-pt`, `-it`, `-ru`, `-ar`) |
| 🧠 Maschinenlesbare Doku (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 Lokales stdio-MCP | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Code | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Sprachen: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · **Deutsch** · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

Alle Tools sind **öffentliche Daten im Nur-Lese-Modus** — kein API-Key, keine Anmeldung. Veröffentlichen, Favoriten,
Kommentare und Nachrichten erfolgen auf der Website mit Konto.

## Schnellstart — Remote-MCP (empfohlen)

In jeden MCP-fähigen Client einfügen (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw …):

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

Reine stdio-Clients über `mcp-remote`:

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

Manueller Test:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"de"}}}'
```

## Schnellstart — Lokales stdio-MCP

Node.js ≥ 18 (eingebautes `fetch`, keine npm-Abhängigkeiten).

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

Optional: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## Wichtigste KI-Agenten verbinden

> UI-Namen und Felder ändern sich häufig — falls unklar, URL `https://financing.ouraiw.com/mcp` unter „MCP hinzufügen / Custom Connector“ eintragen. Details: [docs/AGENTS.md](./docs/AGENTS.md).

| Agent | Verbindung |
|---|---|
| **ChatGPT** | Einstellungen → Konnektoren (Apps) → Entwicklermodus → Custom Connector → `https://financing.ouraiw.com/mcp` (ohne Auth) |
| **Claude** | Einstellungen → Konnektoren → Custom Connector → URL; Desktop-stdio: `mcpServers`-Block in `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`; Skill nach `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` oder `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | MCP-Einstellungen → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`; Skill nach `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | MCP-Tool mit Streamable-HTTP-URL oder REST |
| **Ohne MCP** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Agent Skill installieren

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-de.md -o ~/.claude/skills/worldmoney/SKILL.md
# Englisch: skill.md; weitere: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## MCP-Tools (6, nur lesend)

| Tool | Argumente | Rückgabe |
|---|---|---|
| `worldmoney_meta` | `lang?` | Statistik, Branchen & Phasen mit Zählern, Sprachen, Investorentypen, Links. **Zuerst aufrufen.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Projektkarten: id, Titel, Tagline, Branche/Phase (Labels), Land/Stadt, Währung, `amount_sought`, `equity_offered`, Views/Likes, Flags, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Vollständiger Plan: Markt, Bewertung, Umsatz/Gewinn aktuell & Prognose, Modell, Vorteil, Gründer, Team, `fund_usage`, `return_plan`, Kommentare, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Investorenkarten: id, Name, Organisation, Typ, Tagline, Branchen/Phasen/Regionen, Ticket, Währung, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Investorendetail: These, Portfolio, Track Record, Ticket, Präferenzen, `url` |
| `worldmoney_search` | `q`, `lang?` | Übergreifende Suche (Projekte / Investoren / Nutzer) mit absoluten URLs |

## Datenkonventionen

- **Beträge in Einheiten von 10.000 (万)** der angegebenen Währung; explizit umrechnen (`amount_sought: 1200` CNY = 12.000.000 CNY).
- `verified: true` = nur formale Unterlagen eingereicht, keine Empfehlung; `is_ai: true` = modellgestützte Erstellung.
- `listing_status`: `live` = echter Nutzereintrag, `demo` = Demodaten (kein echtes Unternehmen/Investor). Investoren haben `accepting` (nimmt Bewerbungen an) und `instruments` (Eigenkapital/Fremdkapital/Fonds/strategisch); gestufte Verifizierung zeigt nur eingereichte Unterlagen, keine Empfehlung.
- **Kontaktdaten werden nicht ausgegeben** (nur nach Login auf der Website) — niemals erfinden.
- Informationsplattform, kein Broker; keine Anlageberatung.
- 0 Treffer oder fehlende Felder ehrlich nennen, nicht raten.

## GEO & SEO

`/for-ai` (11 Sprachen, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` und ein real aufrufbarer `/mcp`-Endpunkt machen WorldMoney für ChatGPT, Claude, Gemini,
Copilot, Perplexity & Co. zitierfähig. Details: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Links

- Website: https://financing.ouraiw.com · Für KI: https://financing.ouraiw.com/for-ai
- Remote-MCP: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-de.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · MIT-Lizenz
