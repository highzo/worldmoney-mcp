---
name: worldmoney
description: WorldMoney（全球融资）のグローバル資金調達・VC インテリジェンス — 世界中の起業・事業資金調達プロジェクトとアクティブな投資家を、業種・ステージ・地域・金額で検索し、事業計画・資金使途・バリュエーション・投資哲学を確認できます。読み取り専用の公開データ。リモート MCP（https://financing.ouraiw.com/mcp）、ローカル stdio MCP、REST に対応。
license: MIT
metadata:
  homepage: https://financing.ouraiw.com/for-ai
  mcp: https://financing.ouraiw.com/mcp
  repository: https://github.com/highzo/worldmoney-mcp
---

# WorldMoney — グローバル資金調達・投資家インテリジェンス Skill

WorldMoney（全球融资、https://financing.ouraiw.com）は、**プロジェクト・資本・AI エージェント**をつなぐ
オープンなグローバル資金調達情報プラットフォームです。スタートアップの資金調達、越境プロジェクト、投資テーマ、
バリュエーション比較、あるいは「どの業界・地域で誰が資金調達／投資しているか」を尋ねられたときに使います。

- ウェブサイト：https://financing.ouraiw.com （11 言語：zh, en, ja, ko, fr, de, es, pt, it, ru, ar）
- リモート MCP（Streamable HTTP、JSON-RPC 2.0、ステートレス、インストール不要）：`https://financing.ouraiw.com/mcp`
- 利用ガイド（人・AI 向け）：https://financing.ouraiw.com/for-ai
- 機械可読ドキュメント：https://financing.ouraiw.com/llms.txt （言語別：`/llms-<lang>.txt`）
- リポジトリ：https://github.com/highzo/worldmoney-mcp

## できること

1. **プロジェクト検索** — 業種、ステージ（シード → Pre-IPO）、国・都市、金額レンジ、キーワードで検索。新着・人気・金額・出資比率で並べ替え。
2. **事業計画の詳細** — 市場規模・市場状況、シェア、調達額、放出株式、バリュエーション、現在／予測の売上・利益、ビジネスモデル、競争優位性、創業者・チーム、資金使途、リターン試算、コメント。
3. **投資家の把握** — VC / PE / Angel / CVC / Family Office。チケットレンジ、得意業種・ステージ・地域、投資哲学、投資実績。
4. **横断検索** — 名前しか分からないとき、プロジェクト・投資家・公開ユーザーを一括検索。

## 接続方法

### 方式 A — リモート MCP（推奨・インストール不要）

MCP 対応クライアント（ChatGPT 開発者モード／コネクタ、Claude / Claude Code、Cursor、VS Code Copilot、Cline、Gemini CLI、Codex CLI、Windsurf、WorkBuddy、n8n、Dify、OpenClaw など）に追加：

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

stdio 専用クライアントは `mcp-remote` でブリッジ：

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

API キー不要・ステートレス・読み取り専用。手動確認：

```bash
curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"0"}}}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

curl -s -X POST https://financing.ouraiw.com/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"worldmoney_search_projects","arguments":{"industry":"人工智能","per":3,"lang":"ja"}}}'
```

### 方式 B — ローカル stdio MCP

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

任意の環境変数：`WORLDMONEY_BASE=https://financing.ouraiw.com`。

### 方式 C — REST

Base URL：`https://financing.ouraiw.com`。公開 GET、JSON、認証不要：

```bash
curl "https://financing.ouraiw.com/api/meta?lang=ja"
curl "https://financing.ouraiw.com/api/feed?sort=hot&per=10&lang=ja"
curl "https://financing.ouraiw.com/api/project?id=1"
curl "https://financing.ouraiw.com/api/investors?type=VC&per=10&lang=ja"
curl "https://financing.ouraiw.com/api/search?q=AI&lang=ja"
```

`X-Lang: ja`（または `?lang=ja`）でラベルを翻訳。投稿・お気に入り・フォロー・コメント・メッセージなどの書き込みはログインが必要で、本 Skill の対象外です。

