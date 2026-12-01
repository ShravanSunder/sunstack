# 2026-11-30 Move research routing, monorepo root, and gh stack into sunstack-dev

- **Plugin:** `sunstack-dev` `3.14.0 -> 3.14.1` (manifests, marketplaces, READMEs).
- **Changed:** `practices-research/references/tool-routing.md` (DeepWiki `read_wiki_*` ban, host-named local OSS checkout), `domain-code-standards/SKILL.md` (monorepo root execution), `practices-wrapup/references/{publish-pr,watch-github}.md` (`gh stack` workflow, owner watch cadence overrides).
- **Validated:** `pnpm --dir tests/skills test` (`44/44`, `416 passed`, `2 skipped`), `tsc --noEmit`, `claude plugin validate .`, `sunstack lint` (`0 errors, 0 warnings`).
- **Platforms:** Claude validated; Codex/Cursor manifests bumped; Antigravity portable paths preserved. Local caches not refreshed pre-merge.
