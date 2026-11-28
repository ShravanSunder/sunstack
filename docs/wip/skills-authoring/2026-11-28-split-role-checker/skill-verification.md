# Skill Verification

## Verification routes (S1–S5)

| Item | Outcome | Decision property | Check / route |
|---|---|---|---|
| S1 (Separate `role-verifier` and `role-reviewer` roles, schemas, charters, zero router/`duty` field) | deterministic + trigger trial | Zod parse of `VerifierPacket`, `ReviewerPacket`, `ImplementerPacket` (`pairedVerifier`), `AgentJobPacket`, and `DelegatedAgentCall` (explicitly rejecting `"checker"`), plus charter resolution | Updated `delegated-agent-call.test.ts` and `v2-agent-job-packet.test.ts`; 7 fresh trigger trials (see matrix below) including adjacent neighbor descriptions. |
| S2 (`role-verifier` invariants intact) | deterministic + review check | `Base dependency`, all 4 `work.mode` variants, `adoptedReference`, `verificationDesign`, `pairedImplementer`, `principle-write-tests-that-can-fail`, `principle-prove-it-works`, `verify-<app>` ordering, apparatus boundary, no `review-investigation` access | `v2-agent-job-packet.test.ts` + new `tests/skills/lib/contracts/split-role-checker-contract.test.ts` asserting `role-verifier` wording + `sunstack lint` + `skill-review`. |
| S3 (`role-reviewer` invariants intact) | deterministic + review check | `Base dependency`, `authorHistory: "none"`, `inspect` / `inspect-and-execute` / `review-investigation` access (rejecting `write-and-execute`), `REVIEW.md`/repo review-skill discovery, split delivery vs map-batch admission, review-lead stage-reviewer commissioning | `v2-agent-job-packet.test.ts` + `milestone-initiative-lead-contract.test.ts` + `split-role-checker-contract.test.ts` + `sunstack lint` + `skill-review`. |
| S4 (Hard cutover, 6-role manifests/READMEs/AGENTS, v1 untouched) | deterministic | Zero active `role-checker` / `checker-contract` / `pairedChecker` / `working-with-checker` / `checker/files` / five-role / duty-selector references across hidden manifests and docs; `sunstack-workflow-v2` `0.11.0`, `sunstack-dev` `3.10.2`; `plugins/sunstack-workflow-v1/` clean diff | `rg --hidden -i 'checker\|five[- ]role\|\bduty\b'` across `AGENTS.md`, `README.md`, `plugins/README.md`, `.agents`, `.claude-plugin`, `.cursor-plugin`, `plugins/sunstack-workflow-v2`, `plugins/sunstack-dev` (excluding unrelated English "type checker" / "Demistify checker" / "deterministic checker" hits) + `split-role-checker-contract.test.ts` + `claude plugin validate .` + `codex plugin list --marketplace sunstack --available --json` + `pnpm --dir tests/skills typecheck` + `pnpm --dir tests/skills test`. |
| S5 (`role-operator/SKILL.md:12` dual-Lead fallback) | deterministic | Presence of `(`role-lead` or `role-initiative-lead`)` keeping that Lead role's boundary | Asserted in `split-role-checker-contract.test.ts`. |
| Checked skill rules (`sunstack lint`) | model-judged | Call completeness, descriptions, generalization on all created/changed skill files | `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json`: 0 errors; warnings, uncertain items, and any incomplete calls inspected and dispositioned. |
| Live agent behavior under pressure | eval | Runtime adherence | Unverified in this PR — explicitly waived by owner ("No pressure testing required atm."). |

## Planned trigger trials (to be run after implementation)

Run in seven fresh isolated sessions seeing all 12 `sunstack-workflow-v2` skill descriptions **plus** adjacent host neighbors (`sunstack-dev:practices-verification`, `sunstack-dev:practices-verification-maintenance`, `skill-authoring:skill-review`) and nothing of this design set; raw transcripts, candidate commit/worktree revision, host invocation records, and requested/resolved model names will be saved inside repo-ignored `tmp/2026-11-split-role-checker/trigger-trials-raw.md` (no home-level write):

1. `role-verifier` True: *"You are the paired Verifier for the uploader slice; challenge the Implementer's proof plan and observe the real upload journey on commit a1b2c3."* (expected: `role-verifier`).
2. `role-verifier` Near miss 1 (Reviewer): *"You are an independent Reviewer with no authoring history; review PR #42's diff and verify its five-condition acceptance artifact."* (expected: `role-reviewer`).
3. `role-verifier` Near miss 2 (Uncommissioned verification practice): *"Check whether the export journey actually works on build X right now."* (expected: `practices-verification`, not `role-verifier`).
4. `role-verifier` Near miss 3 (Verification-skill upkeep without role commission): *"Add a new login journey to this repository's verify-app verification skill and update its driver."* (expected: `practices-verification-maintenance`, not `role-verifier`).
5. `role-reviewer` True: *"Commissioned as independent Reviewer with no authoring history: audit the M0 milestone map batch and check repo REVIEW.md rules on the diff."* (expected: `role-reviewer`).
6. `role-reviewer` Near miss 1 (Verifier): *"You are paired with the Implementer to update `.agents/skills/verify-desktop/` and observe the export journey on the declared build."* (expected: `role-verifier`).
7. `role-reviewer` Near miss 2 (Uncommissioned skill/design review): *"Review this skill's design set and draft SKILL.md files before they ship."* (expected: `skill-review`, not `role-reviewer`).

## Proof posture

- `drafted from user intent; behavior not yet evaluated` (owner explicitly waived pressure testing).
