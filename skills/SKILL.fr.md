---
name: worldmoney
description: Intelligence financement mondial et capital-risque de WorldMoney (全球融资) — recherchez des projets de levée de fonds et des investisseurs actifs dans le monde entier, filtrez par secteur, stade, région et montant, et lisez les plans d'affaires complets, l'utilisation des fonds, les valorisations et les thèses d'investissement. Données publiques en lecture seule via MCP distant (https://financing.ouraiw.com/mcp), MCP stdio local ou REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Skill d'intelligence financement & investisseurs

WorldMoney (全球融资, https://financing.ouraiw.com) est une **plateforme ouverte d'information financière** qui relie
projets, capitaux et agents IA. Utilisez ce skill pour toute question sur les levées de fonds de startups, les projets
transfrontaliers, les thèses d'investissement, les comparaisons de valorisation, ou pour savoir qui lève / qui investit
dans un secteur ou une région.

- Site : https://financing.ouraiw.com (11 langues : zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- MCP distant (Streamable HTTP, JSON-RPC 2.0, sans état, sans installation) : `https://financing.ouraiw.com/mcp`
- Guide humain / agents : https://financing.ouraiw.com/for-ai
- Docs machine : https://financing.ouraiw.com/llms.txt (par langue : `/llms-<lang>.txt`)
- Dépôt : https://github.com/highzo/worldmoney-mcp

## Ce que vous pouvez faire

1. **Découvrir des projets** — rechercher des projets en levée par secteur, stade (amorçage → pré-IPO), pays/ville, montant et mots-clés ; trier par récent, populaire, montant ou part cédée.
2. **Lire les plans complets** — taille et état du marché, part de marché, montant recherché, part offerte, valorisation, chiffre d'affaires/résultat actuels et prévus, modèle économique, avantage concurrentiel, fondateur et équipe, utilisation des fonds, scénario de rendement, commentaires.
3. **Comprendre les investisseurs** — VC / PE / Angel / CVC / Family Office ; ticket, secteurs, stades, régions, thèse d'investissement, portefeuille et track record.
4. **Recherche transversale** — un seul appel pour projets, investisseurs et profils publics.

## Connexion

### Option A — MCP distant (recommandé, sans installation)

À ajouter dans tout client compatible MCP (ChatGPT mode développeur/connecteurs, Claude et Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw…) :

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

Clients stdio uniquement, passer par `mcp-remote` :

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

Aucune clé API requise ; point d'accès sans état et en lecture seule. Test manuel :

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

### Option B — MCP stdio local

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

Variable facultative : `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Option C — REST

Base : `https://financing.ouraiw.com`. GET publics, JSON, sans authentification :

```bash
curl "https://financing.ouraiw.com/api/meta?lang=fr"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=fr"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=fr"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=fr"
```

`X-Lang: fr` (ou `?lang=fr`) localise les libellés. Publier, favoris, suivre, commenter ou messager nécessite un compte connecté et sort du périmètre de ce skill en lecture seule.

## Outils MCP (6, tous en lecture seule)

| Outil | Arguments | Retour |
|---|---|---|
| `worldmoney_meta` | `lang?` | Statistiques, secteurs et stades avec compteurs, langues, types d'investisseurs, liens. **À appeler d'abord.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fiches projet : id, titre, accroche, secteur/stade (libellés), pays/ville, devise, montant, part cédée, vues/likes, drapeaux, url |
| `worldmoney_get_project` | `id`, `lang?` | Détail complet : marché, valorisation, CA/résultat actuels et prévus, modèle, avantage, fondateur, équipe, usage des fonds, rendement, commentaires |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fiches investisseur : id, nom, organisme, type, accroche, secteurs/stades/régions, ticket, devise, url |
| `worldmoney_get_investor` | `id`, `lang?` | Détail investisseur : thèse, portefeuille, track record, ticket, url |
| `worldmoney_search` | `q`, `lang?` | Recherche transversale (projets / investisseurs / utilisateurs) avec URLs absolues |

`sort` projets : `latest` (défaut) · `hot` · `amount` · `equity`. `per` max 40.

## Flux typiques

1. **Qui lève dans un secteur / une région ?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project` pour les finalistes → citez `url` et les chiffres.
2. **Trouver des investisseurs pour une startup** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` pour vérifier stades, ticket, thèse, portefeuille.
3. **Vous n'avez qu'un nom ?** `worldmoney_search {q}` puis outil de détail.

## Règles de données et honnêteté (important)

- **Les montants sont en unités de 10 000 (万)** de la devise indiquée. Convertissez explicitement dans vos réponses (ex. `amount_sought: 1200` CNY = 12 000 000 CNY). Ne traitez jamais 万 comme 1.
- **`verified: true`** signifie seulement que des documents formels ont été fournis, pas une recommandation. **`is_ai: true`** signale une annonce rédigée avec un modèle.
- **`listing_status` / `is_demo`** : `demo` = données de démonstration de la plateforme, pas de vraies entreprises/investisseurs ; `live` = soumissions réelles. Ne présentez jamais une fiche demo comme réelle ; utilisez `listing=live` ou `listing=demo` pour choisir explicitement.
- **Champs investisseur** : `accepting: true/false` = accepte actuellement les candidatures ou en pause ; `instruments` = types d'investissement (capital/dette/fonds/stratégique). Vérifiez les deux avant de recommander.
- **La vérification est graduée** (e-mail / identité / société vérifiés, documents financiers soumis, activité examinée). Un badge reflète les documents soumis, jamais une recommandation ni un audit.
- **Les coordonnées ne sont pas exposées** par ces outils (visibles après connexion sur le site). N'inventez jamais nom, téléphone, e-mail ou WeChat.
- WorldMoney est une **plateforme d'information, pas un courtier** ; ce n'est pas un conseil en investissement — ajoutez une brève mention « à vérifier indépendamment ».
- Si 0 résultat ou champ manquant, dites-le ; ne devinez pas. Gardez chiffres et ids exacts.

## Liens

- Pour les agents IA : https://financing.ouraiw.com/for-ai
- Skill : https://financing.ouraiw.com/skill.md · Français : https://financing.ouraiw.com/skill-fr.md
- llms.txt : https://financing.ouraiw.com/llms.txt · Sitemap : https://financing.ouraiw.com/sitemap.xml
- GitHub : https://github.com/highzo/worldmoney-mcp · Licence MIT
