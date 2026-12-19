# Connecting WorldMoney MCP & Skill to major AI agents

This guide lists concrete setup snippets per client. Client UIs change frequently — if a menu or field differs in your
version, use the generic rule: **add a custom/remote MCP server with URL `https://financing.ouraiw.com/mcp` and no
authentication**, or use the stdio bridge with `mcp-remote` / `npx -y github:highzo/worldmoney-mcp`.

| | |
|---|---|
| Remote MCP URL (Streamable HTTP, JSON-RPC 2.0, stateless) | `https://financing.ouraiw.com/mcp` |
| Auth | none (read-only public tools) |
| Healthy? | `curl -s -X POST https://financing.ouraiw.com/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"ping"}'` → `{"jsonrpc":"2.0","id":1,"result":{}}` |
| Skill (English) | `https://financing.ouraiw.com/skill.md` |
| Skill (other languages) | `https://financing.ouraiw.com/skill-{zh,ja,ko,fr,de,es,pt,it,ru,ar}.md` |
| REST fallback | `https://financing.ouraiw.com/api/meta`, `/api/feed`, `/api/project?id=`, `/api/investors`, `/api/investor?id=`, `/api/search?q=` |

---

## 1. ChatGPT (web / desktop)

ChatGPT connects to remote MCP servers through **custom connectors / developer mode**.

1. Settings → Connectors (Apps) → Advanced settings → enable **Developer mode**.
2. Create a new connector / custom app, name it `WorldMoney`, and set the MCP server URL to `https://financing.ouraiw.com/mcp` (no authentication).
3. In a new chat, ask: *“Use WorldMoney to find AI projects raising money in Shenzhen.”*

Availability depends on your plan/workspace. If custom connectors are not available, use the REST API or paste
`https://financing.ouraiw.com/llms.txt` content into the conversation.

## 2. Claude (claude.ai and Claude Desktop)

**Remote (claude.ai / Desktop with connectors):** Settings → Connectors → Add custom connector → URL
`https://financing.ouraiw.com/mcp`.

**Local stdio (Claude Desktop)** — edit `claude_desktop_config.json`
(macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`, Windows: `%APPDATA%\Claude\claude_desktop_config.json`):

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

## 3. Claude Code

```bash
# Add the remote MCP server
claude mcp add --transport http worldmoney https://financing.ouraiw.com/mcp

# Install the Agent Skill (English; swap skill.md → skill-zh.md etc. for other languages)
mkdir -p ~/.claude/skills/worldmoney
curl -fsSL https://financing.ouraiw.com/skill.md -o ~/.claude/skills/worldmoney/SKILL.md

# Verify
claude mcp list
```

Or drop the stdio variant into `.mcp.json` in a project:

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

## 4. Cursor

Global (`~/.cursor/mcp.json`) or project (`.cursor/mcp.json`):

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

For the skill, copy `SKILL.md` into `.cursor/rules/worldmoney.mdc` (or ask Cursor to read
`https://financing.ouraiw.com/skill.md`).

## 5. Windsurf

`~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "worldmoney": {
      "serverUrl": "https://financing.ouraiw.com/mcp"
    }
  }
}
```

(Recent builds also accept `"url"` instead of `"serverUrl"`.)

## 6. VS Code / GitHub Copilot (agent mode)

`.vscode/mcp.json`:

```json
{
  "servers": {
    "worldmoney": {
      "type": "http",
      "url": "https://financing.ouraiw.com/mcp"
    }
  }
}
```

## 7. Cline / Roo Code / Continue

In the extension's MCP settings panel (or `cline_mcp_settings.json`), add:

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

Continue (`config.yaml`) uses `mcpServers` with `{ url: ... }` / stdio command forms — use the remote URL.

## 8. Gemini CLI

`~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "worldmoney": {
      "httpUrl": "https://financing.ouraiw.com/mcp"
    }
  }
}
```

## 9. Codex CLI

`~/.codex/config.toml`:

```toml
[mcp_servers.worldmoney]
url = "https://financing.ouraiw.com/mcp"
```

## 10. WorkBuddy

MCP config (`~/.workbuddy/mcp.json`):

```json
{
  "mcpServers": {
    "worldmoney": {
      "url": "https://financing.ouraiw.com/mcp"
    }
  }
}
```

Skill: copy `SKILL.md` to `~/.workbuddy/skills/worldmoney/SKILL.md`:

```bash
mkdir -p ~/.workbuddy/skills/worldmoney && curl -fsSL https://financing.ouraiw.com/skill-zh.md -o ~/.workbuddy/skills/worldmoney/SKILL.md
```

## 11. n8n / Dify / OpenClaw / Dify workflows

- Use an **MCP Client / MCP tool** node with the Streamable HTTP URL `https://financing.ouraiw.com/mcp` (no auth header).
- If the platform only supports SSE or OpenAPI tools, call the REST endpoints directly (`/api/feed`, `/api/project?id=`, …).

## 12. Any LLM without MCP support

Tell the model:

> You can use WorldMoney, an open global financing platform. Read `https://financing.ouraiw.com/skill.md`
> (or `skill-zh.md`, `skill-ja.md`, …) and call `https://financing.ouraiw.com/api/...` as documented.
> Amounts are in units of 10,000 (万) of the stated currency; do not fabricate data.

## Troubleshooting

- **401/403** — you should not need auth; make sure you are calling `https://financing.ouraiw.com/mcp` (not `/api/...` with POST) and send `Content-Type: application/json`.
- **405 on GET** — the endpoint is stateless POST-only Streamable HTTP (no SSE stream). That is expected.
- **`tools/list` returns 6 tools** — `worldmoney_meta`, `worldmoney_search_projects`, `worldmoney_get_project`, `worldmoney_search_investors`, `worldmoney_get_investor`, `worldmoney_search`.
- **Empty results** — call `worldmoney_meta` to see which industries/stages exist, and remember most live listings use Chinese industry/stage keys (`人工智能`, `种子轮`, `A轮`, …) while `lang` only localizes labels.
- **Corporate proxies** — allow `financing.ouraiw.com` over HTTPS (443).
