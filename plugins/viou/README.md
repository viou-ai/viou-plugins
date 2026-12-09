# Viou

Build better application UI with design guidance and existing feedback from Viou.

The plugin connects Codex or Claude Code to your Viou account. It reads relevant design guidance during ordinary UI work, uses existing PR feedback, and helps record findings you have resolved. It can also maintain requested team design decisions and summarize saved reports with visuals.

## Install

### Codex

```sh
codex plugin marketplace add viou-ai/viou-plugins
codex plugin add viou@viou-plugins
```

For Codex desktop local execution, add the marketplace with the first command, then open the plugin directory, select Viou, and install the plugin. Restart the desktop app if the new marketplace does not appear. Complete the client's browser sign-in and consent when prompted. Start a fresh chat or use its supported refresh if the skills have not appeared.

### Claude Code

```sh
claude plugin marketplace add viou-ai/viou-plugins
claude plugin install viou@viou-plugins
```

Open `/mcp` to inspect the active Viou connection and complete browser sign-in. Reload plugins or start a new session after installation.

You need an existing Viou account with access to the app's project. You do not need an API key or to register an OAuth application. Your current Viou organization permissions apply.

## Try it

You can speak normally; you do not need to mention Viou or invoke each skill.

- “Plan a new settings screen.”
- “Add loading and error states to this form.”
- “Review this PR and fix the worthwhile issues.”
- “Use the existing feedback to improve the onboarding flow.”
- “Save our decision to preserve form input after a failed save.”
- “Extract highlights and visuals from our latest report and draft three posts.”

Viou usually reviews PRs automatically. Ordinary PR work reads existing feedback or follows a running review. To deliberately request another review, say: “Run a fresh Viou review of this pushed branch.” New reviews use your organization's review allowance and PR reviews may update GitHub checks and comments.

The focused skills are `design-ui`, `resolve-findings`, `review-feedback`, `manage-design-rules`, `report-highlights`, and `setup`. The client can select them as relevant. Explicit invocation is also available through its skill picker; Claude Code uses names such as `/viou:review-feedback`.

## Existing connections

Keep a working direct Viou MCP connection if you already have one. Claude Code can hide the plugin's duplicate server when a higher-priority connection uses the same URL; the skills can use the active connection. Migrating to the plugin-owned connection is optional. Preserve other servers and settings and verify reads after a change.

If access is unavailable during a task, the agent should explain briefly and continue independent work. Ask for setup help when you want to connect.

## Updates and disconnect

Use your client's plugin update controls. For Claude Code, run `claude plugin update viou@viou-plugins`; for Codex, refresh the marketplace and use its plugin controls. Load the updated version in a fresh session when needed.

Disable or uninstall through the client's plugin controls. This does not revoke OAuth access. Manage authorized applications at [Viou connected accounts](https://app.viou.ai/account/connections). Issued image download links may remain usable until expiry, for up to 24 hours.

[Connection help](https://app.viou.ai/docs/mcp) · [Support](https://github.com/viou-ai/viou-plugins/issues) · [Privacy](https://www.viou.ai/privacy-policy) · [Terms](https://www.viou.ai/terms-of-service)

See [verified behavior and remaining rollout checks](https://github.com/viou-ai/viou-plugins/blob/main/docs/verification.md). This pilot targets Codex desktop local execution, Codex CLI, and Claude Code. ChatGPT web, Codex Cloud, Cursor, and IDE-specific behavior are not separately certified.
