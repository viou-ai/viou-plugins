---
name: design-ui
description: Use when planning, building, or modifying application UI, UX, or visual design, even when the user does not mention Viou. Read relevant Viou design directives before making design choices.
---

# Design UI with Viou

Identify the app's Viou project and read its relevant design directives before planning or implementing UI. Reuse applicable guidance already read during this task.

Find the project with `list_projects`, using the GitHub repository and the app's directory. Match `applicationDirectory` to the app’s path from the repository root. Ask only when several projects genuinely fit.

Use `list_design_directives` to select relevant topics, then `get_design_directives` to read the compiled guidance, including applicable design rules. If there are no relevant published topics, use an empty directive selection to read general rules through the same tool. Team decisions take precedence when guidance conflicts.

Use the directives to choose layout, components and interaction states. For a new form, follow the app’s patterns for validation and recovery. When practical, inspect the result in the running app. Consult existing findings, PR reviews, reports, and saved visuals selectively when they help. Use `get_image` for saved visuals and check them against the current code.

If no matching project or guidance exists, continue with repository conventions. If access is unavailable, mention it briefly and continue independent work. Configure access only when asked. Respect explicit instructions not to use Viou.

Use existing feedback for ordinary UI work. Start a review only when the user asks for fresh Viou feedback.
