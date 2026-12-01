# 2026-11-30 Move research routing, monorepo root, and v2 return-token dispatch into owning skills

- **Plugins:** `sunstack-dev` (`3.14.0` -> `3.14.1`), `sunstack-workflow-v2` (`0.16.0` -> `0.16.1`).
- **Affected files:** `practices-research/references/tool-routing.md`, `domain-code-standards/SKILL.md`, `shared-references/phase-return-tokens.md`, `role-lead/SKILL.md`, plugin manifests, marketplace manifests, and plugin READMEs.
- **Behavior change:**
  - `practices-research` now owns banning DeepWiki `read_wiki_structure`/`read_wiki_contents` and checking the host-named local OSS checkout.
  - `domain-code-standards` now owns running monorepo commands from the repository root with direct path targeting instead of `cd subfolder && ...`.
  - `role-lead` now owns the v2 phase return-token dispatch table (`requirements-gap` through `plan-defect`, plus the three `ready-*` tokens marked as standalone-practice only) using portable `../<skill>/SKILL.md` paths, and `phase-return-tokens.md` points to the role table without calling upward.
- **Validation:** `pnpm --dir tests/skills test` (43/43 files, 411 passed, 2 skipped, exit 0), `pnpm --dir tests/skills exec tsc --noEmit` (exit 0), `sunstack lint` on modified skill files (0 errors, 0 warnings).
- **Platform checks:**
  - Claude Code: `claude plugin validate .` passed (exit 0).
  - Codex: manifest bumped in `.agents/plugins/marketplace.json` and `.codex-plugin/plugin.json` (live marketplace upgrade not run pre-merge).
  - Cursor: manifest bumped in `.cursor-plugin/marketplace.json` and `.cursor-plugin/plugin.json` (no local CLI validator run).
  - Antigravity: portable base-root anchor (`../..`) preserved; plugin cache not refreshed pre-merge.
