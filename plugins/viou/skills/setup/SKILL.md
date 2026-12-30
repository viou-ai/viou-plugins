---
name: setup
description: Connect Viou during onboarding or help when the user asks to verify, update or troubleshoot their Viou connection.
---

# Connect Viou

Use the connection for `https://app.viou.ai/api/mcp`. Keep working direct connections and other settings.

Check sign-in even if this chat can’t see the tools yet. If needed, start sign-in and open the approval page. Tell the user what to approve. Keep the login running while they do this and continue automatically when it finishes. Leave approvals to the user. Never extract or print credentials.

- In local Codex, check `codex mcp list`. For **Unknown**, request approval to retry that command alone with normal terminal permissions. If still unclear, try the reads below or ask the user to check sign-in in settings. For **OAuth**, keep the existing login. Run `codex mcp login viou` with the actual server name only for **Not logged in** or a confirmed authentication failure.
- In Claude Code, use `/mcp`. In other clients, use the connector settings. If only the user can start sign-in, tell them what to select.

For the official plugin, check that it’s enabled and this chat can see its skills, such as `design-ui`. An existing direct connection can provide the tools before plugin skills load.

Refresh or search for tools in this chat if supported. Test access here with these reads only.

1. Call `connection_status`. Continue only if it succeeds and the origin of `manageUrl` is `https://app.viou.ai`.
2. On the same connection, call `list_projects` with `{"limit": 1}`. An empty list counts as success.

Give the user just the relevant reply. Save technical details for troubleshooting.

- For the official plugin, say “Viou is ready” only when both reads pass and its skills are loaded in this chat. For direct MCP without the plugin, the two reads are enough.
- If setup succeeded but this chat lacks tools or installed plugin skills, say “Viou is set up. Start a new chat and ask ‘Show me my Viou projects.’” For missing skills in Claude Code, suggest `/reload-plugins` instead.
- If this chat rejects a login that just succeeded, suggest the same project request in a new chat once. Don’t start sign-in again.
- If access is blocked, fix what you can and explain any remaining step. Only say the user is signed in when confirmed.

For installation and recovery, follow [Viou setup](https://app.viou.ai/docs/mcp.md). Uninstalling leaves access active. Revoke access in [Connected accounts](https://app.viou.ai/account/connections).

If an unrelated task encounters missing access, mention it briefly and continue independent work. Start setup only when requested.
