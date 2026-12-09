---
name: manage-design-rules
description: Save, discuss, revise, disable, or restore lasting UI, UX, and visual design decisions the user requests or approves.
---

# Maintain team design decisions

Find the app's Viou project and read `list_design_rules` before writing. Rules are human-editable decisions about what to do or avoid. Design directives are compiled guidance for reviewing and implementing the app's UI; use them for detailed context rather than editing them.

Use `create_design_rule` for a requested new decision. General app rules need no directive association, even when the project has no directives. Associate a rule only with a relevant published directive returned by Viou.

Use `update_design_rule` with a returned rule ID to revise, disable, or restore a rule. Follow the live tool schema for allowed changes and disabled-rule behavior. Explain material conflicts with existing decisions and preserve existing rules unless the user's request authorizes changing them.

Restore a disabled rule only when the user requests or approves enabling it. If an edit requires restoration and that decision is not authorized, propose the edit rather than restoring the rule just to change its wording.

Save lasting decisions the user requested or approved. Local implementation choices alone do not authorize shared policy changes. A clear authorized decision needs no additional confirmation. Rule writes affect subsequent guidance reads without changing app code or starting compilation.

If the task is only to discuss or propose rules, return proposals without writing. If access is unavailable, explain the limitation.

Example: “Save our decision to preserve form input after a failed save.” Check for an existing equivalent rule, then save the requested general rule.
