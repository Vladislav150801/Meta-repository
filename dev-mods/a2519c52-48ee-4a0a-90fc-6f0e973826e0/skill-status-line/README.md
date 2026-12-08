# skill-status-line

Shows the currently active skill in the status line as `/skill-name`.

Whenever a skill is invoked via the Skill tool, the status line displays the
skill name prefixed with a slash (e.g. `/brainstorming`, `/plugin-authoring`).
The indicator clears automatically when a new prompt is submitted without a skill.

This is a development-time plugin loaded from `~/.claude/dev-mods/`. It does
not persist across sessions unless installed via a marketplace.
