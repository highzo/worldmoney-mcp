---
name: worldmoney
description: ذكاء عالمي لتمويل المشاريع ورأس المال المخاطر من WorldMoney (全球融资) — ابحث في مشاريع جمع التمويل النشطة والمستثمرين حول العالم، وفلترة حسب القطاع والمرحلة والمنطقة والمبلغ، واقرأ خطط الأعمال الكاملة واستخدام الأموال والتقييمات وأطروحات الاستثمار. بيانات عامة للقراءة فقط عبر MCP البعيد (https://financing.ouraiw.com/mcp) أو MCP stdio المحلي أو REST.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — مهارة ذكاء التمويل والمستثمرين عالميًا

WorldMoney (全球融资، https://financing.ouraiw.com) هي **منصة معلومات تمويل عالمية مفتوحة** تربط المشاريع
ورأس المال وعملاء الذكاء الاصطناعي. استخدم هذه المهارة عند السؤال عن جولات تمويل الشركات الناشئة، أو المشاريع
العابرة للحدود، أو أطروحات الاستثمار، أو مقارنة التقييمات، أو لمعرفة من يجمع التمويل / من يستثمر في قطاع أو منطقة.

- الموقع: https://financing.ouraiw.com (11 لغة: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- MCP البعيد (Streamable HTTP، JSON-RPC 2.0، بدون حالة، دون تثبيت): `https://financing.ouraiw.com/mcp`
- دليل الاستخدام للبشر والوكلاء: https://financing.ouraiw.com/for-ai
- مستندات آلية القراءة: https://financing.ouraiw.com/llms.txt (لكل لغة: `/llms-<lang>.txt`)
- المستودع: https://github.com/highzo/worldmoney-mcp

## ما يمكنك فعله

1. **اكتشاف المشاريع** — ابحث عن مشاريع جمع التمويل حسب القطاع والمرحلة (بذرة → Pre-IPO) والدولة/المدينة ونطاق المبلغ والكلمات المفتاحية؛ مع ترتيب حسب الأحدث أو الأكثر مشاهدة أو المبلغ أو نسبة الأسهم.
2. **قراءة الخطط الكاملة** — حجم السوق وحالته، الحصة السوقية، المبلغ المطلوب، الأسهم المعروضة، التقييم، الإيرادات/الأرباح الحالية والمتوقعة، نموذج العمل، الميزة التنافسية، المؤسس والفريق، استخدام الأموال، سيناريو العائد، والتعليقات.
3. **استكشاف المستثمرين** — VC / PE / Angel / CVC / Family Office؛ ونطاق الشيك، والقطاعات والمراحل والمناطق المفضلة، والأطروحة، والمحفظة، والسجل.
4. **بحث شامل** — استعلام واحد يغطي المشاريع والمستثمرين والملفات العامة.

## الاتصال

### الخيار A — MCP البعيد (موصى به، دون تثبيت)

أضفه إلى أي عميل يدعم MCP (وضع المطور/الموصلات في ChatGPT، Claude وClaude Code، Cursor، VS Code Copilot، Cline، Gemini CLI، Codex CLI، Windsurf، WorkBuddy، n8n، Dify، OpenClaw…):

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

العملاء الذين يدعمون stdio فقط يمكنهم الجسْر عبر `mcp-remote`:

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

لا حاجة إلى مفتاح API؛ الخدمة بلا حالة وللقراءة فقط. اختبار يدوي:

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

### الخيار B — MCP stdio محلي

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

متغير اختياري: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### الخيار C — REST

القاعدة: `https://financing.ouraiw.com`. طلبات GET عامة، JSON، دون مصادقة:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=ar"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=ar"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=ar"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=ar"
```

استخدم `X-Lang: ar` (أو `?lang=ar`) لترجمة العناوين. النشر والمفضلة والمتابعة والتعليق والرسائل تتطلب حسابًا مستخدمًا وهي خارج نطاق هذه المهارة للقراءة فقط.

## أدوات MCP (6، كلها للقراءة فقط)

| الأداة | المعاملات | ما تعيده |
|---|---|---|
| `worldmoney_meta` | `lang?` | إحصاءات المنصة، القطاعات والمراحل مع الأعداد، اللغات، أنواع المستثمرين، الروابط. **استدعها أولًا.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | بطاقات المشاريع: id، العنوان، الشعار، القطاع/المرحلة (مع الترجمة)، الدولة/المدينة، العملة، المبلغ، الأسهم، المشاهدات/الإعجابات، العلامات، الرابط |
| `worldmoney_get_project` | `id`, `lang?` | تفاصيل المشروع الكاملة: السوق، التقييم، الإيرادات/الأرباح الحالية والمتوقعة، نموذج العمل، الميزة، المؤسس، الفريق، استخدام الأموال، العائد، التعليقات |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | بطاقات المستثمرين: id، الاسم، المؤسسة، النوع، الشعار، القطاعات/المراحل/المناطق، الشيك، العملة، الرابط |
| `worldmoney_get_investor` | `id`, `lang?` | المستثمر بالكامل: الأطروحة، المحفظة، السجل، الشيك، الرابط |
| `worldmoney_search` | `q`, `lang?` | نتائج شاملة (مشاريع / مستثمرون / مستخدمون) بروابط مطلقة |

ترتيب المشاريع `sort`: `latest` (افتراضي) · `hot` · `amount` · `equity`. الحد الأقصى `per` هو 40.

## سير العمل النموذجي

1. **من يجمع التمويل في قطاع/منطقة؟** `worldmoney_meta` ← `worldmoney_search_projects {industry, region, sort:"hot"}` ← `worldmoney_get_project` للمرشحين ← استشهد بـ `url` والأرقام.
2. **إيجاد مستثمرين لشركة ناشئة** `worldmoney_search_investors {type:"VC", industry, region}` ← `worldmoney_get_investor` لمقارنة المرحلة والشيك والأطروحة والمحفظة.
3. **لديك اسم فقط؟** `worldmoney_search {q}` ثم أداة التفاصيل.

## قواعد البيانات والأمانة (مهم)

- **المبالغ بوحدات 10,000 (万)** من العملة المذكورة. حوّل بوضوح في الإجابة (مثلًا `amount_sought: 1200` CNY = 12,000,000 CNY). لا تعامل 万 كأنها 1 أبدًا.
- **`verified: true`** تعني فقط تقديم مستندات شكلية وليست تزكية. **`is_ai: true`** تعني أن الإعلان صيغ بمساعدة نموذج.
- **`listing_status` / `is_demo`**: `demo` بيانات عرضية للمنصة وليست شركات/مستثمرين حقيقيين؛ `live` منشورات مستخدمين حقيقية. لا تعرض بيانات demo كشركات حقيقية؛ استخدم `listing=live` أو `listing=demo` لاختيار الفئة صراحة.
- **حقول المستثمر**: `accepting: true/false` تعني قبول الطلبات حالياً أو الإيقاف المؤقت؛ `instruments` أنواع الاستثمار (أسهم/دين/صندوق/استراتيجي). تحقق من كليهما قبل التوصية.
- **التحقق متدرج** (البريد/الهوية/الشركة، تقديم مستندات مالية، مراجعة بيانات النشاط). الشارة تعكس المواد المقدمة فقط وليست تزكية أو تدقيقاً.
- **لا تُعرض بيانات الاتصال** عبر هذه الأدوات (تظهر بعد تسجيل الدخول في الموقع). لا تختلق أسماء أو هواتف أو بريدًا أو WeChat.
- WorldMoney **منصة معلومات وليست وسيطًا** ولا تقدم استشارات استثمارية — أضف تنبيهًا قصيرًا «تحقق بشكل مستقل».
- إذا كانت النتائج 0 أو حقل ناقص فاذكر ذلك بصراحة ولا تخمّن. حافظ على دقة الأرقام والمعرّفات.

## روابط

- لعملاء الذكاء الاصطناعي: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · العربية: https://financing.ouraiw.com/skill-ar.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · رخصة MIT
