---
name: design-ui
description: Use when planning, building, or modifying application UI, UX, or visual design, even when the user does not mention Viou. Read relevant Viou design guidance before making design choices.
---

# Design UI with Viou

Identify the app's Viou project and read its relevant design directives and general rules before planning or implementing UI. Reuse applicable guidance already read during this task.

Find the project with `list_projects`, using the GitHub repository and the app's directory. A repository can have different projects for different apps; `applicationDirectory` is relative to its root. Ask only when several projects genuinely fit.

Use `list_design_directives` to select relevant topics, then `get_design_directives` to read them. The response includes general rules. If there are no relevant published topics, request general rules with an empty directive selection. Use `list_design_rules` for a lightweight checklist or a discussion of team decisions. Team decisions take precedence when guidance conflicts.

Apply the guidance to the user's requested plan or code changes. Consult existing findings, PR reviews, reports, and saved visuals selectively when they help. Use the advertised tool schemas and read images with `get_image`; saved captures may predate the current code.

If no matching project or guidance exists, continue with repository conventions. If access is unavailable, mention it briefly and continue independent work rather than starting setup. Respect explicit instructions not to use Viou.

Example: “Add loading and error states to this form.” Read applicable form guidance, then implement the requested states. An ordinary UI change does not call for a new Viou review.
