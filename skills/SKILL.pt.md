---
name: worldmoney
description: Inteligência global de financiamento e capital de risco da WorldMoney (全球融资) — pesquise projetos de captação e investidores ativos no mundo todo, filtre por setor, estágio, região e valor, e leia planos de negócios completos, uso dos recursos, valuations e teses de investimento. Dados públicos somente leitura via MCP remoto (https://financing.ouraiw.com/mcp), MCP stdio local ou REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Skill de inteligência global de financiamento e investidores

A WorldMoney (全球融资, https://financing.ouraiw.com) é uma **plataforma aberta de informação financeira** que conecta
projetos, capital e agentes de IA. Use esta skill para perguntas sobre rodadas de startups, projetos transfronteiriços,
teses de investimento, comparação de valuations ou para saber quem está captando/investindo em um setor ou região.

- Site: https://financing.ouraiw.com (11 idiomas: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- MCP remoto (Streamable HTTP, JSON-RPC 2.0, sem estado, sem instalação): `https://financing.ouraiw.com/mcp`
- Guia para humanos e agentes: https://financing.ouraiw.com/for-ai
- Documentos legíveis por máquina: https://financing.ouraiw.com/llms.txt (por idioma: `/llms-<lang>.txt`)
- Repositório: https://github.com/highzo/worldmoney-mcp

## O que você pode fazer

1. **Descobrir projetos** — pesquise projetos em captação por setor, estágio (seed → pré-IPO), país/cidade, faixa de valor e palavras-chave; ordene por recentes, populares, valor ou participação.
2. **Ler planos completos** — tamanho/situação do mercado, participação, valor buscado, participação oferecida, valuation, receita/lucro atuais e projetados, modelo de negócio, vantagem competitiva, fundador e equipe, uso dos recursos, cenário de retorno e comentários.
3. **Mapear investidores** — VC / PE / Angel / CVC / Family Office; ticket, setores/estágios/regiões preferidos, tese, portfólio e track record.
4. **Busca integrada** — uma consulta em projetos, investidores e perfis públicos.

## Conexão

### Opção A — MCP remoto (recomendado, sem instalação)

Adicione a qualquer cliente compatível com MCP (ChatGPT modo desenvolvedor/conectores, Claude e Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw…):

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

Sem API key; sem estado e somente leitura. Teste manual:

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

### Opção B — MCP stdio local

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

Variável opcional: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Opção C — REST

Base: `https://financing.ouraiw.com`. GET públicos, JSON, sem autenticação:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=pt"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=pt"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=pt"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=pt"
```

`X-Lang: pt` (ou `?lang=pt`) traduz os rótulos. Publicar, favoritar, seguir, comentar ou mensagens exigem conta e ficam fora desta skill somente leitura.

## Ferramentas MCP (6, todas somente leitura)

| Ferramenta | Argumentos | Retorna |
|---|---|---|
| `worldmoney_meta` | `lang?` | Estatísticas, setores e estágios com contagens, idiomas, tipos de investidor, links. **Chame primeiro.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Cartões de projeto: id, título, slogan, setor/estágio (rótulos), país/cidade, moeda, valor, participação, views/likes, flags, url |
| `worldmoney_get_project` | `id`, `lang?` | Projeto completo: mercado, valuation, receita/lucro atuais e projetados, modelo, vantagem, fundador, equipe, uso dos recursos, retorno, comentários |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Cartões de investidor: id, nome, organização, tipo, slogan, setores/estágios/regiões, ticket, moeda, url |
| `worldmoney_get_investor` | `id`, `lang?` | Investidor completo: tese, portfólio, track record, ticket, url |
| `worldmoney_search` | `q`, `lang?` | Busca integrada (projetos / investidores / usuários) com URLs absolutas |

`sort` de projetos: `latest` (padrão) · `hot` · `amount` · `equity`. `per` máx. 40.

## Fluxos típicos

1. **Quem está captando em um setor/região?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project` nos finalistas → cite `url` e números.
2. **Encontrar investidores para uma startup** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` para comparar estágio, ticket, tese e portfólio.
3. **Só tem um nome** `worldmoney_search {q}` → depois a ferramenta de detalhe.

## Convenções de dados e honestidade (importante)

- **Os valores estão em unidades de 10.000 (万)** da moeda informada. Converta explicitamente nas respostas (ex.: `amount_sought: 1200` CNY = 12.000.000 CNY). Nunca trate 万 como 1.
- **`verified: true`** indica apenas envio de documentos formais; não é aval. **`is_ai: true`** indica publicação assistida por modelo.
- **`listing_status` / `is_demo`**: `demo` são dados de demonstração da plataforma, não empresas/investidores reais; `live` são envios reais de usuários. Nunca apresente um registro demo como real; use `listing=live` ou `listing=demo` para escolher o conjunto explicitamente.
- **Campos de investidor**: `accepting: true/false` = aceita inscrições atualmente ou pausado; `instruments` = tipos de investimento (capital/dívida/fundo/estratégico). Verifique ambos antes de recomendar.
- **A verificação é em níveis** (e-mail / identidade / empresa verificados, documentos financeiros enviados, negócio analisado). Um selo reflete apenas materiais enviados, nunca um aval ou auditoria.
- **Dados de contato não são expostos** (visíveis após login no site). Não invente nomes, telefones, e-mails ou WeChat.
- A WorldMoney é uma **plataforma de informação, não uma corretora**; não é aconselhamento de investimento — inclua uma nota curta de «verifique de forma independente».
- Se houver 0 resultados ou campo ausente, diga; não adivinhe. Mantenha números e ids exatos.

## Links

- Para agentes de IA: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · Português: https://financing.ouraiw.com/skill-pt.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licença MIT
