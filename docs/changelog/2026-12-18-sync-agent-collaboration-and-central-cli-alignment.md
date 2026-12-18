# 2026-12-18 Sync `agent-collaboration` (`1e5e1c4c69d5`) and align Central CLI & vocabulary

- **Plugins:** `sunstack-workflow-v2` `0.26.0 -> 0.26.1` and `sunstack-dev` `3.21.0 -> 3.21.1` (all 6 `plugin.json` and 3 marketplace manifests; `sunstack-workflow-v1` untouched).
- **Skills:** vendored `sunstack-workflow-v2:agent-collaboration` (via `scripts/sync-skills.ts`, `agents/openai.yaml` preserved); `sunstack-dev:practices-show-me-your-work`, `presentation-show-worklog`, `practices-collaboration`.
- **Change:** Repoints `plugin-sources.json` to `agentswitchboard/agent-collaboration@1e5e1c4c69d5`, aligns `work-trail` flags/categories/migration to live `0.1.233`, and aligns collaboration discovery/seats/threads to Central `workspace -> area -> project / thread`.
- **Validation:** `sync-skills.ts --check` (0), `claude plugin validate .` (passed), `sunstack lint --check` & `--prepare` (`146` mechanical checks, 0 errors/warnings), `tests/skills` typecheck (0) & suite (`37/39` with `commit.gpgsign=false`; 2 pre-existing `main` failures unchanged), `git diff --check`. Behavior proof: drafted from owner-authorized intent; live behavioral pressure evals not yet run.
- **Platform / refresh:** Refresh installed `sunstack-workflow-v2` and `sunstack-dev` across harnesses after merge.
