---
name: worldmoney
description: Глобальная аналитика финансирования и венчурного капитала от WorldMoney (全球融资) — поиск активных проектов и инвесторов по всему миру с фильтрами по отрасли, стадии, региону и сумме; полные бизнес-планы, использование средств, оценки и инвестиционные тезисы. Публичные данные только для чтения: удалённый MCP (https://financing.ouraiw.com/mcp), локальный stdio MCP или REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — навык аналитики финансирования и инвесторов

WorldMoney (全球融资, https://financing.ouraiw.com) — **открытая глобальная информационная платформа финансирования**,
связывающая проекты, капитал и ИИ-агентов. Используйте навык для вопросов о раундах стартапов, трансграничных
проектах, инвестиционных тезисах, сравнении оценок или о том, кто привлекает/инвестирует в отрасли или регионе.

- Сайт: https://financing.ouraiw.com (11 языков: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- Удалённый MCP (Streamable HTTP, JSON-RPC 2.0, без состояния, без установки): `https://financing.ouraiw.com/mcp`
- Руководство для людей и агентов: https://financing.ouraiw.com/for-ai
- Машиночитаемые документы: https://financing.ouraiw.com/llms.txt (по языкам: `/llms-<lang>.txt`)
- Репозиторий: https://github.com/highzo/worldmoney-mcp

## Что можно делать

1. **Находить проекты** — поиск проектов по отрасли, стадии (посев → pre-IPO), стране/городу, диапазону суммы и ключевым словам; сортировка: новые, популярные, сумма, доля.
2. **Читать полные планы** — объём/состояние рынка, доля, привлекаемая сумма, предлагаемая доля, оценка, текущая и прогнозная выручка/прибыль, бизнес-модель, конкурентное преимущество, основатель и команда, использование средств, сценарий возврата и комментарии.
3. **Изучать инвесторов** — VC / PE / Angel / CVC / Family Office; диапазон чеков, предпочитаемые отрасли/стадии/регионы, тезис, портфель и трек-рекорд.
4. **Сквозной поиск** — один запрос по проектам, инвесторам и публичным профилям.

## Подключение

### Вариант A — удалённый MCP (рекомендуется, без установки)

Добавьте в любой MCP-совместимый клиент (ChatGPT режим разработчика/коннекторы, Claude и Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw…):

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

Для клиентов только stdio — мост `mcp-remote`:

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

API-ключ не нужен; без состояния, только чтение. Проверка вручную:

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

### Вариант B — локальный stdio MCP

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

Необязательная переменная: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### Вариант C — REST

База: `https://financing.ouraiw.com`. Публичные GET, JSON, без авторизации:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=ru"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=ru"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=ru"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=ru"
```

`X-Lang: ru` (или `?lang=ru`) локализует подписи. Публикация, избранное, подписки, комментарии и сообщения требуют аккаунта и не входят в этот навык только для чтения.

## Инструменты MCP (6, только чтение)

| Инструмент | Аргументы | Возвращает |
|---|---|---|
| `worldmoney_meta` | `lang?` | Статистика платформы, отрасли и стадии со счётчиками, языки, типы инвесторов, ссылки. **Вызывать первым.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Карточки проектов: id, название, слоган, отрасль/стадия (подписи), страна/город, валюта, сумма, доля, просмотры/лайки, флаги, url |
| `worldmoney_get_project` | `id`, `lang?` | Полный проект: рынок, оценка, выручка/прибыль (текущие и прогноз), модель, преимущество, основатель, команда, использование средств, возврат, комментарии |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | Карточки инвесторов: id, имя, организация, тип, слоган, отрасли/стадии/регионы, чек, валюта, url |
| `worldmoney_get_investor` | `id`, `lang?` | Полный инвестор: тезис, портфель, трек-рекорд, чек, url |
| `worldmoney_search` | `q`, `lang?` | Сквозной поиск (проекты / инвесторы / пользователи) с абсолютными URL |

`sort` проектов: `latest` (по умолчанию) · `hot` · `amount` · `equity`. `per` до 40.

## Типовые сценарии

1. **Кто привлекает средства в отрасли/регионе?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → `worldmoney_get_project` для финалистов → цитируйте `url` и цифры.
2. **Найти инвесторов для стартапа** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` для сравнения стадий, чека, тезиса и портфеля.
3. **Есть только название** `worldmoney_search {q}` → затем инструмент деталей.

## Правила данных и честность (важно)

- **Суммы указаны в единицах по 10 000 (万)** указанной валюты. Явно пересчитывайте в ответе (например, `amount_sought: 1200` CNY = 12 000 000 CNY). Никогда не считайте 万 за 1.
- **`verified: true`** означает лишь подачу формальных документов, а не рекомендацию. **`is_ai: true`** — объявление составлено с помощью модели.
- **`listing_status` / `is_demo`**: `demo` — демоданные платформы, а не реальные компании/инвесторы; `live` — реальные публикации пользователей. Не представляйте demo как реальные компании; используйте `listing=live` или `listing=demo` для явного выбора.
- **Поля инвестора**: `accepting: true/false` — принимает заявки сейчас или на паузе; `instruments` — типы инвестиций (доля/долг/фонд/стратегический). Проверяйте оба перед рекомендацией.
- **Верификация многоуровневая** (почта / личность / компания проверены, финансовая отчётность подана, бизнес-данные рассмотрены). Значок отражает лишь поданные материалы и не является рекомендацией или аудитом.
- **Контакты не выдаются** (видны после входа на сайт). Не придумывайте имена, телефоны, e-mail или WeChat.
- WorldMoney — **информационная платформа, а не брокер**; это не инвестиционная рекомендация — добавляйте короткую оговорку «проверьте самостоятельно».
- Если результатов 0 или поле отсутствует — скажите об этом, не угадывайте. Числа и id сохраняйте точными.

## Ссылки

- Для ИИ-агентов: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · Русский: https://financing.ouraiw.com/skill-ru.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · Лицензия MIT
