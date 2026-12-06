# Skill design: tuning practices-verification

Part 3 of 4. Answers to [specification.md](specification.md).

**Revision 2**, 6 December 2026, from the Lead's steer 2 after design review round 1. The three drafts under `tmp/skill-writing/2026-12-06-verification-first-use-tuning/drafts/plugins/sunstack-dev/skills/practices-verification/` are rebuilt from the shipped files on this branch: `SKILL.md`, `references/project-verification-selection.md` and `references/browser-observation.md`. The frozen revision 1 copies under the review folder stay as they are. Drafts are never committed.

**Revision 3**, 6 December 2026, from the Lead's steer 3 and its addendum. Only `SKILL.md` changes, in three places:

- **Intro, fourth paragraph:** ruling V9.
- **Step 2:** the shipped clause D13 had dropped is restored (S3-2).
- **Step 7:** the credit and whole-claim sentences are merged (S3-3).

The two references are unchanged from revision 2.

## Target and run

Owner plugin `sunstack-dev`; one run, one skill, `practices-verification`.

| Surface | Change |
| --- | --- |
| Trigger | none |
| Main path | steps 1, 2, 4 and 7, and Return |
| Depth | selection reference (Return, step 3's help, step 4's no-route, When to stop); browser reference ("Choose how to drive it") |
| Proof | the static check and the design review now; fresh behavior runs later ([skill-verification.md](skill-verification.md)) |

## Main path

**Lens, unchanged:** turn an adopted outcome into an observation on the real target that tells it apart from a named wrong behavior, and report exactly what the evidence establishes.

| Step | Shipped | Revision 2 (revision 3 where marked) | Ruling |
| --- | --- | --- | --- |
| Intro, fourth paragraph | "Make the observations yourself." | Revision 3: "The expected outcome, the choice of probe and the judgment are yours, whoever makes the run." The delegation load is unchanged. Then: "When the route needs access you don't hold and your caller or another seat holds it, hand back the exact command and what must be kept; judge what comes back as you would a helper's evidence, credited to that route, target and caller only, and name what the packet doesn't show." | V9 |
| 1 | "write the claim the way the user or caller would see it"; completion names "the wrong behavior and the allowed alternative" | "…part by part where it has several"; completion: "the wrong behavior and the allowed alternative for each part that needs its own" | R2, V3 |
| 2 | Selection returns skill, absent or conflict; "With an absent result, keep the setup gap… ; an observation request never writes a project skill or starts `practices-verification-maintenance`." | "absent, no-route or conflicting"; "With an absent or no-route result, keep the setup gap and make only the bounded check…". Revision 2 dropped the clause about maintenance (D13); revision 3 restores it unchanged (S3-2). | V1, S3-2 |
| 2 | "trace the entry point to the effect the claim names" | "…the effect each part names" | V3 |
| 2 | (no proof-principle load here) | `IF the claim is about an outcome a user or caller would see through a real entry point, MUST load ../principle-prove-it-works/SKILL.md and return the real path and whether a route your grant allows reaches it; a closer route through that entry point, such as a fixture, counts only for the part it reaches, as that narrower thing.` | V4 |
| 2 | "or scores a prompt, classifier or skill" | "or measures a prompt, classifier or skill against a baseline or comparator" | R7 |
| 2 | "Before a build exists, judge whether the route can reach the outcome at all and what it still needs, and describe no future observation as if it ran." | "Before you start, build or drive anything, check, from that return where it loaded, that each part's route is one your grant allows on the target the request names; where it isn't, say for each route you considered what it lacks, such as a build not yet made, a build step, install, credential or tool's home outside your grant, or a target described and not named, and what would open it, and describe no future observation as if it ran." | V1, V2, V4 |
| 2 | Completion: "…or the feasibility answer names what the route still needs" | "for each part, the route names what stays real…, or what the route lacks and what would open it" | V1, V3 |
| 4 | "When a run is needed, find the signal that says the target is ready…, and isolate the state or instance the run uses." | "When a part still needs a run on an allowed route, find the signal that says its named target is ready…, and isolate the state or instance the run starts." | V2, R4 |
| 4 | (none) | "When the request names a service that already runs as the target, read it within your grant; start no second instance and point no tool at another home. A running service the request describes and doesn't name goes back to your caller as the exact question." | V2, R4 |
| 4 | `IF a run is needed and the declared target shows its readiness signal, MUST load ../principle-prove-it-works/SKILL.md and return the action…, or the exact gap that stopped it.` | "Once the target shows its readiness signal, drive the action the claim names and see its consequence…, or name the exact gap that stopped it; a part with a reused, missing-route or setup result goes forward to step 6 unchanged." | V2, V4 |
| 4 | "Load the depth for the surface the route crosses" | "for each surface" | D9 |
| 7 | "return, for each claim, whether the evidence supports it…" | "for each claim and part"; then, merged into one sentence in revision 3: "Evidence credits only the part it decides (a help text decides what the help says, not what the tool does; an identity or a version decides neither), and the whole is supported when every required part is, unsupported when any required part is, and otherwise unknown, even when an unsupported result's cause is unknown." | V3, S3-3 |
| 7 | "A feasibility answer says whether the route is viable and what it still needs, and claims nothing about the feature." | "A route your grant doesn't allow says what it lacks and what would open it, and claims nothing about the feature." (reworded, not deleted; supersedes D10) | V1, D14 |
| 7 | Completion "each claim is marked…" | "each claim and each required part is marked…" | V3 |
| Return | "the route and the target"; "the conclusion each claim supports" | "the route or what it lacks, and the target"; "the conclusion each claim and part supports" | V1, V3 |

