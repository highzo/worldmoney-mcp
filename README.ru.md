# worldmoney-mcp — WorldMoney (全球融资) для ИИ-агентов

**WorldMoney** — открытая глобальная информационная платформа финансирования, связывающая **проекты, капитал и ИИ-агентов**:
активные проекты на стадии сбора средств, инвесторы (VC / PE / Angel / CVC / Family Office), полные бизнес-планы,
оценки, использование средств и инвестиционные тезисы. В этом репозитории — всё, что нужно ИИ-агенту.

| Ресурс | URL |
|---|---|
| 🌐 Сайт (11 языков) | https://financing.ouraiw.com |
| 🤖 **Удалённый MCP** (Streamable HTTP, JSON-RPC 2.0, без состояния, без установки и API-ключа) | `https://financing.ouraiw.com/mcp` |
| 🧭 Руководство для людей и агентов | https://financing.ouraiw.com/for-ai |
| 📜 Размещённый Agent Skill | `https://financing.ouraiw.com/skill.md` (и `/skill-ru.md`, `-zh`, `-ja`, `-ko`, `-fr`, `-de`, `-es`, `-pt`, `-it`, `-ar`) |
| 🧠 Машиночитаемые документы (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 Локальный stdio MCP | `npx -y github:highzo/worldmoney-mcp` |
| 📦 Код | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

Языки: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · **Русский** · [العربية](./README.ar.md)

Все инструменты — **публичные данные только для чтения**; API-ключ и регистрация не нужны. Публикация, избранное,
комментарии и сообщения — на сайте после входа.

## Быстрый старт — удалённый MCP (рекомендуется)

Вставьте в любой MCP-совместимый клиент (Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw…):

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

Клиентам только со stdio — мост `mcp-remote`:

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

Проверка вручную:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"ru"}}}'
```

## Быстрый старт — локальный stdio MCP

Node.js ≥ 18 (встроенный `fetch`, без npm-зависимостей).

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

Опционально: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## Подключение основных ИИ-агентов

> Названия меню и полей часто меняются — если не подходит, укажите URL `https://financing.ouraiw.com/mcp` в «Добавить MCP / пользовательский коннектор». Подробности: [docs/AGENTS.md](./docs/AGENTS.md).

| Агент | Подключение |
|---|---|
| **ChatGPT** | Настройки → Коннекторы (Apps) → режим разработчика → пользовательский коннектор → `https://financing.ouraiw.com/mcp` (без авторизации) |
| **Claude** | Настройки → Коннекторы → пользовательский коннектор → URL; Desktop stdio: блок `mcpServers` в `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`; Skill в `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` или `.cursor/mcp.json` → `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` → `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | Настройки MCP → `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`; Skill в `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Узел MCP Streamable HTTP с URL или REST |
| **Без MCP** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Установка Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-ru.md -o ~/.claude/skills/worldmoney/SKILL.md
# английский: skill.md; другие: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## Инструменты MCP (6, только чтение)

| Инструмент | Аргументы | Возвращает |
|---|---|---|
| `worldmoney_meta` | `lang?` | Статистика, отрасли и стадии со счётчиками, языки, типы инвесторов, ссылки. **Вызывать первым.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | Карточки проектов: id, название, слоган, отрасль/стадия (подписи), страна/город, валюта, `amount_sought`, `equity_offered`, просмотры/лайки, флаги, `url` |
| `worldmoney_get_project` | `id`, `lang?` | Полный план: рынок, оценка, выручка/прибыль (текущие и прогноз), модель, преимущество, основатель, команда, `fund_usage`, `return_plan`, комментарии, `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Карточки инвесторов: id, имя, организация, тип, слоган, отрасли/стадии/регионы, чек, валюта, `url` |
| `worldmoney_get_investor` | `id`, `lang?` | Инвестор полностью: тезис, портфель, трек-рекорд, чек, предпочтения, `url` |
| `worldmoney_search` | `q`, `lang?` | Сквозной поиск (проекты / инвесторы / пользователи) с абсолютными URL |

## Правила данных

- **Суммы в единицах по 10 000 (万)** указанной валюты; пересчитывайте явно (`amount_sought: 1200` CNY = 12 000 000 CNY).
- `verified: true` = только поданы формальные документы, не рекомендация; `is_ai: true` = текст составлен с помощью модели.
- `listing_status`: `live` — реальная публикация, `demo` — демоданные (не реальная компания/инвестор). У инвесторов есть `accepting` (принимает заявки) и `instruments` (доля/долг/фонд/стратегический); многоуровневая верификация отражает лишь поданные материалы, не рекомендацию.
- **Контакты не возвращаются** (видны после входа на сайт) — не выдумывайте их.
- Информационная платформа, не брокер; это не инвестиционная рекомендация.
- При 0 результатах или отсутствии поля — скажите честно, не угадывайте.

## GEO и SEO

`/for-ai` (11 языков, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml` и реально вызываемый `/mcp` делают WorldMoney цитируемой для ChatGPT, Claude, Gemini,
Copilot, Perplexity и др. Подробнее: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## Ссылки

- Сайт: https://financing.ouraiw.com · Для ИИ: https://financing.ouraiw.com/for-ai
- Удалённый MCP: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-ru.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Лицензия MIT
