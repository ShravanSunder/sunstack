# Skill Verification: Proof Plan and Honest Claim Boundary

- **Proof-claims rung (`domain-skill-crafting/references/proof-claims.md`):** **Drafted from approved intent; behavior not yet evaluated.**

## Per-Rule Proof Routes & Planned Static Checks

| Rule | Static / Automated Check | Stage-2 Inspection Focus |
| --- | --- | --- |
| **S1** (`role-lead` + `role-initiative-lead`) | `sunstack lint`, `v2-cruft-removal-contract.test.ts`, `milestone-initiative-lead-contract.test.ts`, `v2-design-and-role-audit-contract.test.ts` | Unconditional `role: lead` startup trigger, single owner for receipt fields, direct-to-owner fallback when no Initiative Lead is seated, zero lost `Completion` blockers |
| **S2** (`practices-preflight`) | `sunstack lint` | Unsigned commit fallback (`git -c commit.gpgsign=false commit`, never `--no-verify`), `git remote -v` push-transport check, merge-only branch-protection signature split |
| **S3** (`practices-how` + `presentation-show-worklog`) | `sunstack lint` | Narrow structural trigger, pinned repo/diff revision, source-unavailable gap, structural-mode completion, trail-row anchor check distinction |
| **S4** (`practices-show-me-your-work` + `role-lead`) | `sunstack-lint`, v2-scoped `rg` confirming zero stale `packet` / `workLog.writeCommand` in v2 skills | Preserved v1 packet `writeCommand` (with prefilled subject) compatibility alongside v2 governing-files wording |
| **S5** (`practices-manage-agents`, bare loads, `K004`) | `sunstack lint --check` + `--rules`, `platform-loading-rules.test.ts` (wildcard warn, portable pass, quoted-example exclusion for `load the`), `active-rulebook.test.ts`, `rg` sweep confirming 0 remaining bare/wildcard sites across the 16 in-scope sites (`practices-delegation/references/execution-forms.md:30` explicitly excluded to prevent base->v2 upward load) | Description length `<= 225` chars (220 chars), zero layer violations |

## Planned Validation Commands
- `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json --check` and `--rules`
- Real `sunstack lint` run on unfixed `practices-how/SKILL.md` (proving `K004` catches `load the \`presentation-*\`` through the real `load` extractor), then on all modified skills after edits (`0` errors, `0` new `K004` warnings), plus an `rg` sweep confirming all 16 in-scope bare/wildcard sites are closed (`practices-delegation/references/execution-forms.md:30` and frozen v1 explicitly excluded)
- `pnpm --dir tests/skills typecheck` (`0` errors)
- `pnpm --dir tests/skills exec vitest run` on `platform-loading-rules.test.ts`, `active-rulebook.test.ts`, and all v2/sunstack-dev contract suites (explicitly noting if `lib/contracts/sync-skills.test.ts` is excluded due to temp-repo commit signing)
- `claude plugin validate .` and `codex plugin list --marketplace sunstack --available --json`
- **Stage-2 Independent Review:** **Claude Opus (`claude-local`, `opus`, `high`)** + **OpenAI Sol (`codex-local`, `gpt-6.2-sol`, `high`)** (two fresh independent different-lineage reviewers, zero authoring history).

## Trigger & Behavioral Proof Cases (Deferred Out of PR)
- **`practices-manage-agents` trigger:**
  - *True prompt:* "Commission an Implementer Sidekick for M2 and verify our Verifier's Sidekick provenance."
  - *Near miss (should NOT trigger):* "Write a bounded prompt for a generic native research helper in a non-v2 repo." (`practices-delegation`)
- **`practices-how` trigger:**
  - *True prompt:* "Map the as-built packages and components changed in this branch so I can assess the architecture."
  - *Near miss (should NOT trigger):* "Design the new package architecture for our upcoming billing service." (`design-program`)
- **Expected behavioral observations (deferred):**
  1. Milestone Lead Sidekick receiving an incomplete `role: lead` call runs `working-with-initiative-lead.md` + `recipient-startup.md` and returns exact gaps before work.
  2. Unattended preflight checks `git remote -v` and permits `git -c commit.gpgsign=false commit` + PR open without parking on Touch ID.
  3. Worklog HTML request with explicit structure ask loads `practices-how/references/as-built-structure.md` at a pinned commit and renders an `ex-tree` component tree inside `"What's done"`.

Live behavioral and trigger trials remain **unverified** in this PR (deferred per owner policy keeping pressure/trigger trials out of skill PRs; not closed by cache refresh alone).
