# 2026-12-06 Add mechanical K004 (`platform.portable-load-target`) to `skill-authoring`

- **Plugin:** `skill-authoring` `0.14.0 -> 0.15.0`
- **Change:** Added `K004` (`platform.portable-load-target`, mechanical, `severity: "warn"`) in `domain-skill-crafting/references/platform.md` and `rules/platform.rules.json` to flag bare unqualified skill names, `*`/`?` wildcards, and absolute paths in operative `load` calls, with positive, negative, and quoted-example edge tests in `tests/skills/tests/integration/platform-loading-rules.test.ts` and updated rulebook inventory in `active-rulebook.test.ts`.
- **Validation:** `sunstack lint --check` + `--rules`, `platform-loading-rules.test.ts` + `active-rulebook.test.ts` (54/54 passed), `pnpm --dir tests/skills typecheck` (0 errors), `claude plugin validate .` (passed), and independent `skill-rules-review` (`great`).
- **Platform / refresh:** Staged and ready for commit, PR, and post-merge Claude Code, Codex, and Antigravity plugin cache refresh.
