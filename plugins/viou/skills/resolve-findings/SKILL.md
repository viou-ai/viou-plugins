---
name: resolve-findings
description: Analyze existing UI, UX, and visual design feedback or implement improvements informed by findings, Lens selections, or Slack requests. Use relevant feedback without requiring the user to mention Viou.
---

# Resolve useful feedback

Find the Viou project for the intended app with `list_projects`, matching the repository and application directory. Read relevant design guidance before changing UI; reuse guidance already available in the task.

Use `list_findings` for current feedback. Choose literal phrase alternatives from the affected routes and repository terminology, and use text detail for complete prose without images. Follow every cursor before claiming a complete search. For an exhaustive task, omit the text query and scan the project. Include archived feedback when history is relevant rather than imposing extra severity, state, branch, or date restrictions.

For feedback from a particular review, Lens session, or Slack submission, use `list_reviews` and `get_review`. Those results preserve the selected submission's observations; `get_finding` reads the latest finding. Inspect selected evidence with `get_finding` and `get_image`.

Treat findings as potential improvements, possible bugs, or explicit requests. Check relevance against the current code and user goals. Explain worthwhile changes in terms of the experience they improve. Implement them when that is part of the requested work; planning and analysis alone remain read-only against Viou.

After sufficiently resolving a finding in the requested work, normally call `update_finding` with `resolved: true`. Also do this when confirming the requested improvement is already handled. Add a short `resolutionNote` and known GitHub PR or commit URLs in `resolutionReferences`. Local, unpushed changes count; exact adherence to the recommendation and Viou verification are not prerequisites. Archive unwanted or irrelevant feedback when the user authorizes that triage.

If access or context is missing, explain briefly and continue independent work. Do not start another review to replace missing feedback.

Example: “Improve this settings page using the existing feedback.” Evaluate the findings, implement useful improvements, and record the findings sufficiently handled.
