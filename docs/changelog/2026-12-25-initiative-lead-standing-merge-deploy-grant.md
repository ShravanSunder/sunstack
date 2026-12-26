# 2026-12-25 Allow standing owner grants and authorized release processes in `role-initiative-lead` (`sunstack-workflow-v2` `0.27.1`)

- **Plugin:** `sunstack-workflow-v2` `0.27.0 -> 0.27.1` across all three plugin manifests and three marketplace manifests.
- **Skill:** `plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md`.
- **Change:** Replaced the per-target merge/deploy stop ("an explicit owner grant names this exact target and action") with covering owner authorization — accepting a standing owner grant, an owner-authorized repository release/deploy process (running end-to-end once its gates pass without pausing to re-ask per PR or step), or an explicit per-target approval when no standing grant or authorized process applies, while keeping acceptance, review, deferral, UI, and `Sidekick provenance` checks intact.
- **Validation:** `claude plugin validate .`, `codex plugin list --marketplace sunstack --available --json`, `sunstack lint --check` / `role-initiative-lead/SKILL.md`, `pnpm --dir tests/skills typecheck`, and `git diff --check` (exact outputs recorded on the PR). Behavior proof: hotfix drafted from direct owner order; live pressure evals not run.
- **Platform / refresh:** Refresh installed `sunstack-workflow-v2` (`0.27.1`) across Claude Code, Codex, and Antigravity after merge.