**Branches.** The prove-it-works load is one conditional branch at step 2 (it was a conditional at step 4). Driver work keeps its own `IF` branch in step 4. No other branch is added or removed.

## Every call site that changed

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Step 2, selection | `MUST load` | `references/project-verification-selection.md` | the selected skill with the detail this claim needs, or its absent, no-route or conflicting result | return extended (V1) |
| Step 2, proof principle | `IF the claim is about an outcome a user or caller would see through a real entry point, MUST load` (principle load) | `../principle-prove-it-works/SKILL.md` | the real path and whether a route your grant allows reaches it | moved here from step 4 and made conditional on this condition (V4) |
| Step 4, proof principle | was `IF a run is needed and the declared target shows its readiness signal, MUST load` | same | — | removed; its driving obligation stays as plain step-4 text (V4, V2) |
| Step 2, experiment principle | `IF … , MUST load` | `../principle-experiment-before-proposing/SKILL.md` | unchanged | condition reworded (R7) |

**Principle-load form (V4).** Only some runs of step 2 reach a real-path judgment, so the load is `IF <observable moment>, MUST load`, the house form for that case. Its return names what applying it produced: the path and its reachability. That return is the one reachability judgment, and the before-you-start sentence reads it "from that return where it loaded". **Read cost:** revision 1's `MUST` added a full principle read to every run, structural ones included (my report 1 flagged it). The condition removes that read from pure domain, skill-only and schema-only work. A prior full read in the session still satisfies the load, as the principle's own first line says.

## References: contracts

- **`project-verification-selection.md`.** Caller: step 2 (`MUST load`). Its Return and stop now name "absent or no-route" as one selection result kind beside conflict, with the bounded generic check still possible. Step 3 says once that `--help` is invoked only where the grant allows running that script, and otherwise the parser and help text are read and help is reported as not run. Step 4 reports "a match with no journey or route for this claim" the same way as no match. Taught from: CLI report 1 (help half; owner found, no route), auth report 1 (help that would run loader code).
- **`browser-observation.md`.** Caller: step 4 (`IF the claim requires browser behavior`). There is one rule for a committed suite ("runs through the project's own command, inside your grant, and the grant covers what that command starts as well as the command"), and one branch for driving or inspecting the page yourself, which alone carries "when neither tool can reach the page, return that as the gap". "runs with whatever it uses" is deleted. Taught from: auth reports 1 and 2.

## Root topics that apply

| Topic | Governs here |
| --- | --- |
| `change-classes.md` | behavior-changing, one run |
| `proof-claims.md` | "drafted from user intent; behavior not yet evaluated" |
| `generalization.md` | rules and transfer cases in [specification.md](specification.md) |
| `main-path.md` | the check-before-starting sits at the end of step 2, beside the route choice it closes; the drive handoff sits at the point step 4 drives |
| `steering.md` | examples, not a list (V1); each change names the finding it answers |
| `calls-and-placement.md` | call table; conditional principle-load form |
| `security.md` | three surfaces, below |

