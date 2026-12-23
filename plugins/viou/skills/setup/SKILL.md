---
name: setup
description: Connect Viou during onboarding or help when the user asks to verify, update or troubleshoot their Viou connection.
---

# Connect Viou

Check the active client and profile first. The plugin includes `https://app.viou.ai/api/mcp`. Keep working direct connections and other settings. Claude Code can hide the plugin server when the same endpoint is already configured.

Check the enabled plugin and version separately from tool access. Use the client's native OAuth flow and let the person sign in and approve Viou in their browser. Never extract or print credentials. Leave tool approvals to the user.

Run `connection_status`. Only call `list_projects` if the origin of `manageUrl` is `https://app.viou.ai`. An empty list can be valid. If the tools are missing or point elsewhere, report verification pending and try a fresh chat. Use reads only for setup.

For installation and recovery, follow [Viou setup](https://app.viou.ai/docs/mcp.md). Uninstalling leaves access active. Revoke access in [Connected accounts](https://app.viou.ai/account/connections).

If an unrelated task encounters missing access, mention it briefly and continue independent work. Start setup only when requested.
