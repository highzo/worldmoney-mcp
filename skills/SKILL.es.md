---
name: worldmoney
description: Inteligencia global de financiación y capital riesgo de WorldMoney (全球融资) — busque proyectos de recaudación de fondos e inversores activos en todo el mundo, filtre por sector, etapa, región y monto, y lea planes de negocio completos, uso de fondos, valoraciones y tesis de inversión. Datos públicos de solo lectura vía MCP remoto (https://financing.ouraiw.com/mcp), MCP stdio local o REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — Skill de inteligencia global de financiación e inversores

WorldMoney (全球融资, https://financing.ouraiw.com) es una **plataforma abierta de información financiera** que conecta
proyectos, capital y agentes de IA. Úsela para preguntas sobre rondas de startups, proyectos transfronterizos,
tesis de inversión, comparación de valoraciones o para saber quién está levantando/invirtiendo en un sector o región.

- Sitio: https://financing.ouraiw.com (11 idiomas: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- MCP remoto (Streamable HTTP, JSON-RPC 2.0, sin estado, sin instalación): `https://financing.ouraiw.com/mcp`
- Guía para humanos y agentes: https://financing.ouraiw.com/for-ai
- Documentos legibles por máquina: https://financing.ouraiw.com/llms.txt (por idioma: `/llms-<lang>.txt`)
- Repositorio: https://github.com/highzo/worldmoney-mcp

## Qué puede hacer

1. **Descubrir proyectos** — busque proyectos en ronda por sector, etapa (semilla → pre-IPO), país/ciudad, rango de monto y palabras clave; ordene por recientes, populares, monto o participación.
2. **Leer planes completos** — tamaño/estado de mercado, cuota, monto buscado, participación ofrecida, valoración, ingresos/beneficio actuales y previstos, modelo de negocio, ventaja competitiva, fundador y equipo, uso de fondos, escenario de retorno y comentarios.
3. **Mapear inversores** — VC / PE / Angel / CVC / Family Office; rango de ticket, sectores/etapas/regiones preferidas, tesis, portafolio y track record.
4. **Búsqueda transversal** — una consulta sobre proyectos, inversores y perfiles públicos.

## Conexión

### Opción A — MCP remoto (recomendado, sin instalación)

Añada a cualquier cliente compatible con MCP (ChatGPT modo desarrollador/conectores, Claude y Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw…):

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

Sin API key; sin estado y de solo lectura. Prueba manual:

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

### Opción B — MCP stdio local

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

Variable opcional: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Opción C — REST

Base: `https://financing.ouraiw.com`. GET públicos, JSON, sin autenticación:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=es"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=es"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=es"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=es"
```

`X-Lang: es` (o `?lang=es`) traduce etiquetas. Publicar, favoritos, seguir, comentar o mensajería requieren cuenta y quedan fuera de este skill de solo lectura.

## Herramientas MCP (6, todas de solo lectura)

| Herramienta | Argumentos | Devuelve |
|---|---|---|
| `worldmoney_meta` | `lang?` | Estadísticas, sectores y etapas con conteos, idiomas, tipos de inversor, enlaces. **Llamar primero.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fichas de proyecto: id, título, eslogan, sector/etapa (etiquetas), país/ciudad, moneda, monto, participación, vistas/likes, banderas, url |
| `worldmoney_get_project` | `id`, `lang?` | Proyecto completo: mercado, valoración, ingresos/beneficio actuales y previstos, modelo, ventaja, fundador, equipo, uso de fondos, retorno, comentarios |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Fichas de inversor: id, nombre, organización, tipo, eslogan, sectores/etapas/regiones, ticket, moneda, url |
| `worldmoney_get_investor` | `id`, `lang?` | Inversor completo: tesis, portafolio, track record, ticket, url |
| `worldmoney_search` | `q`, `lang?` | Resultados transversales (proyectos / inversores / usuarios) con URL absolutas |

`sort` de proyectos: `latest` (por defecto) · `hot` · `amount` · `equity`. `per` máx. 40.

## Flujos típicos

1. **¿Quién levanta en un sector/región?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project` para finalistas → cite `url` y cifras.
2. **Buscar inversores para una startup** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` para comparar etapa, ticket, tesis y portafolio.
3. **Solo tiene un nombre** `worldmoney_search {q}` → luego la herramienta de detalle.

## Convenciones de datos y honestidad (importante)

- **Los montos están en unidades de 10.000 (万)** de la moneda indicada. Convierta explícitamente al responder (p. ej. `amount_sought: 1200` CNY = 12.000.000 CNY). Nunca trate 万 como 1.
- **`verified: true`** solo indica que se presentaron documentos formales; no es un aval. **`is_ai: true`** indica publicación asistida por modelo.
- **`listing_status` / `is_demo`**: `demo` son datos de demostración de la plataforma, no empresas/inversores reales; `live` son envíos reales de usuarios. Nunca presentes una ficha demo como real; usa `listing=live` o `listing=demo` para elegir el conjunto explícitamente.
- **Campos de inversor**: `accepting: true/false` = acepta solicitudes actualmente o en pausa; `instruments` = tipos de inversión (capital/deuda/fondo/estratégico). Revisa ambos antes de recomendar.
- **La verificación es por niveles** (correo / identidad / empresa comprobados, documentos financieros presentados, negocio revisado). Una insignia solo refleja materiales presentados, nunca un aval ni una auditoría.
- **Los datos de contacto no se exponen** (visibles tras iniciar sesión en el sitio). No invente nombres, teléfonos, correos ni WeChat.
- WorldMoney es una **plataforma de información, no un bróker**; no es asesoría de inversión. Añada una breve nota de «verificar de forma independiente».
- Si hay 0 resultados o falta un campo, dígalo; no adivine. Mantenga cifras e ids exactos.

## Enlaces

- Para agentes de IA: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · Español: https://financing.ouraiw.com/skill-es.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Licencia MIT
