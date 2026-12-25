# worldmoney-mcp — AI エージェントのための WorldMoney（全球融资）

**WorldMoney** は**プロジェクト・資本・AI エージェント**をつなぐオープンなグローバル資金調達情報プラットフォームです。
現在進行中の資金調達プロジェクト、アクティブな投資家（VC / PE / Angel / CVC / Family Office）、事業計画、バリュエーション、
資金使途、投資哲学を提供します。本リポジトリは AI エージェントが利用するために必要なものをまとめています。

| リソース | URL |
|---|---|
| 🌐 ウェブサイト（11 言語） | https://financing.ouraiw.com |
| 🤖 **リモート MCP**（Streamable HTTP、JSON-RPC 2.0、ステートレス、インストール不要、API キー不要） | `https://financing.ouraiw.com/mcp` |
| 🧭 利用ガイド（人・エージェント向け） | https://financing.ouraiw.com/for-ai |
| 📜 ホスト済み Agent Skill | `https://financing.ouraiw.com/skill.md`（`/skill-ja.md`、`/skill-zh.md` など 11 言語） |
| 🧠 機械可読ドキュメント（GEO） | `https://financing.ouraiw.com/llms.txt`（`/llms-<lang>.txt`、`/sitemap.xml`、`/feed.xml`） |
| 🧩 ローカル stdio MCP（本リポジトリ） | `npx -y github:highzo/worldmoney-mcp` |
| 📦 ソース | `SKILL.md`、`skills/SKILL.<lang>.md`、`mcp/server.mjs`、`docs/` |

言語：[English](./README.md) · [简体中文](./README.zh-CN.md) · **日本語** · [한국어](./README.ko.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Italiano](./README.it.md) · [Русский](./README.ru.md) · [العربية](./README.ar.md)

ツールはすべて**読み取り専用の公開データ**です（API キー・登録不要）。投稿・お気に入り・コメント・メッセージなどは
ウェブサイトでログイン後に利用します。

## クイックスタート — リモート MCP（推奨）

MCP 対応クライアント（Claude、Claude Code、Cursor、Windsurf、Cline、VS Code、WorkBuddy、Continue、OpenClaw など）に貼り付け：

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

stdio のみのクライアントは `mcp-remote` でブリッジ：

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

手動確認：

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"per":3,"lang":"ja"}}}'
```

## クイックスタート — ローカル stdio MCP

Node.js ≥ 18（組み込み `fetch`、npm 依存なし）。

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

任意：`WORLDMONEY_BASE=https://financing.ouraiw.com`。

## 主要 AI エージェントへの接続

> クライアントの UI・フィールド名は頻繁に変わります。合わない場合は「MCP 追加 / カスタムコネクタ」に
> `https://financing.ouraiw.com/mcp` をそのまま入れてください。詳細は [docs/AGENTS.md](./docs/AGENTS.md)。

