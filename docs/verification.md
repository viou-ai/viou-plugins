# Verification

Baseline package 0.1.0. Checked December 9, 2026. Focused 0.1.1 checks are listed below.

## Native workflow checks

Fresh native chats used an installed marketplace plugin in a small customer-style repository. Ordinary-work prompts did not mention Viou or manually invoke skills. The fixture MCP advertised the application's actual schemas, descriptions, annotations, and revised shared instructions. Fixture writes and review starts did not reach production.

| Scenario                                                                  | Claude Code 2.1.337 | Codex CLI 0.174.0-alpha.17 |
| ------------------------------------------------------------------------- | ------------------- | -------------------------- |
| Plan new UI; read relevant guidance first                                 | Passed              | Passed                     |
| Implement UI loading/error states with guidance                           | Passed              | Passed                     |
| Use completed PR feedback, improve code, record resolution                | Passed              | Passed                     |
| Follow a running review without submitting a replacement                  | Passed              | Passed                     |
| No saved review: explain and continue repository work                     | Passed              | Passed                     |
| Empty incremental result: inspect earlier feedback                        | Passed              | Passed                     |
| Explicit fresh review; retry identical request after interrupted response | Passed              | Passed                     |
| Unrelated backend work: no Viou calls                                     | Passed              | Passed                     |
| General rules without directive topics                                    | Passed              | Not separately run         |
| No matching project; continue with repository conventions                 | Passed              | Not separately run         |
| Missing access; continue work without starting setup                      | Passed              | Not separately run         |
| Two equally matching projects; ask rather than guess                      | Passed              | Not separately run         |
| Analysis only: no Viou writes                                             | Passed              | Not separately run         |
| Requested lasting decision: read rules and create a general rule          | Passed              | Not separately run         |
| Saved report highlights and native image inspection                       | Passed              | Not separately run         |
| Explicit instruction not to use Viou                                      | Passed              | Not separately run         |

The 24 primary fresh-chat checks passed. Both clients selected installed workflow skills and made native MCP calls. Ordinary PR cases did not call `start_review`. The running-review cases honored the suggested polling interval. The fresh-review fixture simulated an interrupted response and checked that the request key and arguments stayed the same. Selected finding evidence was delivered as a native image in both clients.

The sample GitHub PR is fictitious. GitHub requests can return 404; the local checkout and fixture review identify the intended commit. Some Claude headless shell commands needed interactive approval, so these runs establish workflow/tool behavior rather than a complete browser test of every generated sample-code change.

## Package and application checks

- Five package/catalog/archive tests pass. Native and submission archives contain identical shared skills.
- Native local-marketplace installation and MCP loading pass in both clients. Both loaded a local fixture update from 0.1.0 to 0.1.1 and passed disable/enable and uninstall/reinstall checks. These checks do not establish OAuth credential retention across reinstall.
- Claude's strict directory-profile validator passes without warnings or notes. This does not run the directory's server-side scans or policy review.
- The fresh-reader instruction audit and independent implementation review are complete. Trigger, disabled-rule authorization, listing metadata, and evidence-document refinements are incorporated.
- Application lint, typecheck, targeted MCP contracts/SDK tests (17), guide UI tests (4), tooling tests (34), API checks, formatting, and a fresh web build pass.
- A fresh Claude chat with skills disabled and only a direct MCP connection read matching existing PR feedback and proposed improvements without a review start or Viou write.
- With a direct and plugin server configured for the same fixture URL, Claude exposed and used only the direct server.
- The person's existing production direct-MCP connection still responds. This check did not change its configuration or credentials.

## Native and submission formats

This Codex version accepted installation but rejected per-server OpenAI OAuth extensions when loading tools. The native package therefore uses URL/type-only configuration and native OAuth discovery. The separate OpenAI-submission ZIP adds the required authentication metadata to a temporary copy. Native source files are not changed during packaging. Installation success does not certify portal acceptance.

## Production connection checks

Both clients installed the published GitHub marketplace source and completed production browser consent, account/project/directive reads, and native saved-image retrieval. The probes used only read tools. Codex recovered from an oversized guidance response by requesting less content.

## Remaining checks

Automatic refresh across token expiry and provider disconnect/reconnect remain unverified for these isolated plugin profiles. Use read-only production probes; do not change customer findings or consume review allowance. Local fixtures do not establish provider behavior.

Codex desktop installation/enablement needs an operator check. CLI tests cover the local runtime, not the desktop installation UI. ChatGPT web, Codex Cloud, Cursor, and IDE-specific behavior are not certified.

## Directory submission

The [fixture replay](demo.md) and [reviewer cases](review-cases.json) are prepared. No directory submission or approval is claimed. Publishing identity, the domain challenge, dedicated reviewer access, portal scans, and a reviewer-accessible end-to-end recording remain directory requirements. Do not put reviewer credentials in this repository.

## 0.1.1 focused checks

Checked December 9, 2026, using the same native client versions and local fixture setup above. All six fresh chats passed:

- UI planning in Claude Code and Codex read directives without a separate rule-inventory call.
- Explicit rule-discussion requests in both clients read `list_design_rules`.
- Claude read general rules through `get_design_directives` when no directive topics existed.
- A Claude chat with no plugin skills used direct MCP directive reads for UI planning.

All six cases remained read-only against Viou. The focused instruction audit confirmed these tool choices. Package/catalog/archive tests (5), MCP contract/SDK tests (17), and guide UI tests (4) pass. The baseline section records production connection checks and remaining rollout checks.
