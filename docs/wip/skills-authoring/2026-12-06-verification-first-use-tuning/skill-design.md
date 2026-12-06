# Skill design: tuning practices-verification

Part 3 of 4. Answers to [specification.md](specification.md). Whole-file drafts, never committed, under `tmp/skill-writing/2026-12-06-verification-first-use-tuning/drafts/plugins/sunstack-dev/skills/practices-verification/`: `SKILL.md`, `references/project-verification-selection.md`, `references/browser-observation.md`. Each is built from the file on branch `skills/audit-first-use-tuning` at `23ad4205`, read in this run.

## Target and run

Owner plugin `sunstack-dev`; one run, one skill, `practices-verification`.

| Surface | Change |
| --- | --- |
| Trigger | none |
| Main path | steps 1, 2, 4 and 7, Return |
| Depth | `project-verification-selection.md` (Return, steps 3 and 4, When to stop); `browser-observation.md` ("Choose how to drive it") |
| Proof | static now; a fresh verification run later ([skill-verification.md](skill-verification.md)) |

## Trigger

Unchanged: model-invocable, reached unprompted, by name and by other skills' loads. No two-prompt trial owed.

## Main path

**Lens, unchanged:** turn an adopted outcome into an observation on the real target that tells it apart from a named wrong behavior, and report exactly what the evidence establishes.

**Route.** Same seven steps.

| Step | Before | After | Ruling |
| --- | --- | --- | --- |
| 1 | "write the claim the way the user or caller would see it" | adds "part by part where it has several" | R2 |
| 2 | Selection returns skill, absent or conflict | also "with no route for this claim" | R1 |
| 2 | (no proof-principle load) | `MUST load ../principle-prove-it-works/SKILL.md` and return the real path from entry point to where its consequence is seen, and whether a route the grant allows reaches it; placed before the existing `principle-write-tests-that-can-fail` load | R3 |
| 2 | "or scores a prompt, classifier or skill" | "or measures a prompt, classifier or skill against a baseline or comparator" | R7 |
| 2 | "Before a build exists, judge whether the route can reach the outcome at all and what it still needs, and describe no future observation as if it ran." | "Before anything runs, decide whether the route is closed, in one of three ways" (no build; artifact present, grant short; project skill with no route); "Each is a result with what would open the route, never a failure of the product"; evidence short of the outcome "credits nothing"; completion names the way and what would open it | R1 |
| 4 | "isolate the state or instance the run uses" | "the run starts"; plus "When the claim is about a service that already runs, that named service is the target: read it within your grant, and start no second instance and point no tool at another home." | R4 |
| 4 | `IF a run is needed and the declared target shows its readiness signal, MUST load ../principle-prove-it-works/SKILL.md and return …` | Plain instruction: "Once the declared target shows its readiness signal, drive the action the claim names on the real path step 2 named and see its consequence …, or name the exact gap that stopped it." | R3 |
| 4 | "Load the depth for the surface the route crosses" | "for each surface" | D9 |
| 7 | (none) | "A claim with parts gets a state for each part, and the whole is supported only when every part is."; completion "each claim, and each part of one" | R2 |
| 7 | "A feasibility answer says whether the route is viable and what it still needs, and claims nothing about the feature." | deleted; step 2 now carries it | R1 |
| Return | "the route and the target"; "the conclusion each claim supports" | "the route or the way it is closed, and the target"; "each claim and each of its parts" | R1, R2 |

**Branches.** None added or removed. The step 4 proof-principle load stops being a branch (it was `IF a run is needed and …`) and becomes an all-run load at step 2.

**Completion boundary.** `## Completion` unchanged; step 2's and step 7's completions carry the new results.

## Every call site that changed

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Step 2, selection | `MUST load` | `references/project-verification-selection.md` | the selected skill with the detail this claim needs, or with no route for this claim, or absent or conflicting | return extended (R1) |
| Step 2, proof principle | `MUST load` (principle load) | `../principle-prove-it-works/SKILL.md` | the real path from the claim's entry point to where the user or caller would see its consequence, and whether a route your grant allows reaches it | added here, moved from step 4 (R3) |
| Step 4, proof principle | was `IF a run is needed and the declared target shows its readiness signal, MUST load` | same | was the action driven and its consequence seen, or the gap | removed; its observation obligation stays as a plain step-4 sentence (R3) |
| Step 2, experiment principle | `IF … , MUST load` | `../principle-experiment-before-proposing/SKILL.md` | unchanged | condition reworded (R7) |

Unchanged: every other load in `SKILL.md`, and the reference's `principle-one-owner-per-truth` load. All targets are same-plugin relative paths; `platform.md` does not apply.

