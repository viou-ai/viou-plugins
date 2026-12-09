# Public directory submission

Directory submission is separate from the public pilot. The release ZIP includes MCP from the first version. Do not submit a skills-only listing intending to attach MCP later.

## Package and listing

Run `pnpm test`, `pnpm package`, and `pnpm package:submission`. Validate the real package in supported clients. For Claude Code, run `claude plugin validate --profile directory plugins/viou` as well as native installation.

The package contains listing copy, brand icon, production MCP URL, privacy/terms/support URLs, six skills, and an onboarding helper. Native clients use URL-only OAuth discovery. The separate OpenAI submission ZIP injects verified OAuth/DCR metadata from `submission/openai-auth.json` into `mcp.json` without changing the shared skills or canonical native configuration. Codex 0.174.0-alpha.17 rejects that per-server extension in locally installed portable packages, while the public submission portal requires it. Use the ordinary ZIP for native installation and validate the submission ZIP in the portal; they are not interchangeable.

OAuth endpoints were read from production discovery on December 9, 2026. Recheck them before submission. No customer key or pre-registered client is embedded.

## Reviewer access

Prepare a dedicated Viou account and sample organization/project with guidance, findings, saved reports/images, completed and incremental reviews, and a controlled GitHub repository. The account needs only the existing permissions used by the cases. Enter credentials and private reviewer instructions in the secure portal, never in this repository or ZIP.

Starting a real review is a deliberate sample-repository operation. Do not use customer projects for submission demonstrations.

## OpenAI

1. Confirm the organization's publishing identity and submission permissions.
2. Upload `dist/viou-0.1.0-openai-submission.zip` using With MCP.
3. Complete the portal's domain challenge on the permitted Viou host. Use the actual challenge value; do not commit it here.
4. Connect through browser OAuth, scan tools, and resolve required findings.
5. Use the five positive and three negative cases in `review-cases.json`; run them with the reviewer account.
6. Attach a recording demonstrating real behavior. See `demo.md` for the recording sequence and current artifact.
7. Submit only when reviewer access and validation work. Publication follows approval separately.

## Claude

Use the public GitHub source and native plugin validation. Prepare the same representative prompts, brand information, privacy link, and reviewer access for Anthropic's directory portal. A public Viou-controlled marketplace is usable independently of directory approval.

## Updates

Bump both manifest versions, update the changelog, rerun package and native behavior checks, and publish the new package source/release. Skills and metadata require a new directory package version. Hosted MCP updates follow the platform's server scan/update flow.

Official references: [OpenAI submission](https://developers.openai.com/plugins/deploy/submission), [Claude distribution](https://code.claude.com/docs/en/plugins/publish).
