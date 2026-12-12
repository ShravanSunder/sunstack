# 2026-12-11 Allow medium and high thinking effort for v2 Ask-first frontier models

- **Plugin:** `sunstack-workflow-v2` `0.25.0 -> 0.26.0` (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and all three marketplace manifests)
- **Skill:** `sunstack-workflow-v2:practices-manage-agents` (`SKILL.md`). Frozen `sunstack-workflow-v1` not edited.
- **Change:** Updates the `Ask-first models` frontier table (`OpenAI Astra`, `Claude Fable`, `Gemini Carbon`) thinking effort to `medium, high` while keeping owner authorization by name unchanged.
- **Validation:** `pnpm --dir tests/skills typecheck` (0 errors), v2 contract tests (3 files, 9/9 passed), `@sunstack/cli@0.25.0 lint` on `practices-manage-agents/SKILL.md` (`Clean: 0 error(s), 0 warning(s)`, exit 0), `claude plugin validate .` (passed), `git diff --check` (clean). Behavior proof: drafted from user-directed intent; runtime dispatch not yet evaluated.
- **Platform / refresh:** Refresh installed `sunstack-workflow-v2` across harnesses after merge.
