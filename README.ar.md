# worldmoney-mcp — WorldMoney (全球融资) لعملاء الذكاء الاصطناعي

**WorldMoney** منصة معلومات تمويل عالمية مفتوحة تربط **المشاريع ورأس المال وعملاء الذكاء الاصطناعي**: مشاريع نشطة
في جمع التمويل، مستثمرون (VC / PE / Angel / CVC / Family Office)، خطط أعمال كاملة، تقييمات، استخدام الأموال،
وأطروحات استثمارية. يوفّر هذا المستودع كل ما يحتاجه وكيل الذكاء الاصطناعي لاستخدام المنصة.

| المورد | الرابط |
|---|---|
| 🌐 الموقع (11 لغة) | https://financing.ouraiw.com |
| 🤖 **MCP البعيد** (Streamable HTTP، JSON-RPC 2.0، بلا حالة، دون تثبيت أو مفتاح API) | `https://financing.ouraiw.com/mcp` |
| 🧭 الدليل للبشر والوكلاء | https://financing.ouraiw.com/for-ai |
| 📜 Agent Skill المستضاف | `https://financing.ouraiw.com/skill.md` (و `/skill-ar.md`، `-zh`، `-ja`، `-ko`، `-fr`، `-de`، `-es`، `-pt`، `-it`، `-ru`) |
| 🧠 مستندات آلية (GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`، `/sitemap.xml`، `/feed.xml`) |
| 🧩 MCP stdio محلي | `npx -y github:highzo/worldmoney-mcp` |
| 📦 الكود | `SKILL.md`، `skills/SKILL.<lang>.md`، `mcp/server.mjs`، `docs/` |

اللغات: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · **العربية**

جميع الأدوات **بيانات عامة للقراءة فقط** — بلا مفتاح API أو تسجيل. النشر والمفضلة والتعليقات والرسائل تبقى على
الموقع بعد تسجيل الدخول.

## البدء السريع — MCP البعيد (موصى به)

ألصق في أي عميل يدعم MCP (Claude، Claude Code، Cursor، Windsurf، Cline، VS Code، WorkBuddy، Continue، OpenClaw…):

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

للعملاء الذين يدعمون stdio فقط استخدم الجسر `mcp-remote`:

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

اختبار يدوي:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"ar"}}}'
```

## البدء السريع — MCP stdio محلي

يتطلب Node.js ≥ 18 (`fetch` مدمج، بلا اعتماديات npm).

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

اختياري: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## ربط أهم وكلاء الذكاء الاصطناعي

> تتغير أسماء القوائم والحقول سريعًا — إن لم يناسبك المقتطف فأضف الرابط `https://financing.ouraiw.com/mcp` في شاشة
> «إضافة MCP / موصل مخصص». التفاصيل: [docs/AGENTS.md](./docs/AGENTS.md).

| الوكيل | طريقة الربط |
|---|---|
| **ChatGPT** | الإعدادات ← الموصلات (Apps) ← وضع المطور ← موصل مخصص ← `https://financing.ouraiw.com/mcp` (دون مصادقة) |
| **Claude** | الإعدادات ← الموصلات ← موصل مخصص ← الرابط؛ ولنسخة Desktop أضف `mcpServers` في `claude_desktop_config.json` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`؛ والـ Skill في `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` أو `.cursor/mcp.json` ← `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` ← `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | إعدادات MCP ← `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` ← `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` ← `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`؛ والـ Skill في `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | عقدة MCP Streamable HTTP مع الرابط أو REST |
| **بلا MCP** | REST: `/api/meta`، `/api/feed`، `/api/project?id=`، `/api/investors`، `/api/investor?id=`، `/api/search?q=` |

### تثبيت Agent Skill

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-ar.md -o ~/.claude/skills/worldmoney/SKILL.md
# الإنجليزية: skill.md؛ اللغات الأخرى: skill-zh.md، skill-ja.md، ... skill-ru.md
```

## أدوات MCP (6، للقراءة فقط)

| الأداة | المعاملات | ما تعيده |
|---|---|---|
| `worldmoney_meta` | `lang?` | إحصاءات المنصة، القطاعات والمراحل مع الأعداد، اللغات، أنواع المستثمرين، الروابط. **استدعها أولًا.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | بطاقات المشاريع: id، العنوان، الشعار، القطاع/المرحلة (مع الترجمة)، الدولة/المدينة، العملة، `amount_sought`، `equity_offered`، المشاهدات/الإعجابات، العلامات، `url` |
| `worldmoney_get_project` | `id`, `lang?` | الخطة الكاملة: السوق، التقييم، الإيرادات/الأرباح الحالية والمتوقعة، نموذج العمل، الميزة، المؤسس، الفريق، `fund_usage`، `return_plan`، التعليقات، `url` |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | بطاقات المستثمرين: id، الاسم، المؤسسة، النوع، الشعار، القطاعات/المراحل/المناطق، الشيك، العملة، `url` |
| `worldmoney_get_investor` | `id`, `lang?` | المستثمر بالكامل: الأطروحة، المحفظة، السجل، الشيك، التفضيلات، `url` |
| `worldmoney_search` | `q`, `lang?` | بحث شامل (مشاريع / مستثمرون / مستخدمون) بروابط مطلقة |

## قواعد البيانات

- **المبالغ بوحدات 10,000 (万)** من العملة المذكورة؛ حوّل بوضوح (`amount_sought: 1200` CNY = 12,000,000 CNY).
- `verified: true` = تقديم مستندات شكلية فقط وليست تزكية؛ `is_ai: true` = صياغة بمساعدة نموذج.
- `listing_status`: `live` منشور حقيقي، `demo` بيانات عرضية (ليست شركة/مستثمراً حقيقياً). لدى المستثمرين `accepting` (يقبل الطلبات) و`instruments` (أسهم/دين/صندوق/استراتيجي)؛ التحقق المتدرج يعكس المواد المقدمة فقط وليس تزكية.
- **لا تُعاد بيانات الاتصال** (تظهر بعد تسجيل الدخول في الموقع) — لا تختلقها.
- منصة معلومات وليست وسيطًا؛ وليست استشارة استثمارية.
- عند 0 نتيجة أو حقل ناقص فاذكر ذلك بصراحة ولا تخمّن.

## GEO وSEO

`/for-ai` (11 لغة، hreflang، JSON-LD)، `/skill.md` + `/skill-<lang>.md`، `/llms.txt` + `/llms-<lang>.txt`،
`/sitemap.xml`، `/feed.xml` ونقطة `/mcp` قابلة للاستدعاء فعليًا تجعل WorldMoney قابلة للاستشهاد من ChatGPT وClaude
وGemini وCopilot وPerplexity. التفاصيل: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## روابط

- الموقع: https://financing.ouraiw.com · للذكاء الاصطناعي: https://financing.ouraiw.com/for-ai
- MCP البعيد: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-ar.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · رخصة MIT
