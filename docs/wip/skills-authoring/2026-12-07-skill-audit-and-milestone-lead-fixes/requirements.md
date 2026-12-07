# Requirements: Skill Audit Fixes, Milestone Lead Reference, Unattended Commit Rules, and As-Built Structure

## Source Evidence & Owner Intent
1. **Owner wrap-up architecture gap (2026-12-07):** When asking at wrap-up for "show me your work + HTML + log: what are the packages and components, what did you finish, package/component structure, and all high-level info to assess if it's good architecture", `presentation-show-worklog` only reads the work trail (four status/decision/proof questions, cannot read code/diff) and `practices-how` traces behavior rather than as-built package/component structure.
2. **Owner Milestone Lead & Initiative Lead clarification (2026-12-07):** Keep `role-lead` as one skill (do not split into `role-project-lead` / `role-milestone-lead` and do not break `role-lead`'s cross-plugin anchor); extract Milestone Lead upward-reporting mechanics into `role-lead/references/working-with-initiative-lead.md`, and make both `role-lead` and `role-initiative-lead` `Completion` sections scannable bulleted lists.
3. **Owner unattended preflight & commit signing correction (2026-12-07):** `practices-preflight/references/unattended-readiness.md:11` caused agents to park PR creation overnight because `~/.gitconfig` enables 1Password SSH signing (`gpgsign = true`). Unattended preflight must never block `git commit` or PR creation on commit signing — agents use `git -c commit.gpgsign=false commit` (`--no-gpg-sign`, never `--no-verify`) when unattended/AFK or when signing prompts fail, or a non-interactive agent signing key when a repo forbids unsigned commits.
4. **Independent Claude Opus audit (`f4993380`, `2026-12-07`, base `8fab0368`) + repo-wide sweep:**
   - Stale `packet` / `workLog.writeCommand` wording survives in `practices-show-me-your-work/SKILL.md:8,14,43`, `references/record-entries.md:5,46,149`, and `role-lead/references/working-with-implementer.md:3,13` after `#271` deleted v2 Zod packets.
   - `practices-manage-agents` trigger overlaps `practices-delegation` on plain `"delegate this"`.
   - 16 bare or wildcard `load` call sites across 11 active skills in `sunstack-dev` and `sunstack-workflow-v2` (found by repo-wide `rg` sweep on `8fab0368`) violate `K004` (`platform.portable-load-target`), and `K004` misses `load the \`presentation-*\`` because `"the"` sits between `load` and the backtick.

## Scope & Non-Goals
- **In scope (one coordinated PR in `ShravanSunder/sunstack`, local checkout `ai-tools`, base `8fab0368`):**
  - `sunstack-workflow-v2` (`0.21.0 -> 0.22.0`): `role-lead`, `role-initiative-lead`, `practices-manage-agents`, plus 4 v2 bare `load` target fixes.
  - `sunstack-dev` (`3.18.0 -> 3.19.0`): `practices-preflight`, `practices-how`, `presentation-show-worklog`, `practices-show-me-your-work`, plus remaining `sunstack-dev` bare/wildcard `load` target fixes.
  - `skill-authoring` (`0.15.0 -> 0.16.0`): `K004` (`platform.rules.json`) allowing `load (?:the\s+)?` + edge test.
- **Out of scope:** Frozen `plugins/sunstack-workflow-v1/`; adding a 5th section to `presentation-show-worklog` (keeps the adopted 4-section house style by placing the component tree inside `"What's done"`); `devfiles` global instructions (handled separately in `devfiles#34`).
