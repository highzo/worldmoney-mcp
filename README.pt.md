# worldmoney-mcp — WorldMoney (全球融资) para agentes de IA

**WorldMoney** é uma plataforma aberta de informação financeira que conecta **projetos, capital e agentes de IA**:
projetos em captação, investidores ativos (VC / PE / Angel / CVC / Family Office), planos de negócios completos,
valuations, uso dos recursos e teses de investimento. Este repositório reúne tudo o que um agente de IA precisa.

| Recurso | URL |
|---|---|
| 🌐 Site (11 idiomas) | https://financing.ouraiw.com |
| 🤖 **MCP remoto** (Streamable HTTP, JSON-RPC 2.0, sem estado, sem instalação, sem API key) | `https://financing.ouraiw.com/mcp` |
| 🧭 Guia para humanos e agentes | https://financing.ouraiw.com/for-ai |
| 📜 Agent Skill hospedado | `https://financing.ouraiw.com/skill.md` (e `/skill-pt.md`, `-zh`, `-ja`, `-ko`, `-fr`, `-de`, `-es`, `-it`, `-ru`, `-ar`) |
| 🧠 Docs para máquinas (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 MCP stdio local | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Código | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Idiomas: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · **Português** · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

Todas as ferramentas são **dados públicos somente leitura** — sem API key, sem cadastro. Publicar, favoritos,
comentários e mensagens ficam no site com conta autenticada.

## Início rápido — MCP remoto (recomendado)

Cole em qualquer cliente compatível com MCP (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw…):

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

Clientes apenas stdio: use a ponte `mcp-remote`:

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

Teste manual:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"pt"}}}'
```

## Início rápido — MCP stdio local

Node.js ≥ 18 (`fetch` embutido, sem dependências npm).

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

## Conectar os principais agentes de IA

> Menus e campos mudam com frequência — se não encaixar, adicione a URL `https://financing.ouraiw.com/mcp` em «Adicionar MCP / conector personalizado». Detalhes: [docs/AGENTS.md](./docs/AGENTS.md).

| Agente | Conexão |
|---|---|
| **ChatGPT** | Configurações → Conectores (Apps) → modo desenvolvedor → conector personalizado → `https://financing.ouraiw.com/mcp` (sem auth) |
| **Claude** | Configurações → Conectores → conector personalizado → URL; Desktop stdio: bloco `mcpServers` em `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`; Skill em `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` ou `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | Configurações MCP → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`; Skill em `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Nó MCP Streamable HTTP com a URL, ou REST |
| **Sem MCP** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Instalar o Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-pt.md -o ~/.claude/skills/worldmoney/SKILL.md
# inglês: skill.md; outros: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## Ferramentas MCP (6, somente leitura)

| Ferramenta | Argumentos | Retorna |
|---|---|---|
| `worldmoney_meta` | `lang?` | Estatísticas, setores e estágios com contagens, idiomas, tipos de investidor, links. **Chamar primeiro.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Cartões de projeto: id, título, slogan, setor/estágio (rótulos), país/cidade, moeda, `amount_sought`, `equity_offered`, views/likes, flags, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Plano completo: mercado, valuation, receita/lucro atuais e projetados, modelo, vantagem, fundador, equipe, `fund_usage`, `return_plan`, comentários, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Cartões de investidor: id, nome, organização, tipo, slogan, setores/estágios/regiões, ticket, moeda, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Investidor completo: tese, portfólio, track record, ticket, preferências, `url` |
| `worldmoney_search` | `q`, `lang?` | Busca integrada (projetos / investidores / usuários) com URLs absolutas |

## Convenções de dados

- **Valores em unidades de 10.000 (万)** da moeda informada; converta explicitamente (`amount_sought: 1200` CNY = 12.000.000 CNY).
- `verified: true` = apenas documentos formais enviados, não é aval; `is_ai: true` = redação assistida por modelo.
- `listing_status`: `live` = envio real, `demo` = dados de demonstração (não é empresa/investidor real). Investidores expõem `accepting` (aceita inscrições) e `instruments` (capital/dívida/fundo/estratégico); a verificação em níveis reflete apenas documentos enviados, nunca um aval.
- **Contatos não são retornados** (visíveis após login no site) — nunca invente.
- Plataforma de informação, não corretora; nada aqui é aconselhamento de investimento.
- 0 resultados ou campo ausente: diga, não adivinhe.

## GEO e SEO

`/for-ai` (11 idiomas, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` e um endpoint `/mcp` real tornam a WorldMoney citável por ChatGPT, Claude, Gemini,
Copilot, Perplexity etc. Detalhes: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Links

- Site: https://financing.ouraiw.com · Para IA: https://financing.ouraiw.com/for-ai
- MCP remoto: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-pt.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licença MIT
