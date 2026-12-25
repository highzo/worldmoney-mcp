---
name: worldmoney
description: Intelligence globale su finanziamenti e venture capital di WorldMoney (全球融资) — cerca progetti di raccolta fondi e investitori attivi nel mondo, filtra per settore, fase, regione e importo, e leggi business plan completi, uso dei fondi, valutazioni e tesi di investimento. Dati pubblici in sola lettura via MCP remoto (https://financing.ouraiw.com/mcp), MCP stdio locale o REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Skill di intelligence globale su finanziamenti e investitori

WorldMoney (全球融资, https://financing.ouraiw.com) è una **piattaforma aperta di informazione finanziaria** che collega
progetti, capitali e agenti IA. Usa questa skill per domande su round di startup, progetti transfrontalieri, tesi di
investimento, confronti di valutazione o per sapere chi sta raccogliendo/investendo in un settore o regione.

- Sito: https://financing.ouraiw.com (11 lingue: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- MCP remoto (Streamable HTTP, JSON-RPC 2.0, stateless, senza installazione): `https://financing.ouraiw.com/mcp`
- Guida per umani e agenti: https://financing.ouraiw.com/for-ai
- Documenti leggibili dalle macchine: https://financing.ouraiw.com/llms.txt (per lingua: `/llms-<lang>.txt`)
- Repository: https://github.com/highzo/worldmoney-mcp

## Cosa puoi fare

1. **Scoprire progetti** — cerca progetti in raccolta per settore, fase (seed → pre-IPO), paese/città, intervallo di importo e parole chiave; ordina per recenti, popolari, importo o quota.
2. **Leggere i piani completi** — dimensione/stato del mercato, quota, importo richiesto, quota offerta, valutazione, ricavi/utili attuali e previsti, modello di business, vantaggio competitivo, fondatore e team, uso dei fondi, scenario di ritorno e commenti.
3. **Mappare gli investitori** — VC / PE / Angel / CVC / Family Office; ticket, settori/fasi/regioni preferiti, tesi, portafoglio e track record.
4. **Ricerca trasversale** — una query su progetti, investitori e profili pubblici.

## Connessione

### Opzione A — MCP remoto (consigliato, senza installazione)

Aggiungi a qualsiasi client compatibile MCP (ChatGPT modalità sviluppatore/connettori, Claude e Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw…):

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

Nessuna API key; stateless e in sola lettura. Verifica manuale:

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

### Opzione B — MCP stdio locale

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

Variabile opzionale: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Opzione C — REST

Base: `https://financing.ouraiw.com`. GET pubblici, JSON, senza autenticazione:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=it"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=it"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=it"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=it"
```

`X-Lang: it` (o `?lang=it`) traduce le etichette. Pubblicare, preferiti, follow, commenti o messaggi richiedono un account e non fanno parte di questa skill in sola lettura.

## Strumenti MCP (6, tutti in sola lettura)

| Strumento | Argomenti | Restituisce |
|---|---|---|
| `worldmoney_meta` | `lang?` | Statistiche, settori e fasi con conteggi, lingue, tipi di investitore, link. **Chiama prima.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Schede progetto: id, titolo, tagline, settore/fase (etichette), paese/città, valuta, importo, quota, views/like, flag, url |
| `worldmoney_get_project` | `id`, `lang?` | Progetto completo: mercato, valutazione, ricavi/utili attuali e previsti, modello, vantaggio, fondatore, team, uso fondi, ritorno, commenti |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Schede investitore: id, nome, organizzazione, tipo, tagline, settori/fasi/regioni, ticket, valuta, url |
| `worldmoney_get_investor` | `id`, `lang?` | Investitore completo: tesi, portafoglio, track record, ticket, url |
| `worldmoney_search` | `q`, `lang?` | Ricerca trasversale (progetti / investitori / utenti) con URL assoluti |

`sort` progetti: `latest` (predefinito) · `hot` · `amount` · `equity`. `per` max 40.

## Flussi tipici

1. **Chi raccoglie in un settore/regione?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project` sui finalisti → cita `url` e numeri.
2. **Trovare investitori per una startup** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` per confrontare fase, ticket, tesi e portafoglio.
3. **Hai solo un nome** `worldmoney_search {q}` → poi lo strumento di dettaglio.

## Convenzioni sui dati e onestà (importante)

- **Gli importi sono in unità di 10.000 (万)** della valuta indicata. Converti esplicitamente nelle risposte (es. `amount_sought: 1200` CNY = 12.000.000 CNY). Non trattare mai 万 come 1.
- **`verified: true`** indica solo presentazione di documenti formali, non un avallo. **`is_ai: true`** segnala annunci redatti con un modello.
- **`listing_status` / `is_demo`**: `demo` sono dati dimostrativi della piattaforma, non aziende/investitori reali; `live` sono invii reali degli utenti. Non presentare mai una scheda demo come reale; usa `listing=live` o `listing=demo` per scegliere esplicitamente.
- **Campi investitore**: `accepting: true/false` = accetta candidature o è in pausa; `instruments` = tipi di investimento (equity/debito/fondo/strategico). Verifica entrambi prima di consigliare.
- **La verifica è a livelli** (email / identità / azienda controllati, documenti finanziari inviati, attività esaminata). Un badge riflette solo i materiali inviati, mai un avallo o un audit.
- **I contatti non vengono esposti** (visibili dopo il login sul sito). Non inventare nomi, telefoni, email o WeChat.
- WorldMoney è una **piattaforma informativa, non un broker**; non è consulenza finanziaria — aggiungi una breve nota «verificare autonomamente».
- Se 0 risultati o campi mancanti, dillo; non indovinare. Mantieni numeri e id esatti.

## Link

- Per agenti IA: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · Italiano: https://financing.ouraiw.com/skill-it.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licenza MIT
