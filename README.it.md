# worldmoney-mcp — WorldMoney (全球融资) per agenti IA

**WorldMoney** è una piattaforma aperta di informazione finanziaria che collega **progetti, capitali e agenti IA**:
progetti in raccolta, investitori attivi (VC / PE / Angel / CVC / Family Office), business plan completi, valutazioni,
uso dei fondi e tesi di investimento. Questo repository contiene tutto ciò che serve a un agente IA.

| Risorsa | URL |
|---|---|
| 🌐 Sito (11 lingue) | https://financing.ouraiw.com |
| 🤖 **MCP remoto** (Streamable HTTP, JSON-RPC 2.0, stateless, senza installazione, senza API key) | `https://financing.ouraiw.com/mcp` |
| 🧭 Guida per umani e agenti | https://financing.ouraiw.com/for-ai |
| 📜 Agent Skill ospitato | `https://financing.ouraiw.com/skill.md` (e `/skill-it.md`, `-zh`, `-ja`, `-ko`, `-fr`, `-de`, `-es`, `-pt`, `-ru`, `-ar`) |
| 🧠 Documenti per macchine (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 MCP stdio locale | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Codice | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Lingue: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · **Italiano** · [Русский](./README.ru.md) · [العربية](./README.ar.md)

Tutti gli strumenti sono **dati pubblici in sola lettura** — nessuna API key, nessuna registrazione. Pubblicare,
preferiti, commenti e messaggi restano sul sito dietro un account.

## Avvio rapido — MCP remoto (consigliato)

Incolla in qualsiasi client compatibile MCP (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw…):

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

Client solo stdio: usa il bridge `mcp-remote`:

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

Verifica manuale:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"it"}}}'
```

## Avvio rapido — MCP stdio locale

Node.js ≥ 18 (`fetch` integrato, zero dipendenze npm).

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

Opzionale: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## Collegare i principali agenti IA

> Menu e nomi dei campi cambiano spesso — se non si adattano, inserisci l'URL `https://financing.ouraiw.com/mcp` in «Aggiungi MCP / connettore personalizzato». Dettagli: [docs/AGENTS.md](./docs/AGENTS.md).

| Agente | Connessione |
|---|---|
| **ChatGPT** | Impostazioni → Connettori (Apps) → modalità sviluppatore → connettore personalizzato → `https://financing.ouraiw.com/mcp` (senza auth) |
| **Claude** | Impostazioni → Connettori → connettore personalizzato → URL; Desktop stdio: blocco `mcpServers` in `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`; Skill in `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` o `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | Impostazioni MCP → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`; Skill in `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Nodo MCP Streamable HTTP con l'URL, o REST |
| **Senza MCP** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Installare l'Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-it.md -o ~/.claude/skills/worldmoney/SKILL.md
# inglese: skill.md; altre: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## Strumenti MCP (6, sola lettura)

| Strumento | Argomenti | Restituisce |
|---|---|---|
| `worldmoney_meta` | `lang?` | Statistiche, settori e fasi con conteggi, lingue, tipi di investitore, link. **Chiamare prima.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Schede progetto: id, titolo, tagline, settore/fase (etichette), paese/città, valuta, `amount_sought`, `equity_offered`, views/like, flag, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Piano completo: mercato, valutazione, ricavi/utili attuali e previsti, modello, vantaggio, fondatore, team, `fund_usage`, `return_plan`, commenti, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Schede investitore: id, nome, organizzazione, tipo, tagline, settori/fasi/regioni, ticket, valuta, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Investitore completo: tesi, portafoglio, track record, ticket, preferenze, `url` |
| `worldmoney_search` | `q`, `lang?` | Ricerca trasversale (progetti / investitori / utenti) con URL assoluti |

## Convenzioni sui dati

- **Importi in unità di 10.000 (万)** della valuta indicata; converti esplicitamente (`amount_sought: 1200` CNY = 12.000.000 CNY).
- `verified: true` = solo documenti formali presentati, non un avallo; `is_ai: true` = redazione assistita da modello.
- `listing_status`: `live` = invio reale, `demo` = dati dimostrativi (non è un'azienda/investitore reale). Gli investitori espongono `accepting` (accetta candidature) e `instruments` (equity/debito/fondo/strategico); la verifica a livelli riflette solo i documenti inviati, mai un avallo.
- **I contatti non vengono restituiti** (visibili dopo login sul sito) — non inventarli.
- Piattaforma informativa, non un broker; nulla di quanto sopra è consulenza finanziaria.
- 0 risultati o campo mancante: dillo, non indovinare.

## GEO e SEO

`/for-ai` (11 lingue, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` e un endpoint `/mcp` realmente richiamabile rendono WorldMoney citabile da ChatGPT,
Claude, Gemini, Copilot, Perplexity ecc. Dettagli: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Link

- Sito: https://financing.ouraiw.com · Per IA: https://financing.ouraiw.com/for-ai
- MCP remoto: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-it.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licenza MIT
