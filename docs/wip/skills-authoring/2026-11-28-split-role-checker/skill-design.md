# Skill Design

Base `origin/main` `66320d69` (merged with `origin/main` `8aed799d`, PR #246); branch `feat/split-role-checker` (all seven single-skill runs land together in one atomic hard-cutover PR).

## Targets and runs in sequence

| Run | Named skill | Kind | Owner plugin | Change |
|---|---|---|---|---|
| 1 | `role-verifier` | `create` | `sunstack-workflow-v2` | Self-contained 🔬 Verifier Sidekick skill absorbing `verification-duty.md` inline + `Base dependency` + `role-checker:10,29,33` + `agents/openai.yaml` + `references/working-with-lead.md` & `working-with-implementer.md` |
| 2 | `role-reviewer` (retiring `role-checker/`) | `create` / `delete` | `sunstack-workflow-v2` | Self-contained 🔎 Reviewer Sidekick skill absorbing `review-duty.md` inline + `Base dependency` + `role-checker:23,29,33` + review-lead stage-reviewer support + `agents/openai.yaml` + `references/working-with-lead.md`; delete `role-checker/` |
| 3 | `practices-manage-agents` (+ companion `design-documents.md:79`) | `update` | `sunstack-workflow-v2` (companion `sunstack-dev`) | 6-role topology; `delegated-agent-call.ts` (`verifier`, `reviewer`, no `checker`); replace `checker-contract.ts` with `verifier-contract.ts` + `reviewer-contract.ts`; `implementer-contract.ts` `pairedVerifier`; `agent-job-packet.ts`; `recipient-startup.md:7,15,27`; `delegation-examples.md`; rename `implementer-verifier-pairing.md`; update `design-documents.md:79`, manifests, READMEs, and `AGENTS.md` |
| 4 | `role-lead` | `update` | `sunstack-workflow-v2` | Rename `working-with-verifier.md` & `working-with-reviewer.md`; cut over `SKILL.md`, `accepting-work.md:29,33`, `working-with-implementer.md:13`, and `checker/files` → `reviewer/files` |
| 5 | `role-initiative-lead` | `update` | `sunstack-workflow-v2` | Cut over map-batch review commissioning from `role-checker` to `role-reviewer` and `../role-lead/references/working-with-reviewer.md` |
| 6 | `role-implementer` | `update` | `sunstack-workflow-v2` | Rename `working-with-verifier.md`; cut over `SKILL.md:36` and `references/working-with-lead.md:39` to `implementer-verifier-pairing.md` |
| 7 | `role-operator` | `update` | `sunstack-workflow-v2` | Update `SKILL.md:12` owner-conversation fallback to recognize both `role-lead` and `role-initiative-lead` while keeping that Lead role's boundary |

## Trigger

- **Run 1 (`role-verifier`, new, 192 chars, `allow_implicit_invocation: true`):**
  > `Use when commissioned as the paired Verifier to challenge proof, build or maintain verify-<app> journeys and scripts, or observe a declared target. Not for product edits, acceptance or review.`
  - `agents/openai.yaml`: `display_name: "Role: Verifier"`, `short_description: "Challenge proof, maintain verify-<app>, and observe targets"` (59 chars, within 25–64), `default_prompt: "Use $role-verifier to challenge proof, maintain verification apparatus, or observe the declared target with your paired Implementer."`, `allow_implicit_invocation: true`.
- **Run 2 (`role-reviewer`, new, 199 chars, `allow_implicit_invocation: true`):**
  > `Use when commissioned as an independent Reviewer (no authoring history) to review code, diffs, designs, skills or map batches and their corrections. Not for product edits, verification or acceptance.`
  - `agents/openai.yaml`: `display_name: "Role: Reviewer"`, `short_description: "Independently review code, designs, skills, or map batches"`, `default_prompt: "Use $role-reviewer for independent review with no authoring history, preserving protected candidates and scope-fitting access."`, `allow_implicit_invocation: true`.
- **Trigger trials (single owner):** `skill-verification.md` owns the complete 7-case neighbor-inclusive trigger-trial matrix for `role-verifier` and `role-reviewer`.
- **Runs 3–7:** existing triggers unchanged.

## Main path, shape choice, and completion boundaries

- **Shape choice:** Inlining `verification-duty.md` into `role-verifier/SKILL.md` (~70 lines) and `review-duty.md` into `role-reviewer/SKILL.md` (~80 lines) removes the 33-line `role-checker` router hop while keeping relationship guides (`working-with-lead.md`, `working-with-implementer.md`) in `references/`. Both charters keep `Base dependency`, `Assignment`, main body, `Methods` (with rewritten `references/working-with-*.md` paths), `Boundary`, `Typed assignment`, and one merged `Completion`.
- **Shared shapes:**
  - `delegated-agent-call.ts`: `["lead", "implementer", "verifier", "reviewer", "operator"]`
  - `verifier-contract.ts` (`VerifierPacket`): `role: "verifier"`, `executionForm: "sidekick"`, `requiredReads.charter: "role-verifier"`, `adoptedReference`, `verificationDesign`, `pairedImplementer`, `work`
  - `reviewer-contract.ts` (`ReviewerPacket`): `role: "reviewer"`, `executionForm: "sidekick"`, `requiredReads.charter: "role-reviewer"`, `limits`, `reviewTarget`, `procedure`, `authorHistory: "none"`
  - `implementer-contract.ts`: `pairedVerifier` (renamed from `pairedChecker`)
  - `agent-job-packet.ts`: `z.discriminatedUnion("role", [LeadPacket, VerifierPacket, ReviewerPacket, ImplementerPacket, OperatorPacket])`

## Sensitive surfaces

| Surface | Decision (2026-11-28) | Boundary & proof |
|---|---|---|
| Hosted Demistify runtime assets in `docs/wip/.../index.source.html` (`theme.css`, `runtime.js`) | `allowed` (preview only) | Human preview page only; not shipped in runtime plugin skills. Verified via 4/4 byte-match build script. |
| Relocated Verifier apparatus writes & `.claude/skills/verify-<app>` symlink / script execution (`role-verifier/SKILL.md`) | `allowed` (moved verbatim) | Moved from `role-checker/references/verification-duty.md`; no widened write/exec authority; bounded by `skillWritePaths`/`scriptWritePaths` ∩ `limits.writePaths`. Verified by `VerifierPacket` schema tests & diff review. |
| Relocated Reviewer `review-investigation` scratch/probe execution & `practices-manage-agents:126` `workspace-write` launch route (`role-reviewer/SKILL.md`) | `allowed` (moved verbatim) | Moved from `role-checker/references/review-duty.md`; protected candidate immutability preserved; no new authority. Verified by `ReviewerPacket` schema tests & diff review. |
| Local Codex/Claude plugin cache refresh | `deferred` | Post-merge / explicit release proof step only; not mutated during PR authoring. |

## Coordination

- Base: `origin/main` at `66320d69` on worktree `/Users/shravansunder/dev/ai-tools.feat-split-role-checker`, branch `feat/split-role-checker`.
- Pre-existing untracked sibling folders inherited from copy-on-write fork (`docs/wip/skills-authoring/2026-11-20-practices-wrapup/`, `docs/wip/skills-authoring/2026-11-22-lean-design-records/`): **do not stage or modify**; stage exact paths of this PR only.
- Frozen `plugins/sunstack-workflow-v1/`: **do not touch**.

## Decisions

| # | Date | Default taken | Rationale |
|---|---|---|---|
| D1 | 2026-11-28 | Hard cutover: delete `role-checker/` and `checker-contract.ts` and rename `working-with-checker-*` / `implementer-checker-pairing.md` / `pairedChecker` with zero forwarding stubs. | Follows `AGENTS.md` hard-cutover policy (no forwarding stubs when moving runtime references) and removes the artificial router role the owner questioned. |
| D2 | 2026-11-28 | Inline `verification-duty.md` into `role-verifier/SKILL.md` and `review-duty.md` into `role-reviewer/SKILL.md` while keeping `working-with-lead.md` and `working-with-implementer.md` under `references/`. | Eliminates an unnecessary extra file load on every run while keeping `SKILL.md` compact (~70–80 lines). |
| D3 | 2026-11-28 | Update `sunstack-dev/shared-references/design-documents.md:79` (removing the old checker duty mapping clause) and bump `sunstack-dev` `3.11.0 -> 3.11.1` alongside `sunstack-workflow-v2` `0.10.1 -> 0.11.0` after merging `origin/main` `8aed799d` (PR #246). | Keeps base reference truthful with direct `verifier` / `reviewer` roles and preserves monotonic plugin versions above `origin/main`. |

## Run status

| Run | Named skill | Status |
|---|---|---|
| 1 | `role-verifier` | reviewed |
| 2 | `role-reviewer` (+ delete `role-checker/`) | reviewed |
| 3 | `practices-manage-agents` (+ `design-documents.md:79`) | reviewed |
| 4 | `role-lead` | reviewed |
| 5 | `role-initiative-lead` | reviewed |
| 6 | `role-implementer` | reviewed |
| 7 | `role-operator` | reviewed |

## Review record

| Round | Reviewers | Verdict | Decision | Dispositions |
|---|---|---|---|---|
| 1 | Fresh Codex Sol (`01a22414-cc4d-78b0-a270-64b41f1f2707`) + Fresh Claude Opus (`82d9b800-0426-4f90-a50b-3f5dc6c32a85`) | Both: `targeted-revision` (split itself confirmed sound; Codex 1–8; Claude F1–F10) | `revise-first` | Split Run 4 into 7 single-skill runs; added dated decisions for all sensitive surfaces; preserved `role-checker:8,10,29,33` and path rewrites; added review-lead stage-reviewer commissioning; added `openai.yaml` specs and `--hidden` grep + manifest inventory; fixed `role-reviewer` verb ("and their corrections", 199 chars); added paired transfer cases for S1–S5; expanded planned trigger trials to include adjacent neighbors (`practices-verification`, `practices-verification-maintenance`, `skill-review`, `design-review`); added `role-verifier` wording contract assertions; fixed lint wording, owner quotes, untracked sibling note, and 4-stop walkthrough in `index.source.html`. |
| 2–4 | Same Codex Sol (`01a22414-cc4d-78b0-a270-64b41f1f2707`) + Claude Opus (`82d9b800-0426-4f90-a50b-3f5dc6c32a85`) | Round 2: Claude `great` / `accepted-to-implement`, Codex `targeted-revision` (4 bounded items); Round 4: Codex `great` / `accepted-to-implement` | `accepted-to-implement` | Moved trigger transcript path into repo-ignored `tmp/2026-11-split-role-checker/`, expanded trigger matrix to 7 neighbor-inclusive cases with `skill-verification.md` as single owner, fixed 4 line anchors, pointed `role-operator:12` at the Lead role's own boundary, added `codex plugin list` to S4, and rebuilt `index.html`. |
| Impl-1 | Fresh Codex Sol (`01a22439-1b1d-75b2-9e49-ebad5d96e8bc`) + Fresh Claude Opus (`de034598-9786-4ca7-a120-041794aff6a0`) | Both: `targeted-revision` (Codex F1–F8; Claude F1–F6) | `revise-first` | Merged `origin/main` `8aed799d` (PR #246), re-bumped `sunstack-dev` `3.11.0 -> 3.11.1`, preserved PR #246 docs & changelog row; restored `role-verifier:51` boundary clause (`no mutation or property strategy, product-suite write grant or general verification framework follows from this role`) and `:12` main-conversation Lead clause; added explicit owner commissioning to `role-reviewer:14` and `working-with-lead.md:3`; shortened `role-verifier` `openai.yaml` `short_description` to 59 chars; removed duplicate loop sentence in `role-reviewer:18`; added `VerifierPacket` extra-`duty` rejection + recursive active v2 scan + `openai.yaml` length assertions; corrected description-only routing label, `send_message` tool counts, local manifest JSON check, and `skill-verification.md:12` lint scope. |
| Impl-2 | Same Codex Sol (`01a22439-1b1d-75b2-9e49-ebad5d96e8bc`) + Claude Opus (`de034598-9786-4ca7-a120-041794aff6a0`) | Both: `great` (Codex: 0 findings; Claude: 0 blocking/important findings, 2 non-blocking nits) | `ready-for-pr` | All Round 1 anchors reopened and confirmed clean; runtime and test code kept unchanged from verified commit `282a9415`. |
