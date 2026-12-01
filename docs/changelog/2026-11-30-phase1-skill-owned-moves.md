# 2026-11-30 Move research routing, monorepo root, and v2 return-token dispatch into owning skills

- **Plugins:** `sunstack-dev` (`3.14.0` -> `3.14.1`), `sunstack-workflow-v2` (`0.17.0` -> `0.17.1`).
- **Affected files:** `practices-research/references/tool-routing.md`, `domain-code-standards/SKILL.md`, `practices-wrapup/references/{publish-pr,watch-github}.md`, `shared-references/phase-return-tokens.md`, `role-lead/SKILL.md`, plugin manifests, marketplace manifests, and plugin READMEs.
- **Behavior change:**
  - `practices-research` owns banning DeepWiki `read_wiki_structure`/`read_wiki_contents` and checking the host-named local OSS checkout.
  - `domain-code-standards` owns running monorepo commands from the repository root with direct path targeting instead of `cd subfolder && ...`.
  - `practices-wrapup` now owns the `gh stack` workflow (`publish-pr.md`) and explicit host/owner watch cadence overrides including `--interval 600` slow jobs (`watch-github.md`).
  - `role-lead` owns the v2 phase return-token dispatch table (`requirements-gap` through `plan-defect`, plus standalone-practice-only `ready-*` rows) using portable `../<skill>/SKILL.md` paths, and `phase-return-tokens.md` points to the role table without calling upward.
- **Validation:** `pnpm --dir tests/skills test` (44/44 files, 417 passed, 2 skipped, exit 0), `pnpm --dir tests/skills exec tsc --noEmit` (exit 0), `sunstack lint` on modified skill files (0 errors, 0 warnings).
- **Platform checks:**
  - Claude Code: `claude plugin validate .` passed (exit 0).
  - Codex: manifest bumped in `.agents/plugins/marketplace.json` and `.codex-plugin/plugin.json` (live marketplace upgrade not run pre-merge).
  - Cursor: manifest bumped in `.cursor-plugin/marketplace.json` and `.cursor-plugin/plugin.json` (no local CLI validator run).
  - Antigravity: portable base-root anchor (`../..`) preserved; plugin cache not refreshed pre-merge.
