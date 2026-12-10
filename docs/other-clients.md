# Using AIReady from other AI clients

Any client that supports **remote MCP servers over Streamable HTTP with
OAuth** can use AIReady. The plugin adds skills that make answers better; the
connection alone gives the client the tools.

| Server  | URL                                         | What it is                     |
| ------- | ------------------------------------------- | ------------------------------ |
| AIReady | `https://aiready.plastorium.com/api/mcp/v1` | the chat tools, one connection |

Connect this one server; the plugin connects the same one. Setup and bulk work run with the aiready CLI in a coding assistant.

Add the server, then sign in when the client opens the AIReady consent page.
Never paste an API key or client secret: sign-in is OAuth only. Configuration
formats change between client versions; if a snippet below does not work,
check your client's MCP documentation for "remote" or "HTTP" servers.

## Claude Code (without the plugin)

```bash
claude mcp add --transport http aiready https://aiready.plastorium.com/api/mcp/v1
```

## Cursor, Windsurf and clients using `mcpServers`

```json
{
  "mcpServers": {
    "aiready": { "url": "https://aiready.plastorium.com/api/mcp/v1" }
  }
}
```

## VS Code (`.vscode/mcp.json`)

```json
{
  "servers": {
    "aiready": {
      "type": "http",
      "url": "https://aiready.plastorium.com/api/mcp/v1"
    }
  }
}
```

## Gemini CLI (`settings.json`)

```json
{
  "mcpServers": {
    "aiready": { "httpUrl": "https://aiready.plastorium.com/api/mcp/v1" }
  }
}
```

## Skills

The skills in `plugins/aiready/skills/` are plain Agent Skills folders
(`SKILL.md` with a `name` and `description`, plus `references/`). A client that
loads skills from a folder can use them as they are. A client without skills
support still works with the tools alone; for best results, start with the
`aiready` skill's `SKILL.md` as instructions.

## Agents with a shell but no MCP host

An agent that runs commands but cannot register an MCP server (a chat agent
with its own lasting shell, a script, a scheduled job) connects with the
`aiready` command line (npm package `@plastorium/aiready`, Node.js 22.19+). The
person creates a handoff code at <https://aiready.plastorium.com/connections>
("Connect Codex or Claude Code"); the agent follows the instructions that come with
it. With CLI 0.6.0+ and a server that supports device sign-in, the agent can
also run `npx @plastorium/aiready login --device` and give the person the
printed link and short code. Keep the process running while the person
opens the link on their computer or phone, checks the code and approves
access. After the command finishes, verify access with `doctor` and a
read-only account command. The command line honours `HTTPS_PROXY`, `HTTP_PROXY` and `NO_PROXY`, so it
works from sandboxes whose only way out is a proxy.

## Networks that restrict outbound access

The client must reach `aiready.plastorium.com` over HTTPS. In sandboxes and
company networks with an allowlist, add that domain; otherwise the connection
fails before sign-in.
