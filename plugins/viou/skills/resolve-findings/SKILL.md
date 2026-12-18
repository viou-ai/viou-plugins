---
name: resolve-findings
description: Analyze existing UI, UX, and visual design feedback or implement improvements informed by findings, Lens selections, or Slack requests. Use relevant feedback without requiring the user to mention Viou.
---

# Resolve useful feedback

Find the Viou project for the intended app with `list_projects`, matching the repository and application directory. Read relevant design guidance before changing UI; reuse guidance already available in the task.

Use `list_findings` for current feedback. Choose literal phrase alternatives from the affected routes and repository terminology, and use text detail for complete prose without images. Follow every cursor before claiming a complete search. For an exhaustive task, omit the text query and scan the project. Include archived feedback when history is relevant rather than imposing extra severity, state, branch, or date restrictions.

For a specific review, Lens session, or Slack submission, find it with `list_reviews` and read it with `get_review`. Request `detail: "full"` for its saved images. Use `get_finding` for the latest observation, which can differ. Pass the chosen image ref to `get_image`.

Treat findings as potential improvements, possible bugs, or explicit requests. Check relevance against the current code and user goals. Explain worthwhile changes in terms of the experience they improve. Implement them when that is part of the requested work; planning and analysis alone remain read-only against Viou.

Check the current state and archive status. Leave fixed or archived findings unchanged unless asked. When fixing an open finding, normally call `update_finding` with `resolved: true` once the improvement is in place or you confirm it was already handled. Add a short `resolutionNote` and known GitHub PR or commit URLs in `resolutionReferences`. Local, unpushed changes count. Archive unwanted feedback when asked to dismiss it.

If access or context is missing, explain briefly and continue independent work. Do not start another review to replace missing feedback.

For “Improve this settings page using existing feedback,” assess the findings, make worthwhile changes, and record which open findings you resolved.
