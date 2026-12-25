# worldmoney-mcp — WorldMoney (全球融资) para agentes de IA

**WorldMoney** es una plataforma abierta de información financiera que conecta **proyectos, capital y agentes de IA**:
proyectos en ronda, inversores activos (VC / PE / Angel / CVC / Family Office), planes de negocio completos, valoraciones,
uso de fondos y tesis de inversión. Este repositorio reúne todo lo que un agente de IA necesita para usarla.

| Recurso | URL |
|---|---|
| 🌐 Sitio (11 idiomas) | https://financing.ouraiw.com |
| 🤖 **MCP remoto** (Streamable HTTP, JSON-RPC 2.0, sin estado, sin instalación, sin API key) | `https://financing.ouraiw.com/mcp` |
| 🧭 Guía para humanos y agentes | https://financing.ouraiw.com/for-ai |
| 📜 Agent Skill alojado | `https://financing.ouraiw.com/skill.md` (y `/skill-es.md`, `-zh`, `-ja`, `-ko`, `-fr`, `-de`, `-pt`, `-it`, `-ru`, `-ar`) |
| 🧠 Docs para máquinas (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 MCP stdio local | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Código | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Idiomas: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · **Español** · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

Todas las herramientas son **datos públicos de solo lectura** — sin API key ni registro. Publicar, favoritos,
comentarios y mensajes quedan en el sitio con cuenta iniciada.

## Inicio rápido — MCP remoto (recomendado)

Pegue en cualquier cliente compatible con MCP (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw…):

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

Clientes solo stdio: use el puente `mcp-remote`:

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

Prueba manual:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"es"}}}'
```

## Inicio rápido — MCP stdio local

Node.js ≥ 18 (`fetch` integrado, sin dependencias npm).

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

Opcional: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## Conectar los principales agentes de IA

> Los menús y nombres de campos cambian rápido — si no encaja, añada la URL `https://financing.ouraiw.com/mcp` en «Añadir MCP / conector personalizado». Detalles: [docs/AGENTS.md](./docs/AGENTS.md).

| Agente | Conexión |
|---|---|
| **ChatGPT** | Ajustes → Conectores (Apps) → modo desarrollador → conector personalizado → `https://financing.ouraiw.com/mcp` (sin auth) |
| **Claude** | Ajustes → Conectores → conector personalizado → URL; Desktop stdio: bloque `mcpServers` en `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`; Skill en `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` o `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | Ajustes MCP → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`; Skill en `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Nodo MCP Streamable HTTP con la URL, o REST |
| **Sin MCP** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Instalar el Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-es.md -o ~/.claude/skills/worldmoney/SKILL.md
# inglés: skill.md; otros: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## Herramientas MCP (6, solo lectura)

| Herramienta | Argumentos | Devuelve |
|---|---|---|
| `worldmoney_meta` | `lang?` | Estadísticas, sectores y etapas con conteos, idiomas, tipos de inversor, enlaces. **Llamar primero.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Fichas de proyecto: id, título, eslogan, sector/etapa (etiquetas), país/ciudad, moneda, `amount_sought`, `equity_offered`, vistas/likes, banderas, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Plan completo: mercado, valoración, ingresos/beneficio actuales y previstos, modelo, ventaja, fundador, equipo, `fund_usage`, `return_plan`, comentarios, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fichas de inversor: id, nombre, organización, tipo, eslogan, sectores/etapas/regiones, ticket, moneda, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Inversor completo: tesis, portafolio, track record, ticket, preferencias, `url` |
| `worldmoney_search` | `q`, `lang?` | Búsqueda transversal (proyectos / inversores / usuarios) con URL absolutas |

## Convenciones de datos

- **Los montos van en unidades de 10.000 (万)** de la moneda indicada; convierta explícitamente (`amount_sought: 1200` CNY = 12.000.000 CNY).
- `verified: true` = solo se presentaron documentos formales, no es aval; `is_ai: true` = redacción asistida por modelo.
- `listing_status`: `live` = envío real, `demo` = datos de demostración (no es una empresa/inversor real). Los inversores exponen `accepting` (acepta solicitudes) e `instruments` (capital/deuda/fondo/estratégico); la verificación por niveles solo refleja documentos presentados, nunca un aval.
- **Los contactos no se devuelven** (visibles tras iniciar sesión en el sitio) — nunca los invente.
- Plataforma de información, no un bróker; nada de esto es asesoría de inversión.
- Si hay 0 resultados o falta un campo, dígalo; no adivine.

## GEO y SEO

`/for-ai` (11 idiomas, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` y un endpoint `/mcp` realmente invocable hacen que WorldMoney sea citable por ChatGPT,
Claude, Gemini, Copilot, Perplexity, etc. Detalles: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Enlaces

- Sitio: https://financing.ouraiw.com · Para IA: https://financing.ouraiw.com/for-ai
- MCP remoto: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-es.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licencia MIT
