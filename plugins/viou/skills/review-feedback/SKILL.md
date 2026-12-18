---
name: review-feedback
description: Read existing Viou feedback for PR reviews, UI/UX improvements on a branch, or work on reported feedback, even when the user does not mention Viou. Unrelated backend implementation is outside this workflow. Request a new Viou review only when the user deliberately asks for fresh feedback.
---

# Use existing review feedback

Identify the app's Viou project, repository, and intended PR or branch. Reuse project and design guidance already established in the task. Viou usually reviews PRs automatically.

Use `list_reviews` to find matching feedback, then `get_review` to read selected results. Filter by the intended PR or branch and use `source: ["review"]` for automated reviews. Lens, Slack, and manual submissions are also available when relevant to the task.

Check the saved target commit against the relevant current code. Check whether older feedback still applies. When assessing a whole PR, follow `changesSince` references as needed to include earlier review findings. Qualify unavailable history.

For a running review, use status detail and honor `pollAfterSeconds`. Continue independent requested work where useful. For completed results, read relevant pages and coverage limitations. For saved images, use `get_review` with `detail: "full"` and pass selected refs to `get_image`. The latest `get_finding` images may be from another review. An empty incremental result does not establish that the whole PR has no findings.

Assess findings and implement worthwhile changes when requested. Check `currentState` and `archived` first. Leave fixed or archived findings unchanged unless asked. When the requested work sufficiently addresses an open finding, call `update_finding` with a short note and known PR or commit references. Analysis stays read-only.

If no suitable review exists, say so briefly and continue the requested repository work. A generic request to review or improve a PR does not submit another review.

## Deliberately request fresh feedback

When the user clearly asks Viou to perform a new review, use `start_review` with the app's project and a pushed branch or PR. This includes branch reviews before a PR exists. A clear request needs no additional confirmation. Reviews count toward the organization’s allowance. PR reviews publish GitHub checks and may post comments.

Retain `requestKey` and identical arguments after an uncertain response. Use branch-only `focusArea` when appropriate and `expectedCommit` when a particular head is intended. Follow the returned execution, including `review_in_progress`, with `get_review` and its polling interval.

For “Review this PR and fix worthwhile issues,” read existing feedback. For “Run a fresh Viou review of this pushed branch,” start a review.