**Principle-load form check (R3).** Every run of step 2 chooses a route, so the load is `MUST`, not `IF`. Its return names what applying it produced (the real path and whether it's reachable), not the principle's name. One load per decision: the route decision loads it at step 2, and step 4 drives on what that load named without loading it again. When it doesn't apply (pure domain logic), the principle says so itself and the return records that.

## References: contracts

- **`project-verification-selection.md`.** Caller: step 2 (`MUST load`). It now owns the "found, no route for this claim" result beside absent and conflict (R1), and the help fallback (R5, procedure step 3). Taught from: `cli-report-1.md` and `auth-ui-report-1.md`.
- **`browser-observation.md`.** Caller: step 4 (`IF the claim requires browser behavior`). The prohibition now carries its own exception (R6). Taught from: `auth-ui-report-1.md`.
- No new reference, and no shared shape.

## Root topics that apply

| Topic | Governs here |
| --- | --- |
| `change-classes.md` | behavior-changing, one run |
| `proof-claims.md` | "drafted from user intent; behavior not yet evaluated" |
| `generalization.md` | seven rules, cases in [specification.md](specification.md); no repository or product names enter the skill |
| `main-path.md` | lens kept; the closed-route decision sits in step 2 beside the route choice it ends |
| `steering.md` | each change names the friction it answers (table below) |
| `calls-and-placement.md` | call table above; R3's load form |
| `descriptions-and-invocation.md` | unchanged |
| `security.md` | one surface, below |

**Size.** The commission asks for level. `SKILL.md` grows by roughly 145 words (about 6 percent of some 2,450), net of two deletions: the step 7 feasibility sentence and part of the step 4 proof-principle sentence. Most of the growth is the three-way closed route (R1) and the running-service sentence (R4). `project-verification-selection.md` grows by about 70 words (R1, R5). `browser-observation.md` grows by about 15. These are estimates; nothing was counted by a tool.

## Sensitive surfaces

This decision was made before the drafts were written, and written here after them.

```text
sensitive surfaces: shell commands or subprocess behavior — which commands a verifier runs (R4: no second instance, no repointed home; R5: help read, not run, when running it would build, install or execute outside the grant)
entry points: step 4's observation; selection step 3's help reads
untrusted inputs: project scripts and their help paths; a running service's environment
privileged actions: none added; both rulings remove actions
third-party source: none
license / permission state: not applicable
copy-vs-adapt decision: not applicable
decision: allowed — both changes narrow what a verifier executes; no command, network access or write is added
required proof: design review; the later fresh run shows help read, not run, where running would build
public-safe constraints: no repository, product, path or credential enters the skill text
review route: skill-review design stage
```

## Decisions

R1 to R8 are the Lead's rulings; D9 onward are the writer's defaults. The Lead may strike any row.

| # | Decision | Rationale |
| --- | --- | --- |
| R1 | Three ways closed, each a result with what would open it; short-of-outcome evidence credits nothing. Step 2; selection reference; Return. | Router report's "artifact present, full-path route out of grant"; CLI report 1's "canonical owner found, usable route absent". |
| R2 | Parts get their own states; the whole is supported only when every part is. Steps 1 and 7; Return. | CLI report 1: "how to report a two-part claim". |
| R3 | Proof principle loads at step 2 as a `MUST` principle load; step 4 drives on its result. | Router report: "Waiting for readiness makes the principle unavailable when choosing a blocked real path." |
| R4 | A named running service is the target; isolation covers what the verifier starts. Step 4. | CLI reports 1 and 2. |
| R5 | Help read, not run, where running it would build, install or execute outside the grant. Selection step 3. | Auth report 1. |
| R6 | The Playwright prohibition states the committed-suite exception. Browser reference. | Auth report 1. |
| R7 | The experiment condition is "measures … against a baseline or comparator". Step 2. | CLI report 1, auth report 1. |
| R8 | Result words unchanged. | Router, CLI 1 and auth 1 reports; the commissions' wording was the cause. |
| D9 | "Load the depth for each surface the route crosses" (was "the surface"). | Router report: a CLI-owned service with a native subprocess crossed three surfaces; one word, no growth. |
| D10 | The step 7 feasibility sentence is deleted rather than reworded. | Step 2's closed-route result and "credits nothing" carry it, and step 7's "a missing observation is unknown" covers the feature. A deletion toward level. |
| D11 | R1's third way is "the project's verification skill has no route for this claim"; the selection reference reports it as a found skill with no route, never as absent. | Keeps "absent" (no skill) apart from "no route" (skill, no journey), which the CLI verifier had to infer. |
| D12 | The prove-it-works return at step 2 is short (real path and reachability); the failure, round-trip, restart and overlap list stays with step 4's driving sentence. | The list governs what is driven, at step 4; the route decision needs the path and reachability. |

## Friction points about `practices-verification`, with dispositions

Each was seen once (or once per round), on 6 December 2026.

| # | Quoted line, and where it was raised | Disposition |
| --- | --- | --- |
| 1 | Step 2: "Before a build exists, judge whether the route can reach the outcome at all…" (router) | Answered here, R1 |
| 2 | Step 4: "IF a run is needed and the declared target shows its readiness signal, MUST load `../principle-prove-it-works/SKILL.md`" (router) | Answered here, R3 |
| 3 | Step 4: "Load the depth for the surface the route crosses" (router) | Answered here, D9 |
| 4 | Step 7: "each claim is marked supported, unsupported or unknown" against the commissions' words (router, CLI 1, auth 1) | No change, R8: the commissions' fault |
| 5 | Step 2: "return the selected project verification skill … or its absent or conflicting result", owner found with no route (CLI 1) | Answered here, R1 and D11 |
| 6 | A two-part claim when only the offline part can run (CLI 1) | Answered here, R2 |
| 7 | Step 4: "isolate the state or instance the run uses" with an existing service (CLI 1, CLI 2) | Answered here, R4 |
| 8 | Step 2: "or scores a prompt, classifier or skill" (CLI 1, auth 1) | Answered here, R7 |
| 9 | Step 6: "When the cause is unknown, return the observed failure and the missing evidence that would decide it" — wanted a privacy-safe example keeping exit, result state, typed refusal discriminator and elapsed time (CLI 2) | No change: the step already asks for the evidence that would decide the cause; the verifier named its own filter as the gap. One observation; no ruling. Flagged for the Lead |
| 10 | Selection step 3: "the `--help` of each script they name" when running help would execute loader code (auth 1) | Answered here, R5 |
| 11 | Browser: "Never drive the page with Playwright" beside the committed-suite line (auth 1) | Answered here, R6 |
| 12 | Step 7: "an inconclusive run is not a pass"; should also not be read as a product red when a runner prints "1 failed" (auth 2) | No change: step 6 already names a setup failure as its own kind apart from product behavior, and the verifier classified it so. Partly answered by R1's "never a failure of the product" for a closed route |
| 13 | Browser: "through the project's own command, inside your grant", wanting a check for a project command's background network reach (auth 2) | No change here, no ruling: flagged for the Lead. The repository half (a migration helper's update check) is owed to `verify-auth` |