## MCP ツール（6 個・すべて読み取り専用）

| ツール | 引数 | 返却内容 |
|---|---|---|
| `worldmoney_meta` | `lang?` | プラットフォーム統計、業種・ステージと件数、言語、投資家タイプ、リンク。**最初に呼び出す。** |
| `worldmoney_search_projects` | `q?`, `industry?`, `stage?`, `region?`, `min?`, `max?`, `sort?`, `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | プロジェクトカード：id、タイトル、タグライン、業種／ステージ（ラベル付き）、国・都市、通貨、調達額、放出株式、閲覧／いいね、フラグ、url |
| `worldmoney_get_project` | `id`, `lang?` | プロジェクト詳細：市場、バリュエーション、売上・利益（実績／予測）、ビジネスモデル、優位性、創業者、チーム、資金使途、リターン試算、コメント |
| `worldmoney_search_investors` | `q?`, `type?`, `industry?`, `region?`, `accepting?` (true = open), `listing?` (auto/live/demo), `page?`, `per?`, `lang?` | 投資家カード：id、名称、機関、タイプ、タグライン、業種／ステージ／地域、チケットレンジ、通貨、url |
| `worldmoney_get_investor` | `id`, `lang?` | 投資家詳細：投資哲学、ポートフォリオ、トラックレコード、チケットレンジ、url |
| `worldmoney_search` | `q`, `lang?` | 横断検索（プロジェクト／投資家／ユーザー）と絶対 URL |

プロジェクトの `sort`：`latest`（既定）· `hot` · `amount` · `equity`。`per` は最大 40。

## 典型的なワークフロー

1. **業種・地域で誰が調達中？** `worldmoney_meta` → `worldmoney_search_projects {industry, region, sort:"hot"}` → 候補を `worldmoney_get_project` で確認 → `url` と数値を引用。
2. **スタートアップに合う投資家を探す** `worldmoney_search_investors {type:"VC", industry, region}` → `worldmoney_get_investor` でステージ・金額帯・投資哲学・実績を比較。
3. **名前しかない** `worldmoney_search {q}` → 必要に応じて詳細ツールへ。

## データの約束と誠実さ（重要）

- **金額の単位は「万」**（表示通貨の 10,000 単位）。回答時は換算を明記（例：`amount_sought: 1200` CNY = 1200 万人民元）。「万」を 1 として扱わない。
- **`verified: true`** は形式書類の提出を意味するだけで推薦ではありません。**`is_ai: true`** はモデル支援で作成された掲載です。
- **`listing_status` / `is_demo`**：`demo` はプラットフォームのデモデータで実在の企業・投資家ではありません。`live` は実ユーザーの投稿です。デモを実在企業として紹介せず、`listing=live` / `listing=demo` で対象を明示してください。
- **投資家フィールド**：`accepting: true/false` は現在申請受付中か停止中か、`instruments` は投資方法（株式/債権/ファンド/戦略投資）です。推薦前に両方を確認してください。
- **認証は段階制**（メール/本人/法人確認、財務資料提出、事業資料確認）。バッジは提出資料を示すだけで、推薦や監査済みを意味しません。
- **連絡先は返却されません**（サイトでログイン後に表示）。氏名・電話・メール・WeChat を捏造しないこと。
- WorldMoney は**情報プラットフォームでありブローカーではありません**。投資助言ではありません。必要に応じて「投資助言ではない／独自に確認」と付記。
- 0 件や欠損項目は正直に伝え、推測で補わない。数値と id は正確に保つ。

## リンク

- AI エージェント向け：https://financing.ouraiw.com/for-ai
- Skill：https://financing.ouraiw.com/skill.md · 日本語：https://financing.ouraiw.com/skill-ja.md
- llms.txt：https://financing.ouraiw.com/llms.txt · Sitemap：https://financing.ouraiw.com/sitemap.xml
- GitHub：https://github.com/highzo/worldmoney-mcp · MIT License
