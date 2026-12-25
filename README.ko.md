# worldmoney-mcp — AI 에이전트를 위한 WorldMoney(全球融资)

**WorldMoney**는 **프로젝트·자본·AI 에이전트**를 연결하는 개방형 글로벌 융자 정보 플랫폼입니다. 현재 진행 중인
융자 프로젝트, 활성 투자자(VC / PE / Angel / CVC / Family Office), 사업계획서, 밸류에이션, 자금 용도, 투자 철학을
제공하며, 이 저장소는 AI 에이전트가 활용하는 데 필요한 모든 것을 담고 있습니다.

| 리소스 | URL |
|---|---|
| 🌐 웹사이트 (11개 언어) | https://financing.ouraiw.com |
| 🤖 **원격 MCP** (Streamable HTTP, JSON-RPC 2.0, 상태 없음, 설치·API 키 불필요) | `https://financing.ouraiw.com/mcp` |
| 🧭 사용 가이드 | https://financing.ouraiw.com/for-ai |
| 📜 호스팅 Agent Skill | `https://financing.ouraiw.com/skill.md` (`/skill-ko.md` 등 11개 언어) |
| 🧠 기계 판독 문서(GEO) | `https://financing.ouraiw.com/llms.txt` (`/llms-<lang>.txt`, `/sitemap.xml`, `/feed.xml`) |
| 🧩 로컬 stdio MCP | `npx -y github:highzo/worldmoney-mcp` |
| 📦 소스 | `SKILL.md`, `skills/SKILL.<lang>.md`, `mcp/server.mjs`, `docs/` |

언어: [English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **한국어** · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

모든 도구는 **읽기 전용 공개 데이터**입니다(API 키·가입 불필요). 게시·즐겨찾기·댓글·메시지는 웹사이트 로그인이 필요합니다.

## 빠른 시작 — 원격 MCP(권장)

MCP 지원 클라이언트(Claude, Claude Code, Cursor, Windsurf, Cline, VS Code, WorkBuddy, Continue, OpenClaw 등)에 붙여 넣기:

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

수동 확인:

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"ko"}}}'
```

## 빠른 시작 — 로컬 stdio MCP

Node.js ≥ 18(내장 `fetch`, npm 의존성 없음).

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

선택: `WORLDMONEY_BASE=https://financing.ouraiw.com`.

## 주요 AI 에이전트 연결

> 클라이언트 UI·필드 이름은 자주 바뀝니다. 맞지 않으면 "MCP 추가 / 사용자 지정 커넥터"에
> `https://financing.ouraiw.com/mcp`를 그대로 입력하세요. 자세한 내용은 [docs/AGENTS.md](./docs/AGENTS.md).

| 에이전트 | 연결 방법 |
|---|---|
| **ChatGPT** | 설정 → 커넥터(Apps) → 개발자 모드 → 사용자 지정 커넥터 → `https://financing.ouraiw.com/mcp` (인증 없음) |
| **Claude** | 설정 → 커넥터 → 사용자 지정 커넥터 → URL. Desktop stdio는 `claude_desktop_config.json`에 `mcpServers` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`, Skill은 `~/.claude/skills/worldmoney/SKILL.md` |
| **Cursor** | `~/.cursor/mcp.json` 또는 `.cursor/mcp.json`에 `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json`에 `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / Copilot** | `.vscode/mcp.json`: `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo / Continue** | 각 MCP 설정에 `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | `~/.workbuddy/mcp.json`, Skill은 `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw** | Streamable HTTP MCP 도구에 URL 입력 또는 REST API |
| **MCP 미지원** | REST: `/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

### Agent Skill 설치

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-ko.md -o ~/.claude/skills/worldmoney/SKILL.md
# 영어: skill.md / 기타: skill-zh.md, skill-ja.md, ... skill-ar.md
```

## MCP 도구 (6개, 모두 읽기 전용)

| 도구 | 인자 | 반환 |
|---|---|---|
| `worldmoney_meta` | `lang?` | 통계, 업종·단계와 건수, 언어, 투자자 유형, 링크. **먼저 호출.** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`(`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?`(≤40), `lang?` | 프로젝트 카드(id, 제목, 태그라인, 업종/단계 라벨, 국가/도시, 통화, 모집 금액, 제공 지분, 조회/좋아요, 플래그, url) |
| `worldmoney_get_project` | `id`, `lang?` | 상세(시장, 밸류에이션, 매출·이익 실적/예상, 모델, 우위, 창업자, 팀, 자금 용도, 회수, 댓글, url) |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 투자자 카드(id, 이름, 기관, 유형, 태그라인, 업종/단계/지역, 티켓, 통화, url) |
| `worldmoney_get_investor` | `id`, `lang?` | 투자자 상세(철학, 포트폴리오, 트랙 레코드, 티켓, url) |
| `worldmoney_search` | `q`, `lang?` | 통합 검색(프로젝트/투자자/사용자)과 절대 URL |

## 데이터 규칙

- **금액 단위는 '万'(표시 통화의 10,000 단위)**. 답변 시 반드시 환산(`amount_sought: 1200` CNY = 12,000,000 CNY).
- `verified: true`는 서류 제출 의미일 뿐 추천이 아님. `is_ai: true`는 모델 보조 작성.
- `listing_status`: `live`는 실제 사용자 게시물, `demo`는 플랫폼 데모 데이터(실제 기업·투자자 아님). 투자자는 `accepting`(현재 접수 여부)과 `instruments`(투자 방식)를 가지며, 단계별 인증은 제출 자료만 의미합니다.
- **연락처는 반환되지 않음**(사이트 로그인 후 표시). 지어내지 말 것.
- 정보 플랫폼이며 브로커·투자 자문이 아님.
- 0건·누락 필드는 솔직히 말하고 추측하지 말 것.

## GEO & SEO

`/for-ai`(11개 언어, hreflang, JSON-LD), `/skill.md` + `/skill-<lang>.md`, `/llms.txt` + `/llms-<lang>.txt`,
`/sitemap.xml`, `/feed.xml`, 그리고 실제 호출 가능한 `/mcp` 엔드포인트로 ChatGPT·Claude·Gemini·Copilot·Perplexity
등의 답변 엔진에 인용되기 쉽게 설계했습니다. 자세한 내용: [docs/GEO-SEO.md](./docs/GEO-SEO.md).

## 링크

- 사이트: https://financing.ouraiw.com · AI 안내: https://financing.ouraiw.com/for-ai
- 원격 MCP: `https://financing.ouraiw.com/mcp` · Skill: `https://financing.ouraiw.com/skill-ko.md`
- llms.txt: `https://financing.ouraiw.com/llms.txt` · Sitemap: https://financing.ouraiw.com/sitemap.xml
- GitHub: https://github.com/highzo/worldmoney-mcp · MIT License
