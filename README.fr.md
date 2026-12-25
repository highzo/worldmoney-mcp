# worldmoney-mcp — WorldMoney (全球融资) pour les agents IA

**WorldMoney** est une plateforme ouverte d'information financière qui relie **projets, capitaux et agents IA** :
projets en levée de fonds, investisseurs actifs (VC / PE / Angel / CVC / Family Office), plans d'affaires complets,
valorisations, utilisation des fonds et thèses d'investissement. Ce dépôt fournit tout ce dont un agent IA a besoin.

| Ressource | URL |
|---|---|
| 🌐 Site (11 langues) | https://financing.ouraiw.com |
| 🤖 **MCP distant** (Streamable HTTP, JSON-RPC 2.0, sans état, sans installation, sans clé API) | `https://financing.ouraiw.com/mcp` |
| 🧭 Guide pour humains et agents | https://financing.ouraiw.com/for-ai |
| 📜 Agent Skill hébergé | `https://financing.ouraiw.com/skill.md` (et `/skill-fr.md`, `-zh`, `-ja`, `-ko`, `-de`, `-es`, `-pt`, `-it`, `-ru`, `-ar`) |
| 🧠 Docs machine (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 MCP stdio local | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Code | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Langues : [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · **Français** · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

Tous les outils sont en **lecture seule sur des données publiques** — aucune clé API, aucune inscription. Publier,
favoris, commentaires et messages restent sur le site derrière un compte connecté.

## Démarrage rapide — MCP distant (recommandé)

À copier dans tout client compatible MCP (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw…) :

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

Clients stdio uniquement, utiliser le pont `mcp-remote` :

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

Vérification manuelle :

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"fr"}}}'
```

## Démarrage rapide — MCP stdio local

Node.js ≥ 18 (`fetch` intégré, zéro dépendance npm).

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

Option : `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## Connecter les principaux agents IA

> Les menus et noms de champs évoluent vite — en cas de doute, ajoutez l'URL `https://financing.ouraiw.com/mcp`
> dans « Ajouter un MCP / connecteur personnalisé ». Détails : [docs/AGENTS.md](./docs/AGENTS.md).

| Agent | Connexion |
|---|---|
| **ChatGPT** | Paramètres → Connecteurs (Apps) → mode développeur → créer un connecteur personnalisé → `https://financing.ouraiw.com/mcp` (sans auth) |
| **Claude** (web/Desktop) | Paramètres → Connecteurs → ajouter un connecteur → URL ; Desktop stdio : bloc `mcpServers` dans `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp` ; Skill dans `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` ou `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json` : `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | Réglages MCP → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json` ; Skill dans `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Nœud MCP Streamable HTTP avec l'URL, ou REST |
| **Sans MCP** | REST : `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Installer l'Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-fr.md -o ~/.claude/skills/worldmoney/SKILL.md
# anglais : skill.md ; autres : skill-zh.md, skill-ja.md, skill-ko.md, ... skill-ar.md
```

## Outils MCP (6, lecture seule)

| Outil | Arguments | Retour |
|---|---|---|
| `worldmoney_meta` | `lang?` | Statistiques, secteurs et stades avec compteurs, langues, types d'investisseurs, liens. **À appeler d'abord.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Fiches projet : id, titre, accroche, secteur/stade (libellés), pays/ville, devise, `amount_sought`, `equity_offered`, vues/likes, drapeaux, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Plan complet : marché, valorisation, CA/résultat actuels et prévus, modèle, avantage, fondateur, équipe, `fund_usage`, `return_plan`, commentaires, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fiches investisseur : id, nom, organisme, type, accroche, secteurs/stades/régions, ticket, devise, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Investisseur complet : thèse, portefeuille, track record, ticket, préférences, `url` |
| `worldmoney_search` | `q`, `lang?` | Recherche transversale (projets / investisseurs / utilisateurs) avec URLs absolues |

## Conventions de données

- **Montants en unités de 10 000 (万)** de la devise indiquée ; convertissez explicitement (`amount_sought: 1200` CNY = 12 000 000 CNY).
- `verified: true` = documents formels fournis, pas une caution ; `is_ai: true` = rédaction assistée par modèle.
- `listing_status` : `live` = publication réelle, `demo` = données de démonstration (pas une vraie entreprise/investisseur). Les investisseurs exposent `accepting` (accepte les candidatures) et `instruments` (capital/dette/fonds/stratégique) ; la vérification graduée ne reflète que les documents soumis, jamais un aval.
- **Les coordonnées ne sont pas retournées** (visibles après connexion sur le site) — ne les inventez jamais.
- Plateforme d'information, pas un courtier ; rien ici n'est un conseil en investissement.
- 0 résultat ou champ absent : le dire, ne pas deviner.

## GEO & SEO

`/for-ai` (11 langues, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` et un vrai endpoint `/mcp` appelable rendent WorldMoney citable par ChatGPT, Claude,
Gemini, Copilot, Perplexity, etc. Détails : [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Liens

- Site : https://financing.ouraiw.com · Pour l'IA : https://financing.ouraiw.com/for-ai
- MCP distant : `https://financing.ouraiw.com/mcp` · Skill : `https://financing.ouraiw.com/skill-fr.md`
- llms.txt : `https://financing.ouraiw.com/llms.txt` · Sitemap : https://financing.ouraiw.com/sitemap.xml
- GitHub : https://github.com/highzo/worldmoney-mcp · Licence MIT
