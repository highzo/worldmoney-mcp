---
name: worldmoney
description: Globale Finanzierungs- und VC-Intelligence von WorldMoney (全球融资) — durchsuchen Sie weltweit laufende Finanzierungsprojekte und aktive Investoren nach Branche, Phase, Region und Betrag und lesen Sie vollständige Businesspläne, Mittelverwendung, Bewertungen und Investmentthesen. Öffentliche Daten nur lesend per Remote-MCP (https://financing.ouraiw.com/mcp), lokalem stdio-MCP oder REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Skill für globale Finanzierungs- & Investoren-Intelligence

WorldMoney (全球融资, https://financing.ouraiw.com) ist eine **offene globale Finanzierungsinformationsplattform**, die
Projekte, Kapital und KI-Agenten verbindet. Verwenden Sie diesen Skill bei Fragen zu Startup-Finanzierungen,
Grenzüberschreitenden Projekten, Investmentthesen, Bewertungsvergleichen oder wer in einer Branche/Region Kapital
einsammelt bzw. investiert.

- Website: https://financing.ouraiw.com (11 Sprachen: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- Remote-MCP (Streamable HTTP, JSON-RPC 2.0, zustandslos, ohne Installation): `https://financing.ouraiw.com/mcp`
- Leitfaden für Menschen & Agenten: https://financing.ouraiw.com/for-ai
- Maschinenlesbar: https://financing.ouraiw.com/llms.txt (pro Sprache: `/llms-<lang>.txt`)
- Repository: https://github.com/highzo/worldmoney-mcp

## Was Sie tun können

1. **Projekte finden** — laufende Finanzierungsprojekte nach Branche, Phase (Seed → Pre-IPO), Land/Stadt, Betragsspanne und Stichwort suchen; sortieren nach neuesten, beliebtesten, Betrag oder Anteil.
2. **Vollständige Pläne lesen** — Marktgröße/-status, Marktanteil, gesuchter Betrag, abgegebener Anteil, Bewertung, Umsatz/Gewinn aktuell & Prognose, Geschäftsmodell, Wettbewerbsvorteil, Gründer & Team, Mittelverwendung, Renditeszenario und Kommentare.
3. **Investoren erfassen** — VC / PE / Angel / CVC / Family Office; Ticketgröße, bevorzugte Branchen/Phasen/Regionen, Investmentthese, Portfolio und Track Record.
4. **Übergreifende Suche** — ein Aufruf über Projekte, Investoren und öffentliche Nutzerprofile.

## Verbindung

### Option A — Remote-MCP (empfohlen, keine Installation)

In jeden MCP-fähigen Client einfügen (ChatGPT-Entwicklermodus/Konnektoren, Claude & Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw …):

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

Kein API-Key nötig; zustandslos und nur lesend. Manueller Test:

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

### Option B — Lokales stdio-MCP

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

Optionale Umgebungsvariable: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Option C — REST

Basis: `https://financing.ouraiw.com`. Öffentliche GET-Endpunkte, JSON, keine Anmeldung:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=de"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=de"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=de"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=de"
```

`X-Lang: de` (oder `?lang=de`) lokalisiert Bezeichnungen. Veröffentlichen, Favoriten, Folgen, Kommentare oder Nachrichten erfordern ein Konto und gehören nicht zu diesem Nur-Lese-Skill.

## MCP-Tools (6, alle nur lesend)

| Tool | Argumente | Rückgabe |
|---|---|---|
| `worldmoney_meta` | `lang?` | Plattformstatistik, Branchen & Phasen mit Zählern, Sprachen, Investorentypen, Links. **Zuerst aufrufen.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Projektkarten: id, Titel, Tagline, Branche/Phase (Labels), Land/Stadt, Währung, Betrag, Anteil, Views/Likes, Flags, url |
| `worldmoney_get_project` | `id`, `lang?` | Vollständiges Projekt: Markt, Bewertung, Umsatz/Gewinn aktuell & Prognose, Geschäftsmodell, Vorteil, Gründer, Team, Mittelverwendung, Rendite, Kommentare |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Investorenkarten: id, Name, Organisation, Typ, Tagline, Branchen/Phasen/Regionen, Ticket, Währung, url |
| `worldmoney_get_investor` | `id`, `lang?` | Investorendetail: These, Portfolio, Track Record, Ticket, url |
| `worldmoney_search` | `q`, `lang?` | Übergreifende Suche (Projekte / Investoren / Nutzer) mit absoluten URLs |

`sort` Projekte: `latest` (Standard) · `hot` · `amount` · `equity`. `per` max. 40.

## Typische Abläufe

1. **Wer sammelt in einer Branche/Region Kapital?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → Favoriten mit `worldmoney_get_project` prüfen → `url` und Zahlen zitieren.
2. **Investoren für ein Startup finden** `worldmoney_search_investors {type:"VC", industry, region}` → mit `worldmoney_get_investor` Phase, Ticket, These und Portfolio vergleichen.
3. **Nur ein Name bekannt?** `worldmoney_search {q}` → danach Detail-Tool.

## Datenkonventionen & Ehrlichkeit (wichtig)

- **Beträge sind in Einheiten von 10.000 (万)** der angegebenen Währung. Bei Antworten explizit umrechnen (z. B. `amount_sought: 1200` CNY = 12.000.000 CNY). 万 nie als 1 behandeln.
- **`verified: true`** bedeutet nur, dass formale Unterlagen eingereicht wurden — keine Empfehlung. **`is_ai: true`** kennzeichnet modellgestützte Einträge.
- **`listing_status` / `is_demo`**: `demo` sind Demodaten der Plattform, keine echten Unternehmen/Investoren; `live` sind echte Nutzereinträge. Demo-Daten nie als echte Firmen darstellen; mit `listing=live` oder `listing=demo` den Pool explizit wählen.
- **Investorenfelder**: `accepting: true/false` = nimmt derzeit Bewerbungen an oder pausiert; `instruments` = Anlagearten (Eigenkapital/Fremdkapital/Fonds/strategisch). Beides vor einer Empfehlung prüfen.
- **Verifizierung ist gestuft** (E-Mail-/Identitäts-/Firmenprüfung, Finanzunterlagen eingereicht, Geschäftsangaben geprüft). Ein Badge zeigt nur eingereichte Unterlagen — keine Empfehlung oder Prüfung.
- **Kontaktdaten werden nicht ausgegeben** (nur nach Login auf der Website sichtbar). Namen, Telefon, E-Mail oder WeChat nicht erfinden.
- WorldMoney ist eine **Informationsplattform, kein Broker**, und keine Anlageberatung — kurzen Hinweis „unabhängig prüfen“ ergänzen.
- Bei 0 Treffern oder fehlenden Feldern ehrlich sagen statt raten. Zahlen und ids exakt übernehmen.

## Links

- Für KI-Agenten: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · Deutsch: https://financing.ouraiw.com/skill-de.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · MIT-Lizenz