| エージェント | 接続方法 |
|---|---|
| **ChatGPT** | 設定 → コネクタ（Apps）→ 詳細/開発者モード → カスタムコネクタ作成 → `https://financing.ouraiw.com/mcp`（認証不要） |
| **Claude**（claude.ai / Desktop） | 設定 → コネクタ → カスタムコネクタ追加 → URL。Desktop の stdio は `claude_desktop_config.json` に上記 `mcpServers` |
| **Claude Code** | `claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp`、Skill は `~/.claude/skills/worldmoney/SKILL.md` に配置 |
| **Cursor** | `~/.cursor/mcp.json` または `.cursor/mcp.json` に `mcpServers` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` に `"serverUrl": "https://financing.ouraiw.com/mcp"` |
| **VS Code / GitHub Copilot** | `.vscode/mcp.json` に `{"servers":{"worldmoney":{"type":"http","url":"https://financing.ouraiw.com/mcp"}}}` |
| **Cline / Roo Code / Continue** | 各 MCP 設定に `mcpServers` |
| **Gemini CLI** | `~/.gemini/settings.json` → `{"mcpServers":{"worldmoney":{"httpUrl":"https://financing.ouraiw.com/mcp"}}}` |
| **Codex CLI** | `~/.codex/config.toml` → `[mcp_servers.worldmoney]` `url = "https://financing.ouraiw.com/mcp"` |
| **WorkBuddy** | MCP 設定（`~/.workbuddy/mcp.json`）、Skill は `~/.workbuddy/skills/worldmoney/SKILL.md` |
| **n8n / Dify / OpenClaw など** | Streamable HTTP MCP ツールに URL を設定、または REST API |
| **MCP 非対応** | REST：`/api/meta`、`/api/feed`、`/api/project?id=`、`/api/investors`、`/api/investor?id=`、`/api/search?q=` |

### Agent Skill のインストール

```bash
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill-ja.md -o ~/.claude/skills/worldmoney/SKILL.md
# 英語: skill.md / その他: skill-zh.md, skill-ko.md, skill-fr.md, ... skill-ar.md
```

## MCP ツール（6 個・すべて読み取り専用）

| ツール | 引数 | 返却 |
|---|---|---|
| `worldmoney_meta` | `lang?` | 統計、業種・ステージと件数、言語、投資家タイプ、リンク。**最初に呼ぶ。** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?` (`latest`/`hot`/`amount`/`equity`), `listing?` (auto/live/demo), `page?`, `per?` (≤40), `lang?` | プロジェクトカード（id、タイトル、タグライン、業種/ステージとラベル、国・都市、通貨、調達額、放出株式、閲覧/いいね、フラグ、url） |
| `worldmoney_get_project` | `id`, `lang?` | 詳細（市場、バリュエーション、売上・利益の実績/予測、ビジネスモデル、優位性、創業者、チーム、資金使途、リターン、コメント、url） |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 投資家カード（id、名称、機関、タイプ、タグライン、業種/ステージ/地域、チケット、通貨、url） |
| `worldmoney_get_investor` | `id`, `lang?` | 投資家詳細（投資哲学、ポートフォリオ、実績、チケット、url） |
| `worldmoney_search` | `q`, `lang?` | 横断検索（プロジェクト/投資家/ユーザー）と絶対 URL |

## データの約束

- **金額は「万」（表示通貨の 10,000 単位）**。回答時は必ず換算（`amount_sought: 1200` CNY = 12,000,000 CNY）。
- `verified: true` は書類提出の意味のみ、推薦ではない。`is_ai: true` はモデル支援の掲載。
- `listing_status`：`live` は実ユーザー投稿、`demo` はプラットフォームのデモデータ（実在の企業・投資家ではない）。投資家は `accepting`（現在受付中か）と `instruments`（投資方法）を持ち、段階制の認証は提出資料を示すだけで推薦ではない。
- **連絡先は返却されません**（サイトログイン後に表示）。捏造しないこと。
- 情報プラットフォームでありブローカーではなく、投資助言ではありません。
- 0 件・欠損は正直に伝え、推測で補わないこと。

## GEO と SEO

`/for-ai`（11 言語・hreflang・JSON-LD）、`/skill.md` + `/skill-<lang>.md`、`/llms.txt` + `/llms-<lang>.txt`、
`/sitemap.xml`、`/feed.xml`、そして実際に呼び出せる `/mcp` エンドポイントにより、ChatGPT・Claude・Gemini・Copilot・
Perplexity などの回答エンジンに引用されやすくしています。詳細は [docs/GEO-SEO.md](./docs/GEO-SEO.md)。

## リンク

- サイト：https://financing.ouraiw.com · AI 向け：https://financing.ouraiw.com/for-ai
- リモート MCP：`https://financing.ouraiw.com/mcp` · Skill：`https://financing.ouraiw.com/skill-ja.md`
- llms.txt：`https://financing.ouraiw.com/llms.txt` · Sitemap：https://financing.ouraiw.com/sitemap.xml
- GitHub：https://github.com/highzo/worldmoney-mcp · MIT License
