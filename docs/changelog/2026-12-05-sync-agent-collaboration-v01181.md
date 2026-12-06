# 2026-12-06: Sync vendored `agent-collaboration` skill (`v0.1.181` + `#527`) and fix `practices-collaboration` DM addressing

- **Plugins:**
  - `sunstack-workflow-v2` `0.17.0` -> `0.17.1` (all 6 plugin/marketplace manifests + `plugins/README.md` + `plugins/sunstack-workflow-v2/README.md` + `plugin-sources.json` + contract tests).
  - `sunstack-dev` `3.14.1` -> `3.14.2` (all 6 plugin/marketplace manifests + `plugins/README.md` + `plugins/sunstack-dev/README.md`).
- **Affected skills:**
  - `plugins/sunstack-workflow-v2/skills/agent-collaboration/SKILL.md` (vendored via `scripts/sync-skills.ts`, preserving local `agents/openai.yaml`).
  - `plugins/sunstack-dev/skills/practices-collaboration/SKILL.md` (line 40).
- **Behavior change:**
  - Updated `plugin-sources.json` pin for `agent-collaboration` from `e47a2bf8152a3b6d7cb9e0ca5aea6ba35a07108b` (`v0.1.176`) to `2d6b420ec4afe29cf85dc3a1723be8ffd8c371c4` (`v0.1.181` `#523` + `#527`), documenting MVP1 interactive-chat admission (`codex-router session admit`, `0600` Hop 1 bearer tokens, `SWITCHBOARD_SESSION_ID`, `--target-machine-id`, printing the ready-to-run `session admit` command on `sessionNotAdmitted`/`unknownSession`), and the exact `agent-collaboration message send --to '{"machineId":"<enrolled-machine-id>","sessionId":"<target-session-id>"}'` format + `codex-router central machines --json` enrolled `machineId` discovery.
  - Updated `practices-collaboration` so cross-session `message send` uses Central's enrolled `machineId` + `sessionId` per `agent-collaboration` rather than passing a `SessionRef` (which returns `invalidAddress`), reserving `SessionRef` for `conversation create`/`prompt`/`inspect`.
- **Validation:** Verified via `node scripts/sync-skills.ts --skill agent-collaboration --source-repo /Users/shravansunder/code/projects/codex-router --check`, `pnpm --dir tests/skills typecheck`, `pnpm --dir tests/skills test`, `agy plugin validate --strict`, `claude plugin validate .`, and `git diff --check`.
