# 2026-12-01 Remove README cruft, slim plugin READMEs, tighten changelog rules, and drop dead base return tokens

- **Plugin:** `sunstack-dev` `3.14.1 -> 3.14.2` (zero edits in `plugins/sunstack-workflow-v2/`; v2 schema/README cleanup runs on Track A `0.18.0`).
- **Changed:** Deleted 7 duplicate/stub READMEs (`plugins/README.md`, `docs/wip/**/README.md`, `ops-linear-tracking/README.md`, retired `implementation-review-swarm/README.md`); slimmed 5 active plugin READMEs (`sunstack-dev`, `skill-authoring`, `agentstudio`, `ai-scaffold`, `dev-workflow-tools`) to 2 succinct paragraphs (what it is + how to install); shortened `AGENTS.md` changelog rules to 4-8 lines; removed dead `ready-*` / `phase-return-tokens.md` pointers from `discuss-clarify-mental-models` and `docs-maintain`.
- **Validated:** `pnpm --dir tests/skills test` (`44/44`, `416 passed`, `2 skipped`), `tsc --noEmit`, `claude plugin validate .` (zero advice warnings). Local caches not refreshed pre-merge.
