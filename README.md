# Viou plugins

One Viou plugin for Codex and Claude Code, backed by the hosted Viou MCP.

[Install and use Viou](plugins/viou/README.md) · [Verification status](docs/verification.md) · [Directory submission](docs/submission.md)

Customer workflow content lives in `plugins/viou/skills` and is shared between both clients. Host configuration files and catalogs wrap the same files. This repository contains no local server or customer credentials.

## Development

Use Node 24.22.2 and pnpm 12.26.0.

```sh
pnpm test
pnpm package
pnpm package:submission
```

The package command creates `dist/viou-0.1.0.zip` for native installation. The submission command creates `dist/viou-0.1.0-openai-submission.zip`, adding the OAuth metadata required by OpenAI's portal. Shared skills and identity are identical. It does not upload, publish, or change a client configuration. Validate native loading and behavior using the release checklist before publishing an update.

Workflow text and packaging use the [MIT license](plugins/viou/LICENSE). Viou service and branding rights are separate.