What worked, kept unchanged: "they add mechanics and never add permissions" (router, auth 1, CLI 1); "Equal source doesn't show that the installed target matches" (all three); "A missing observation is unknown, which is different from zero failures" (router, CLI 1); "No checks discovered or run is not green" (auth 1); step 4's readiness line "which an answering port or a live process doesn't give" (auth 2); "Wait on a bounded completion signal that the operation owns" (CLI 2).

## Owed elsewhere

To the repositories' own verification skills and the manual, not this change:

- `verify-codex-router`: unconditional build and install steps with no branch for a prebuilt artifact; no cold startup-only route; the home-guard indicator reads broader than its two-file check; apparatus gates have no applicability note for an observation that changes no apparatus; stale pointers (`board_cli.rs`, `board_model_cli.rs`, `board_records_e2e`, `board_central_e2e`); historical and runnable directions mixed in the board reference; no installed, attach-only board-read route that tells identity success, a typed refusal and a timeout apart (router report §4; CLI reports 1 and 2).
- The `agent-collaboration` manual: its `--help` navigation names no board read leaves, and a linked guide points at the legacy `board` entry (CLI report 1).
- `verify-auth`: fresh builds documented, reuse not; the Node-only cases build proof assets; "Agents need no browser" reads two ways; readiness not mapped per row; no browser cancellation case; failure-path evidence and cleanup; runtime files must sit outside any Git checkout; the internal migration helper's update check reaches the network (auth reports 1 and 2).

## Coordination

- Base: branch `skills/audit-first-use-tuning` at `23ad4205` (session snapshot, not re-checked). The audit-tuning set on the same branch is under review and is untouched; it changes `practices-verification-maintenance`, a different skill.
- Before writing, `skill-creation` searches the repository for "feasibility answer", "scores a prompt, classifier or skill", "Before a build exists" and "isolate the state or instance the run uses", which this change removes, and diffs each draft against its branch file.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time; if the audit-tuning change lands first, the bump follows it.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | proposed | drafts under `tmp/…/drafts/` |

## Review record

Pending: `skill-review` design stage, commissioned by the Lead.
