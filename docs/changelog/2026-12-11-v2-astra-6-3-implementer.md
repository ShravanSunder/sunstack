# 2026-12-11 Allow OpenAI Astra 6.3 at high for Implementation on owner request

- **Plugin:** `sunstack-workflow-v2` `0.25.0 -> 0.26.0` (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and all three marketplace manifests)
- **Skill:** `sunstack-workflow-v2:practices-manage-agents` (`SKILL.md`). Frozen `sunstack-workflow-v1` not edited.
- **Change:** Under `Implementation`, notes default `high`-effort Implementation uses Gemini Neon `high` (or the other default rows by span) and allows OpenAI Astra 6.3 at `high` on explicit owner request (`owner waiver` in `Sidekick provenance`). Under `Ask-first models`, updates OpenAI Astra to `OpenAI Astra 6.3` at `high` (`Owner must authorize by name (Implementation only)`).
- **Validation:** `pnpm --dir tests/skills typecheck` (0 errors), v2 contract tests (3 files, 9/9 passed), `@sunstack/cli@0.25.0 lint` on `practices-manage-agents/SKILL.md` (`Clean: 0 error(s), 0 warning(s)`, 4 model requests, exit 0), `claude plugin validate .` (passed), `git diff --check` (clean). Behavior proof: drafted from user-directed intent; runtime dispatch not yet evaluated.
- **Platform / refresh:** Refresh installed `sunstack-workflow-v2` across harnesses as requested after PR creation.
