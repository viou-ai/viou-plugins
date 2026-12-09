---
name: setup
description: Help install, connect, verify, update, or troubleshoot the Viou plugin when the user requests connection or configuration help.
---

# Connect Viou

Use the client's supported plugin and MCP controls. This plugin already declares `https://app.viou.ai/api/mcp`; inspect the active connection before adding anything. Preserve other MCP servers, settings, and credentials.

Let the client discover OAuth and register automatically. The person completes Viou browser sign-in and consent. Customers do not need an API key, their own OAuth application, or a supplied client ID. Do not extract stored credentials or build a separate client.

Verify `connection_status` and a useful read such as `list_projects`. Saved configuration or browser approval alone does not prove tool access. Setup verification does not require writing findings/rules or starting a review.

A working direct Viou connection can serve these skills. Claude Code may hide the plugin server when a higher-priority direct connection uses the same endpoint. That is expected. Offer migration only if the user wants it; change only the duplicate Viou entry, then reload and verify. Do not promise credentials transfer between connections.

Use the client's supported reload or a fresh chat when definitions are cached. For authentication failures, use its native reconnect/logout controls. If the client offers saved tool approvals, explain the options and let the person choose; retain client and team policies.

Manage revocation at https://app.viou.ai/account/connections. Disabling or uninstalling a plugin does not revoke OAuth access. Issued image downloads may remain usable until their expiry.

If a UI task merely encounters missing access, explain briefly and continue independent work. Begin setup when asked. Detailed setup and troubleshooting: https://app.viou.ai/docs/mcp.md.
