---
name: worldmoney
description: WorldMoney(全球融资) 글로벌 융자·VC 인텔리전스 — 전 세계 창업/사업 융자 프로젝트와 활성 투자자를 업종·단계·지역·금액으로 검색하고 사업계획서, 자금 용도, 밸류에이션, 투자 철학을 확인합니다. 읽기 전용 공개 데이터. 원격 MCP(https://financing.ouraiw.com/mcp), 로컬 stdio MCP, REST 지원.
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — 글로벌 융자·투자자 인텔리전스 Skill

WorldMoney(全球融资, https://financing.ouraiw.com)는 **프로젝트·자본·AI 에이전트**를 연결하는 개방형 글로벌
융자 정보 플랫폼입니다. 스타트업 융자, 해외 프로젝트, 투자 테마, 밸류에이션 비교, 또는 "어느 업종/지역에서
누가 융자·투자 중인가"를 묻는 경우에 사용합니다.

- 웹사이트: https://financing.ouraiw.com (11개 언어: zh, en, ja, ko, fr, de, es, pt, it, ru, ar)
- 원격 MCP (Streamable HTTP, JSON-RPC 2.0, 상태 없음, 설치 불필요): `https://financing.ouraiw.com/mcp`
- 사용 안내: https://financing.ouraiw.com/for-ai
- 기계 판독용: https://financing.ouraiw.com/llms.txt (언어별: `/llms-<lang>.txt`)
- GitHub: https://github.com/highzo/worldmoney-mcp

## 할 수 있는 일

1. **프로젝트 탐색** — 업종, 단계(시드 → Pre-IPO), 국가/도시, 금액 범위, 키워드로 융자 중인 프로젝트 검색. 최신·인기·금액·지분 순 정렬.
2. **사업계획 상세** — 시장 규모/현황, 점유율, 모집 금액, 제공 지분, 밸류에이션, 현재·예상 매출/이익, 비즈니스 모델, 경쟁 우위, 창업자·팀, 자금 용도, 회수 시나리오, 댓글.
3. **투자자 파악** — VC / PE / Angel / CVC / Family Office. 티켓 범위, 선호 업종·단계·지역, 투자 철학, 포트폴리오, 트랙 레코드.
4. **통합 검색** — 이름만 있을 때 프로젝트·투자자·공개 사용자 프로필을 한 번에 검색.

## 연결 방법

### 방법 A — 원격 MCP (권장, 설치 불필요)

MCP 지원 클라이언트(ChatGPT 개발자 모드/커넥터, Claude / Claude Code, Cursor, VS Code Copilot, Cline, Gemini CLI, Codex CLI, Windsurf, WorkBuddy, n8n, Dify, OpenClaw 등)에 추가:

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

stdio 전용 클라이언트는 `mcp-remote`로 브리지:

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

API 키가 필요 없고 상태가 없으며 읽기 전용입니다. 수동 확인:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"industry":"人工智能","per":3,"lang":"ko"}}}'
```

### 방법 B — 로컬 stdio MCP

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

선택 환경변수: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

### 방법 C — REST

Base URL: `https://financing.ouraiw.com`. 공개 GET, JSON, 인증 불필요:

```bash
curl "https://financing.ouraiw.com/api/meta?lang=ko"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=ko"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=ko"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=ko"
```

`X-Lang: ko`(또는 `?lang=ko`)로 라벨을 번역합니다. 게시·즐겨찾기·팔로우·댓글·메시지 등 쓰기는 로그인이 필요하며 이 Skill 범위가 아닙니다.

## MCP 도구 (6개, 모두 읽기 전용)

| 도구 | 인자 | 반환 |
|---|---|---|
| `worldmoney_meta` | `lang?` | 플랫폼 통계, 업종·단계와 건수, 언어, 투자자 유형, 링크. **먼저 호출.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 프로젝트 카드: id, 제목, 태그라인, 업종/단계(라벨), 국가/도시, 통화, 모집 금액, 제공 지분, 조회/좋아요, 플래그, url |
| `worldmoney_get_project` | `id`, `lang?` | 프로젝트 상세: 시장, 밸류에이션, 매출/이익(현재·예상), 비즈니스 모델, 경쟁 우위, 창업자, 팀, 자금 용도, 회수 시나리오, 댓글 |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 투자자 카드: id, 이름, 기관, 유형, 태그라인, 업종/단계/지역, 티켓 범위, 통화, url |
| `worldmoney_get_investor` | `id`, `lang?` | 투자자 상세: 투자 철학, 포트폴리오, 트랙 레코드, 티켓 범위, url |
| `worldmoney_search` | `q`, `lang?` | 통합 결과(프로젝트/투자자/사용자)와 절대 URL |

프로젝트 `sort`: `latest`(기본) · `hot` · `amount` · `equity`. `per` 최대 40.

## 대표 워크플로

1. **업종/지역에서 누가 융자 중?** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → 후보를 `worldmoney_get_project`로 확인 → `url`과 수치 인용.
2. **스타트업에 맞는 투자자 찾기** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor`로 단계·금액대·철학·포트폴리오 비교.
3. **이름만 알 때** `worldmoney_search {q}` → 필요 시 상세 도구 호출.

## 데이터 규칙과 정직성 (중요)

- **금액 단위는 '万'(1만)** — 표시 통화의 10,000 단위. 답변 시 환산을 명시(예: `amount_sought: 1200` CNY = 1,200만 위안). '万'을 1로 취급하지 마십시오.
- **`verified: true`**는 형식 서류 제출을 의미할 뿐 추천이 아닙니다. **`is_ai: true`**는 모델 보조 작성 게시물입니다.
- **`listing_status` / `is_demo`**: `demo`는 플랫폼 데모 데이터로 실제 기업·투자자가 아니며, `live`는 실제 사용자 게시물입니다. 데모를 실제 기업으로 소개하지 말고 `listing=live` 또는 `listing=demo`로 대상을 명확히 지정하세요.
- **투자자 필드**: `accepting: true/false`는 현재 신청 접수 여부, `instruments`는 투자 방식(지분/채권/펀드/전략적 투자)입니다. 추천 전에 두 항목을 확인하세요.
- **인증은 단계별**입니다(이메일/신원/기업 확인, 재무자료 제출, 사업자료 검토). 배지는 제출 자료만 나타내며 추천이나 감사를 의미하지 않습니다.
- **연락처는 반환되지 않습니다**(사이트 로그인 후 표시). 이름·전화·이메일·위챗을 지어내지 마십시오.
- WorldMoney는 **정보 플랫폼이며 브로커가 아닙니다**. 투자 자문이 아니며 필요 시 "투자 자문 아님/직접 확인" 문구를 붙이십시오.
- 결과 0건이나 누락 필드는 솔직히 말하고 추측하지 마십시오. 숫자와 id는 정확히 유지.

## 링크

- AI 에이전트 안내: https://financing.ouraiw.com/for-ai
- Skill: https://financing.ouraiw.com/skill.md · 한국어: https://financing.ouraiw.com/skill-ko.md
- llms.txt: https://financing.ouraiw.com/llms.txt · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · MIT License
