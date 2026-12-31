# AIReady for Gemini CLI

Connect Gemini CLI to AIReady’s remote MCP server over Streamable HTTP.
Review how often AI assistants mention your business, compare competitors,
and plan improvements using your existing AIReady results.

## Install

Replace the placeholders `<owner>` and `<repo>` with the GitHub owner and
repository name for this extension before running the command.

```sh
gemini extensions install https://github.com/<owner>/<repo>
```

## Sign in

1. Start or restart Gemini CLI with `gemini` on a computer with a browser.
2. Run `/mcp auth aiready` in Gemini CLI. Sign in to AIReady in the browser,
   review the requested permissions, and approve access.
3. Return to Gemini CLI and run `/mcp list` to check the connection.

Gemini CLI uses [automatic OAuth discovery](https://geminicli.com/docs/tools/mcp-server/#automatic-oauth-discovery)
and registers the client dynamically. You don’t need an AIReady API key.

Try asking “Which competitors appeared more often than my business in our
latest scan?” Reviewing results is free. New scans can spend AIReady credits.

## Gallery indexing

For the [Gemini CLI gallery](https://geminicli.com/docs/extensions/releasing/)
to index this extension, maintainers must add the GitHub topic
`gemini-cli-extension` in the public repository’s About section.
