# 2026-11-30 Move research routing, monorepo root, and v2 return-token dispatch into owning skills

- **Plugins:** `sunstack-dev` (`3.12.0` -> `3.12.1`), `sunstack-workflow-v2` (`0.15.1` -> `0.15.2`).
- **Affected files:** `practices-research/references/tool-routing.md`, `domain-code-standards/SKILL.md`, `role-lead/SKILL.md`, plugin manifests, marketplace manifests, and plugin READMEs.
- **Behavior change:**
  - `practices-research` now owns banning DeepWiki `read_wiki_structure`/`read_wiki_contents`, checking local OSS checkouts under `~/code/opensource/`, and preferring a bounded research helper.
  - `domain-code-standards` now owns running monorepo commands from the repository root with direct path targeting instead of `cd subfolder && ...`.
  - `role-lead` now owns the v2 phase return-token dispatch table (`requirements-gap` through `ready-for-review`) so global user prompts can link to it cleanly without duplicating workflow routing.
- **Validation:** `pnpm --dir tests/skills test` (42/42 files, 406 passed, 2 skipped, exit 0), `pnpm --dir tests/skills exec tsc --noEmit` (exit 0), `claude plugin validate .` (exit 0), and `sunstack lint` on the 3 edited skill files (0 errors, 0 warnings).
- **Refresh / reinstall:** Not refreshed locally (pre-merge PR; refresh after merge).