**Size, against the shipped files.** Shipped counts are the round-1 reviewer's `wc -w`; revised counts are my estimates by reading.

| File | Shipped | Revision 2 | Revision 3 |
| --- | --- | --- | --- |
| `SKILL.md` | 2,556 | about 2,780 (+9%) | about 2,845 (+11%) |
| `project-verification-selection.md` | 957 | about 990 (+3.5%) | unchanged |
| `browser-observation.md` | 865 | about 875 (+1%) | unchanged |
| Together | 4,378 | about 4,645 (+6%) | about 4,710 (+7.5%) |

Revision 3 adds about 65 words to `SKILL.md`:

- V9's two sentences: about +55;
- the restored clause: +11;
- the merge: about −4.

The Lead accepts about 6 to 7 percent (S3-4). By my estimate the result is just over that. My revision 1 estimate was 1.4 points below the reviewer's measured count, so the real figure may be higher still. No ruling content was cut, as S3-4 directs.

The Lead's target is about 4 percent together. The gap is about 90 words, all in `SKILL.md`. Where the growth sits:

- the running-service pair (about 38);
- the conditional proof load with its substitute clause (about 50);
- the check before starting with its examples (about 45 net);
- the credit and whole sentences (about 55);
- the parts words in steps 1, 2 and Return (about 25).

Report 2 lists the cuts that would reach 4 percent, each of which drops part of a ruling.

## Sensitive surfaces

**Chronology.** Revision 1 was drafted under the commission's rulings R4 to R6, which were in writing before drafting; its formal decision row was written after the drafts. The decision for revision 2 is the Lead's steer 2, ruling V7, dated 6 December 2026 and given before these edits. It is recorded below as the Lead made it.

```text
sensitive surfaces:
  1. invoking a project script's help (selection reference, step 3)
  2. reading an already-running service (SKILL.md step 4)
  3. running a suite the project commits, including the setup steps, subprocesses and network use its command starts (browser reference)
entry points: the help invocation; reads of the named service; the project's own suite command
untrusted inputs: project scripts and their imports; the running service's state; the suite's setup and toolchain
privileged actions: none added
third-party source: none
license / permission state: not applicable
copy-vs-adapt decision: not applicable
decision (each surface): allowed only inside the assignment's grant; the skill text adds no permission; when a known effect of the command is outside the grant, the command is not run; an effect outside the grant that was not expected and is observed is reported with the boundary it crossed. No census of a command's dependencies is asked for.
required proof: design review of the three sentences; later fresh runs with a help that would build, a named and an unnamed running service, and a committed suite the grant covers
public-safe constraints: no repository, product, path or credential enters the skill text
review route: skill-review design stage
```

## Decisions

