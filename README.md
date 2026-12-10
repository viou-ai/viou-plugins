# Viou plugins

Build better application UI with design guidance and existing feedback from Viou. One plugin supplies shared workflow skills and connects Codex or Claude Code to the hosted Viou MCP.

## Install

You need a Viou account with access to your app's project. Complete browser sign-in and consent when prompted. Your current organization permissions apply; no API key or OAuth application registration is needed.

### Codex CLI

```sh
codex plugin marketplace add viou-ai/viou-plugins
codex plugin add viou@viou-plugins
```

For Codex desktop local execution, add the marketplace with the first command, then open the plugin directory and install Viou. Restart the desktop app if the marketplace does not appear. Start a fresh chat after installation if the skills or tools are missing.

### Claude Code

```sh
claude plugin marketplace add viou-ai/viou-plugins
claude plugin install viou@viou-plugins
```

Open `/mcp` to complete Viou sign-in. Reload plugins or start a new session after installation.

## Try it

You can speak normally; the client can select the relevant skills without you mentioning Viou.

- “Plan a new settings screen.”
- “Add loading and error states to this form.”
- “Review this PR and fix worthwhile issues.”
- “Use the existing feedback to improve onboarding.”
- “Save our decision to preserve form input after a failed save.”
- “Extract highlights and visuals from our latest report and draft three posts.”

UI work reads compiled design directives, including their applicable rules. Rule tools maintain lasting team decisions you request or approve. When requested improvements sufficiently resolve a finding, the agent normally records its resolution.

Viou usually reviews PRs automatically. Ordinary PR work reads existing feedback or follows a running review. To request a new review, say “Run a fresh Viou review of this pushed branch.” New reviews use your organization's review allowance; PR reviews may update GitHub checks and comments.

The skills are `design-ui`, `resolve-findings`, `review-feedback`, `manage-design-rules`, `report-highlights`, and `setup`. You can also invoke one through the client's skill picker; Claude Code uses names such as `/viou:review-feedback`.

## Connections and updates

Keep a working direct Viou MCP connection. Claude Code may hide the plugin's duplicate server when the direct connection uses the same URL; the skills can use that connection. Migration is optional. If access is missing during a task, ask for setup help when you want to connect.

Use the client's plugin update controls. In Claude Code, run `claude plugin update viou@viou-plugins`. In Codex, refresh the marketplace and update the plugin. Reload or start a fresh session when needed.

Disabling or uninstalling the plugin does not revoke access. Disconnect authorized applications at [Viou connections](https://app.viou.ai/account/connections). Issued image download links may remain usable for up to 24 hours.

[Connection help](https://app.viou.ai/docs/mcp) · [Tested clients and limitations](MAINTAINING.md#compatibility) · [Support](https://github.com/viou-ai/viou-plugins/issues) · [Privacy](https://www.viou.ai/privacy-policy) · [Terms](https://www.viou.ai/terms-of-service)

For testing, packaging, and releases, see [Maintaining](MAINTAINING.md). Workflow text and packaging use the [MIT license](plugins/viou/LICENSE); Viou service and branding rights are separate.
