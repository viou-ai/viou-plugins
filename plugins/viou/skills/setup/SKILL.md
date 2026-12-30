---
name: setup
description: Connect Viou during onboarding or help when the user asks to verify, update or troubleshoot their Viou connection.
---

# Connect Viou

Check that the plugin is enabled in the active profile. Use the connection for `https://app.viou.ai/api/mcp`. Keep working direct connections and other settings.

Check sign-in even if this chat can’t see the tools yet. If needed, start sign-in and open the approval page. Tell the user what to approve. Keep the login running while they do this and continue automatically when it finishes. Leave approvals to the user. Never extract or print credentials.

- In local Codex, check `codex mcp list`. For **Unknown**, retry just that check with network access and read the result first. For **OAuth**, keep the existing login. Run `codex mcp login viou` with the actual server name only for **Not logged in** or a confirmed authentication failure.
- In Claude Code, use `/mcp`. In other clients, use the connector settings. If only the user can start sign-in, tell them what to select.

Refresh or search for tools in this chat if supported. Test access here with these reads only.

1. Call `connection_status`. Continue only if it succeeds and the origin of `manageUrl` is `https://app.viou.ai`.
2. On the same connection, call `list_projects` with `{"limit": 1}`. An empty list counts as success.

Give the user just the relevant reply. Save technical details for troubleshooting.

- If both checks pass, say “Viou is ready.”
- If setup is complete but the tools haven’t loaded here, say “Viou is set up. Start a new chat to load the tools and ask ‘Show me my Viou projects.’”
- If access is blocked, fix what you can and explain any remaining step. Only say the user is signed in when confirmed.

For installation and recovery, follow [Viou setup](https://app.viou.ai/docs/mcp.md). Uninstalling leaves access active. Revoke access in [Connected accounts](https://app.viou.ai/account/connections).

If an unrelated task encounters missing access, mention it briefly and continue independent work. Start setup only when requested.