R1 to R8 are the Lead's rulings from the commission. D9 to D12 are the writer's defaults in revision 1. V1 to V8 are the Lead's steer-2 rulings, and V9 is its addendum. D13 to D16 are the writer's defaults in revision 2. S3-2 to S3-5 are the Lead's steer-3 rulings. Each later row names the rows it replaces. Rows are never rewritten. The Lead may strike any row.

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
| V1 (2026-12-06) | The three ways go. A project skill with no route is a selection result handled like absent. Before you start, build or drive anything, check each part's route is one the grant allows on the named target; where it isn't, say for each route considered what it lacks (examples in one clause, not a set) and what would open it. A refusal met while running stays step 4's stop and step 6's setup result; "a wider sandbox" is not in the before-you-start sentence. Step 2's completion asks for the route, or what it lacks and what would open it. Replaces R1, D10 and D11 (D11's selection-side "no route, not absent" survives as V1's selection result). | Review S01 (blocker) and teaching V1, V4, V10: the third way called a reachable route closed (CLI round 2), and real cases fell into two ways, between them, or after the start. |
| V2 (2026-12-06) | "Before anything runs" becomes "before you start, build or drive anything"; reading is not running; invoking help is running the script, done only where the grant allows. Step 4 drives a part only when it still needs a run, its route is allowed and its named target is ready; otherwise its result goes to step 6 unchanged; driver work keeps its branch. The running-service sentence fires on the request: a named service is read within the grant; an unnamed one goes back as the question. Refines R4 and R5. | Review S02 (blocker) and teaching V4, V5. |
| V3 (2026-12-06) | Step 1's completion carries the wrong behavior and allowed alternative per part that needs its own; step 2 routes per part; step 7: supported when every required part is, unsupported when any is, otherwise unknown, and unsupported can have an unknown cause; evidence credits only the part it decides. Replaces R2's whole-state wording and R1's "credits nothing". | Review S03 and teaching V2, V3. |
| V4 (2026-12-06) | The proof principle loads conditionally, `IF` the claim is about an outcome seen through a real entry point, at route choice, returning the real path and reachability; that return is the one reachability judgment; a closer route counts only for the part it reaches. Replaces R3 and D12 (D12's short return stands within V4). | Review S04 and teaching V6, V7, V10. |
| V5 (2026-12-06) | One rule for a committed suite, covering what its command starts; a separate branch for driving or inspecting yourself, which alone carries "when neither tool can reach the page"; "runs with whatever it uses" deleted. Refines R6. | Review S05 and teaching V8. |
| V6 (2026-12-06) | The page is the Lead's to rebuild; every sentence in the four parts stating an unsupported cause, count or availability is corrected (list in report 2). | Review S06 and teaching V9. |
| V7 (2026-12-06) | The sensitive-surface decision for revision 2 is this steer, made before revision 2 was drafted: three surfaces, each allowed only inside the grant, no added permission, a command with a known out-of-grant effect not run, an unexpected observed effect reported with its boundary, no dependency census. Revision 1's chronology recorded honestly. | Review S07. |
| V8 (2026-12-06) | The later behavior check names seven separate cases, each with what a wrong answer looks like; the browser wording is reviewed as text only and its behavior is unproven. Replaces revision 1's "names one of the three ways" check. | Review S08. |
| D13 | Step 2's "; an observation request never writes a project skill or starts `practices-verification-maintenance`" is dropped. | The intro's third paragraph already says the same ("During an observation, report a missing or stale skill as a setup gap…"; hand off "only when your own task is creating or maintaining"). A deletion toward the size target, in the sentence V1 edits. |
| D14 | Step 7's shipped feasibility sentence is reworded ("A route your grant doesn't allow says what it lacks and what would open it, and claims nothing about the feature") rather than deleted. Replaces D10. | V1 says a missing route is "never a failure of the product"; this existing sentence already said "claims nothing about the feature", so changing it adds nothing new. |
| D15 | V4's "report it beside the missing route as the narrower thing it shows" is carried as "counts only for the part it reaches, as that narrower thing"; the before-you-start sentence already lists each missing route. | Toward the size target without losing either half. |
| D16 | V3's credit sentence sits in step 7, beside the per-part verdict, not in step 2. | Credit is decided when reporting what the evidence supports. |
| V9 (2026-12-06, steer 2 addendum, carried as revision 3) | The stance paragraph's first sentence says the expected outcome, the choice of probe and the judgment are the verifier's, whoever makes the run. One sentence follows the delegation load: when the route needs access the verifier doesn't hold and its caller or another seat holds it, hand back the exact command and what must be kept, and judge what comes back as a helper's evidence, credited to that route, target and caller only, naming what the packet doesn't show. There is no packet format, field list or new step; step 3's reuse rule and its principle carry the judgment. | Two reports, each one run (`auth-ui-report-3.md`, `cli-report-3.md`). Both verifiers read "Make the observations yourself" as possibly requiring a personal rerun, and both reached the same split independently. |
| S3-2 (2026-12-06) | D13 is struck. The shipped clause "an observation request never writes a project skill or starts `practices-verification-maintenance`" stays in step 2. Supersedes D13. | It is guard text at the point of use; size is not a reason to remove it. |
| S3-3 (2026-12-06) | Step 7's credit sentence and whole-claim sentence are merged into one; the shipped "and describe no future observation as if it ran" is kept. | This is the one cut that loses no ruling content and no guard. |
| S3-4 (2026-12-06) | The three drafts together may end about 6 to 7 percent over shipped; no ruling's content is cut to reach a number. Supersedes steer 2's 4 percent target. | Every added sentence answers a line a verifier quoted, and the reviewers judged growth by what each sentence changes. |
| S3-5 (2026-12-06) | Three points stand as revision 2 has them. "claims nothing about the feature" in step 7 carries "never a failure of the product". "start, build or drive" needs no extra sentence about reading. "as that narrower thing" carries the substitute's report. | The Lead's reading of report 2's partly-met list. |

## Friction points about `practices-verification`, with dispositions at revision 2

| # | Quoted line, and where it was raised | Disposition |
| --- | --- | --- |
| 1 | Step 2: "Before a build exists, judge whether the route can reach the outcome at all…" (Router) | Answered, V1, V2 |
| 2 | Step 4: "IF a run is needed and the declared target shows its readiness signal, MUST load `../principle-prove-it-works/SKILL.md`" (Router) | Answered, V4 |
| 3 | Step 4: "Load the depth for the surface the route crosses" (Router) | Answered, D9 |
| 4 | Step 7 result words against the commissions' (all three sessions) | No change, R8 |
| 5 | Step 2: owner found, usable route absent (CLI 1) | Answered, V1: a selection result like absent |
| 6 | A two-part claim when only the offline part can run (CLI 1) | Answered, V3 |
| 7 | Step 4: "isolate the state or instance the run uses" with an existing service (CLI 1, CLI 2) | Answered, R4, V2 |
| 8 | Step 2: "or scores a prompt, classifier or skill" (CLI 1, auth 1) | Answered, R7 |
| 9 | Step 6, unknown cause: keep a privacy-safe refusal code (CLI 2) | No change; flagged in report 1, no ruling since |
| 10 | Selection step 3: "the `--help` of each script they name" (auth 1) | Answered, R5, V2 |
| 11 | Browser: "Never drive the page with Playwright" (auth 1) | Answered, R6, V5 |
| 12 | Step 7, "an inconclusive run is not a pass", and a runner's "1 failed" on a setup failure (auth 2) | No change: step 6's setup kind carries it |
| 13 | Browser: a project command's own background network reach (auth 2) | Answered, V5 (the grant covers what the command starts) and V7 (an observed out-of-grant effect reported with its boundary) |

What worked stays unchanged. That covers the four lines above, the readiness line, and "Wait on a bounded completion signal that the operation owns".

## Owed elsewhere

These are owed to the repositories' own verification skills and the manual, not to this change:

- **`verify-codex-router`:**
  - build and install steps are written as unconditional;
  - no cold, startup-only route;
  - the home-guard indicator reads broader than its two-file check;
  - apparatus gates lack an applicability note;
  - stale pointers to board test files and modules;
  - historical and runnable directions are mixed;
  - no attach-only, installed board-read route.
- **The `agent-collaboration` manual:** its help navigation omits the board read leaves, and a linked guide points at a legacy entry.
- **`verify-auth`:**
  - reuse of prebuilt artifacts is not documented;
  - the Node-only cases build proof assets;
  - "Agents need no browser" reads two ways;
  - readiness is not mapped per row;
  - there is no browser cancellation case;
  - failure-path evidence and cleanup are not covered;
  - runtime files must sit outside any Git checkout;
  - the migration helper's update check wrote a version cache naming a registry version (the report infers an external lookup; no packet trace).

## Coordination

- Base: branch `skills/audit-first-use-tuning`; the review pinned `760c8e0c` and saw no change to these skill paths since `23ad4205`. Not re-checked here.
- The page (`index.source.html`, `index.html`) is the Lead's to rebuild against revision 2 (V6).
- Before writing, `skill-creation` searches the repository for "feasibility answer", "scores a prompt, classifier or skill", "Before a build exists", "isolate the state or instance the run uses" and "Make the observations yourself". The round-1 reviewer found the first four only in the shipped `SKILL.md`. `skill-creation` also diffs each draft against its shipped file; all three were written by hand from reads.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time, after the audit-tuning change if it lands first.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | proposed | drafts under `tmp/…/drafts/` |

## Review record

| Round | Revision | Verdict | Decision | Record |
| --- | --- | --- | --- | --- |
| 1 | 1 | `targeted-revision` | `revise-first` | `tmp/skill-reviews/2026-12-06-verification-tuning-design-review-1/lead/verification-1.md` |
| 2 | 3 | pending | pending | — |
