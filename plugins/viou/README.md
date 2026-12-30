# Viou

Use your app's design guidance, review feedback and saved visuals in Codex or Claude Code.

## Install

Run the commands for your client in a terminal. Keep any working Viou connection.

**Codex**

Skip the first command if you already added the Viou marketplace.

```sh
codex plugin marketplace add viou-ai/viou-plugins
codex plugin add viou@viou-plugins
```

If you haven’t signed in to Viou in Codex, run `codex mcp login viou` and approve access in your browser.

**Claude Code**

```sh
claude plugin install viou --marketplace viou-ai/viou-plugins
```

Use `/mcp` in Claude Code to sign in to Viou if needed.

## Try it

Start a new chat and ask “Show me my Viou projects.” [Connection help](https://app.viou.ai/docs/mcp)

The plugin uses your Viou permissions. It can record findings you resolve and save team design decisions you approve. It reads existing PR feedback first. New reviews use your organization's allowance and may post to GitHub.

[Manage connections](https://app.viou.ai/account/connections) · [Compatibility](https://github.com/viou-ai/viou-plugins/blob/main/docs/verification.md#compatibility) · [Support](https://github.com/viou-ai/viou-plugins/issues)

[Privacy](https://www.viou.ai/privacy-policy) · [Terms](https://www.viou.ai/terms-of-service) · [MIT license](LICENSE)
