# 2026-12-18: Sync `agent-collaboration` (`1e5e1c4c69d5`) and align Central CLI & vocabulary

- **Plugins:**
  - `sunstack-workflow-v2` `0.26.0` -> `0.26.1` (6 manifests + `plugin-sources.json` + vendored `agent-collaboration` skill).
  - `sunstack-dev` `3.21.0` -> `3.21.1` (6 manifests + `practices-show-me-your-work`, `presentation-show-worklog`, `practices-collaboration`).
- **Affected skills:**
  - `plugins/sunstack-workflow-v2/skills/agent-collaboration/{SKILL.md,references/mcp-usage.md}` (synced via `scripts/sync-skills.ts`, preserving `agents/openai.yaml`).
  - `plugins/sunstack-dev/skills/practices-show-me-your-work/{SKILL.md,references/record-entries.md,references/no-board-trace.md}`.
  - `plugins/sunstack-dev/skills/presentation-show-worklog/references/read-and-summarize.md`.
  - `plugins/sunstack-dev/skills/practices-collaboration/{SKILL.md,references/work-home-discovery.md,references/waiting-and-listening.md}`.
- **Behavior change:**
  - Repointed `plugin-sources.json` for `agent-collaboration` to `agentswitchboard/agent-collaboration@1e5e1c4c69d5f53b28b96858a4f4ba698202e41b` and synced the updated skill (live `0.1.233` admission, DM, workspace/thread, and non-blocking `session admit` workflows).
  - Aligned `work-trail show`/`add` commands and retry/migration semantics to live `0.1.233` (`--workspace-id`, positional `<project-id>`, `--order`/`--position`, `--category`/`--body`/`--request-id`/`--supersedes`, `request status`, `reference add`/`link-add`; removed retired `--project-id`, `--after`, `--row-id`, `--actor`, `--subject`, `--link`).
  - Aligned `practices-collaboration` work-home discovery and waiting guidance from retired `project -> board -> topic` / repository associations to live Central `workspace -> area -> project / thread`.
- **Validation:** `scripts/sync-skills.ts --check`, `claude plugin validate .`, `sunstack lint --check`, `pnpm --dir tests/skills typecheck`, `sync-skills.test.ts` (7/7 with `commit.gpgsign=false`), `tests/skills` suite (37/39 files pass with `commit.gpgsign=false`; 2 pre-existing `main` failures unchanged), and `git diff --check`.
