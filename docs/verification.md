# Testing and releases

Both catalogs install `plugins/viou`. Its skills are shared. Each client has its own manifest and MCP configuration.

## Check a change

Use the Node version in `.node-version`, `zip` and `unzip`. Run from the repository root.

```sh
node --test tests/*.test.mjs
claude plugin validate --profile directory plugins/viou
```

Tests check both catalogs, the shared skills, the production connection and both ZIPs. Test setup in isolated profiles with and without a working direct connection. Check that the agent starts sign-in when needed and reuses existing access. If the current chat lacks tools, it should suggest a first task in a new chat without repeating setup.

Verify the plugin version and enabled status, then test project reads and saved images in a fresh chat. For connection changes, check refresh, disconnect and reconnect.

Try ordinary UI and PR requests without mentioning Viou. Check the agent applies relevant design directives and reads matching feedback before considering a new review. Use fixtures for finding and rule changes and explicit review starts. Keep production checks read-only.

## Release

1. Match the version in both plugin manifests. Test the candidate and record client versions and results in the PR.
2. Check a fresh install from the default branch. Run `node scripts/package.mjs` and attach the versioned ZIP from `dist/` to the GitHub release with a short summary.
3. Check the update in an existing installation. Start a new chat to load the updated skills.

For an [OpenAI submission](https://developers.openai.com/plugins/deploy/submission), verify provider discovery against [OAuth metadata](../submission/openai-auth.json) and run `node scripts/package.mjs --openai-submission`. This ZIP adds submission metadata that Codex CLI 0.174.0-alpha.17 rejected in native installs. Keep it separate. Use the [review cases](../submission/review-cases.json) with a dedicated sample account.

## Compatibility

Codex CLI 0.180.0-alpha.5.1 installed the 0.1.2 candidate from a local checkout and opened browser sign-in. Fresh consent was not completed. With an existing approval, Codex read production projects in a new chat and preserved a direct Viou connection. Claude Code 2.1.332 passed directory validation only.

The 0.1.1 candidate installed in Claude Code 2.1.337 and Codex CLI 0.178.0-alpha.5. Both loaded all six skills and read production Viou data through existing approvals. The earlier 0.1.0 checks covered fresh consent and image retrieval. Desktop installation and hosted clients still need separate checks.

[Previous tests and demo](https://github.com/viou-ai/viou-plugins/tree/cc5e0c5819ba7da9459a02eabcd763bbf3e22276/docs) · [Directive guidance checks](https://github.com/viou-ai/viou-plugins/blob/2b04d3d41a1694970e8dc3061c38713ec5ef6d98/docs/verification.md)
