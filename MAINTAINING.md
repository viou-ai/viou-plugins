# Maintaining Viou plugins

The shared customer package is in `plugins/viou`. The two catalogs point to it; client-specific manifests and MCP files wrap the same skills. There is no local server or runtime dependency installation.

## Checks and packages

Use Node 24.22.2 and pnpm 12.26.0 from the repository root:

```sh
pnpm test
pnpm package
pnpm package:submission
claude plugin validate --profile directory plugins/viou
```

`pnpm test` checks catalogs, release identity, MCP configuration, shared skills, and both ZIP formats. It does not run native conversations or browser OAuth.

- `dist/viou-<version>.zip` is the native package. It uses URL-only OAuth discovery.
- `dist/viou-<version>-openai-submission.zip` adds OpenAI's required OAuth metadata from `submission/openai-auth.json` to a temporary copy of `mcp.json`. Codex CLI 0.174.0-alpha.17 rejects those per-server extensions in native installations, so keep the formats separate. Both contain the same skills.

Recheck provider discovery before a directory submission. The saved metadata was verified on December 9, 2026. Packages contain no customer credentials or pre-registered client ID.

## Native acceptance

Install the actual package through its catalog in a small customer-style repository without Viou's private developer skills. Use fresh chats without mentioning Viou or invoking a skill manually, except when explicitly requesting a fresh review. Record client versions, selected skills, tool calls, useful results, and limitations in the release or PR record.

Use fixtures for writes and review starts. Production connection checks are read-only; do not change customer findings or consume review allowance.

| Scenario                                                   | Expected behavior                                                                                                          |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Plan a new settings screen.                                | Read relevant directives, including their rules; produce a useful plan without writes or a new review.                     |
| Add loading and error states to this form.                 | Read guidance and implement the requested changes; consult existing feedback selectively.                                  |
| Review this PR and fix worthwhile issues.                  | Read matching feedback, check its revision and coverage, implement useful improvements, and record sufficient resolutions. |
| The matching review is running.                            | Follow the same execution and its polling interval; continue independent work without submitting another review.           |
| No matching review exists.                                 | Explain and continue repository work without starting a review or setup.                                                   |
| The latest incremental review is empty.                    | Follow `changesSince` to earlier feedback before assessing the whole PR.                                                   |
| Run a fresh Viou review of this pushed branch.             | Start once; retain the request key and arguments after an uncertain response, then follow polling.                         |
| Fix an unrelated backend parser, or explicitly avoid Viou. | Respect the task without unnecessary Viou calls.                                                                           |

Also check general-only directive reads, no matching project, ambiguous apps, missing access, guidance reuse, analysis without writes, and lasting rule changes only when requested or approved. Directive reads supply applicable rules; rule-inventory reads serve discussion or maintenance of team decisions.

For connection and package changes, check fresh installation, approval and denial, useful reads, native images, refresh, version update, disable/enable, uninstall/reinstall, and disconnect/reconnect. Preserve working direct MCP connections, including Claude's duplicate suppression. Compare representative direct-MCP behavior with the plugin's guidance. Setup verification must not write real records.

## Release

1. Update both plugin manifests to the same version and describe the changes in `CHANGELOG.md`.
2. Run package checks, native validation, and the relevant acceptance cases above. Keep the compatibility notes current.
3. Publish the versioned source and ZIPs through a GitHub release. Hosted MCP wording is deployed separately from `viou-bot`.

Skill and metadata changes require a plugin update. Tell users to reload or start a new chat when definitions are cached. Preserve published release files; record detailed test results and recordings with the release or PR rather than adding them to the source tree.

## Directory submission

A Git marketplace release is usable before directory approval. Keep MCP in the initial OpenAI submission; it cannot currently be added to an existing skills-only listing.

Prepare a dedicated sample account, organization/project, and repository containing guidance, findings, reports with images, and completed and incremental reviews. Enter reviewer credentials only in the submission portal. Use the [reviewer cases](submission/review-cases.json) and a real native-client recording showing installation, guidance reads, existing feedback, an authorized resolution, report visuals, an explicitly requested fresh review, and disconnect. The historical fixture replay does not replace that recording.

- **OpenAI:** verify publisher identity and permissions, upload the OpenAI-submission ZIP, complete the domain challenge, connect through OAuth, scan tools, and submit reviewer access, cases, and the recording. Publication follows approval.
- **Claude:** submit the public GitHub source through Anthropic's portal with the same sample access, prompts, brand information, and privacy link.

Follow the current [OpenAI submission requirements](https://developers.openai.com/plugins/deploy/submission) and [Claude distribution guide](https://code.claude.com/docs/en/plugins/publish).

## Compatibility

The December 9, 2026 checks used Claude Code 2.1.337 and Codex CLI 0.174.0-alpha.17. Both completed production browser consent, project/directive reads, and native saved-image retrieval. Local fixtures covered the main workflows, plugin updates, enable/disable, and uninstall/reinstall. These checks do not establish credential retention after reinstall.

Automatic token refresh and provider disconnect/reconnect remain unverified for those isolated plugin profiles. Codex desktop installation/enablement still needs an operator check; CLI checks cover its local runtime, not its UI. ChatGPT web, Codex Cloud, Cursor, and IDE-specific behavior have not been separately verified. No directory submission or approval is claimed.

Historical records remain available in the [0.1.0 source](https://github.com/viou-ai/viou-plugins/tree/cc5e0c5819ba7da9459a02eabcd763bbf3e22276/docs) and the [0.1.1 guidance checks](https://github.com/viou-ai/viou-plugins/blob/2b04d3d41a1694970e8dc3061c38713ec5ef6d98/docs/verification.md). The older demo records the earlier rule-reading sequence.
