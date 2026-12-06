# Skill design: tuning practices-verification

Part 3 of 4. Answers to [specification.md](specification.md).

**Revision 2**, 6 December 2026, from the Lead's steer 2 after design review round 1. The three drafts under `tmp/skill-writing/2026-12-06-verification-first-use-tuning/drafts/plugins/sunstack-dev/skills/practices-verification/` are rebuilt from the shipped files on this branch: `SKILL.md`, `references/project-verification-selection.md` and `references/browser-observation.md`. The frozen revision 1 copies under the review folder stay as they are. Drafts are never committed.

**Revision 3**, 6 December 2026, from the Lead's steer 3 and its addendum. Only `SKILL.md` changed, in three places: the intro's fourth paragraph (V9), step 2 (S3-2 restores the clause D13 dropped) and step 7 (S3-3 merges two sentences).

**Revision 4**, 6 December 2026, from the Lead's steer 4 after design review round 2. Rulings W1 to W9. All three drafts change, and together they end shorter than revision 3 (W7). The round-2 copies under the review folder (`drafts-round-2/`) stay frozen.

**Revision 5**, 6 December 2026, from the Lead's steer 5 after design review round 3 (`lead/verification-3.md`; nine findings down to three). There are three rulings, Y1 to Y3. Changes:
- `SKILL.md` step 4: the service sentence moves under the drive gate.
- `SKILL.md` step 6: gains the out-of-grant effect line.
- The browser reference: drops its copy of that line.

The selection reference is unchanged. The drafts end no larger than revision 4's measured 4,689 words.

**Revision 6**, 6 December 2026, from the Lead's steer 6 after design review round 4 (`lead/verification-4.md`; three findings down to two). It makes two rulings:
- **AA1** changes step 6's "outside your grant" to "outside the run's grant" in `SKILL.md`; nothing else in the drafts changes.
- **AA2** states revision 5's measured sizes as the actual sizes.

## Target and run

Owner plugin `sunstack-dev`; one run, one skill, `practices-verification`.

| Surface | Change |
| --- | --- |
| Trigger | none |
| Main path | intro's fourth paragraph; steps 1, 2, 4, 6 (revision 5) and 7; Return |
| Depth | selection reference (Return, step 3's help, step 4's no-route, When to stop); browser reference ("Choose how to drive it") |
| Proof | the static check and the design review now; fresh behavior runs later ([skill-verification.md](skill-verification.md)) |

## Main path

**Lens, unchanged:** turn an adopted outcome into an observation on the real target that tells it apart from a named wrong behavior, and report exactly what the evidence establishes.

This table shows the proposal as it stands at revision 6. Rows that revision 5 or 6 changed are marked. Earlier wording is in the decision rows and the frozen review copies.

| Step | Shipped | Revision 6 | Ruling |
| --- | --- | --- | --- |
| Intro, fourth paragraph | "Make the observations yourself." | "The choice of probe and the judgment are yours, whoever makes the run." The delegation load is unchanged. Then: "Access the route needs and you don't hold is a setup gap: return the exact command and what must be kept. Judge what a helper, or a runner your caller authorizes, brings back, credited to that target, route and caller only, naming what it doesn't show." | W4 (replaces V9) |
| 1 | "write the claim the way the user or caller would see it"; completion names "the wrong behavior and the allowed alternative" | "…part by part where it has several"; completion: "the wrong behavior and the allowed alternative for each part that needs its own" | R2, V3 |
| 2 | Selection returns skill, absent or conflict; "With an absent result, keep the setup gap…; an observation request never writes a project skill or starts `practices-verification-maintenance`." | "absent, no-route or conflicting"; "Apply a selected skill's instructions; they add mechanics and never add permissions. With an absent or no-route result, keep the setup gap and make only the bounded check your grant permits; an observation request never writes a project skill or starts `practices-verification-maintenance`." | V1, S3-2, W7, D17 |
| 2 | "trace the entry point to the effect the claim names" | "…the effect each part names" | V3 |
| 2 | (no proof-principle load here) | `IF the claim is about an outcome a user or caller would see through a real entry point (a library's public call counts; a focused internal or structural check doesn't), MUST load ../principle-prove-it-works/SKILL.md and return the real path and whether a route your grant allows reaches it; a closer route through that entry point, such as a fixture, counts only for the part and dependencies it reaches, as that narrower thing.` | V4, W5 |
| 2 | "or scores a prompt, classifier or skill" | "or measures a prompt, classifier or skill against a comparator" | R7, D20 |
| 2 | "Before a build exists, judge whether the route can reach the outcome at all and what it still needs, and describe no future observation as if it ran." | "Before you start, build or drive anything, check each part's route against your grant on the named target, per the proof principle's return, if loaded; name what any route lacks, such as an unmade build, a build step, install, credential or tool's home outside your grant, or an unnamed target, with what would open it, and describe no future observation as if it ran." | V1, V2, W5, W7 |
| 2 | Completion: "…or the feasibility answer names what the route still needs" | "for each part, the route names what stays real…, or what it lacks and what would open it" | V1, V3 |
| 4 | "When a run is needed, find the signal…, and isolate the state or instance the run uses." | "…isolate the state or instance the run starts." (Revision 5: the service sentence moves to the next row.) | R4, V2 |
| 4 | `IF a run is needed and the declared target shows its readiness signal, MUST load ../principle-prove-it-works/SKILL.md and return the action…, or the exact gap that stopped it.` | "Drive a part only when it still needs a run, its route, exact invocation and what it starts are inside your grant, and its named target shows that signal; see its consequence…, or name the gap that stopped it." Revision 5: "A running service named as the target is read under that gate, starting no second instance and repointing no tool to another home; an unnamed one is a question for your caller. Otherwise reused or handed-back results still face step 5; only missing-route and setup results skip it." | W1, W6, Y1, D25, D26 |
| 6 | (none) | After the first sentence (revision 5, with revision 6's "the run's grant"): "Return an observed effect outside the run's grant with the limit it crossed, apart from the feature result, never calling that run in-grant." | Y2, D27, AA1 |
| 4 | "Load the depth for the surface the route crosses" | "for each surface" | D9 |
| 7 | "return, for each claim, whether the evidence supports it…" | "for each claim and part"; then: "Evidence credits only the part it decides (help text decides what the help says, not what the tool does); the whole is supported when every required part is, unsupported when any required part is, whether or not its cause is known; otherwise unknown." | V3, W2, D19 |
| 7 | "A feasibility answer says whether the route is viable and what it still needs, and claims nothing about the feature." | "A route your grant doesn't allow claims nothing about the feature." | V1, D14, W7 |
| 7 | Completion "each claim is marked…" | "each claim and each required part is marked…" | V3 |
| Return | "the route and the target"; "the conclusion each claim supports" | "the route or what it lacks, and the target"; "each claim's and part's conclusion"; "any unknown cause with the evidence that would decide it" | V1, V3, D21 |

**Branches.** The prove-it-works load is one conditional branch at step 2 (it was a conditional at step 4). Step 4's drive gate is one predicate at the act, with one hand-forward for everything not driven; driver work keeps its own `IF` branch. No other branch is added or removed.

## Every call site that changed

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Step 2, selection | `MUST load` | `references/project-verification-selection.md` | the selected skill with the detail this claim needs, or its absent, no-route or conflicting result | return extended (V1); unchanged at revision 4 |
| Step 2, proof principle | `IF the claim is about an outcome a user or caller would see through a real entry point (a library's public call counts; a focused internal or structural check doesn't), MUST load` (principle load) | `../principle-prove-it-works/SKILL.md` | the real path and whether a route your grant allows reaches it | moved here from step 4 (V4); revision 4 adds the parenthetical to the condition (W5); return unchanged |
| Step 4, proof principle | was `IF a run is needed and the declared target shows its readiness signal, MUST load` | same | — | removed; its driving obligation is step 4's drive gate (V4, W1) |
| Step 2, experiment principle | `IF … , MUST load` | `../principle-experiment-before-proposing/SKILL.md` | unchanged | condition reworded (R7; "against a comparator", D20) |

No call is added at revision 4, and revisions 5 and 6 change no call. The stance's handback (W4) is plain text, not a load: it names no skill and dispatches nothing.

**Principle-load form (V4, W5).** Only some runs of step 2 reach a real-path judgment, so the load is `IF <observable moment>, MUST load`. The parenthetical makes the moment observable both ways: a library's public call is a real entry point; a focused internal rule or a structural check has none. The before-you-start sentence now names "the proof principle's return, if loaded", not "that return where it loaded", which could have pointed at the exploration return loaded later in the same step. **Read cost:** the condition keeps the principle's full read out of pure domain, skill-only and schema-only work. A prior full read in the session still satisfies the load.

## References: contracts

- **`project-verification-selection.md`.** Caller: step 2 (`MUST load`). Its Return and stop name "absent or no-route" as one selection result kind beside conflict, with the bounded generic check still possible. Step 3: a script's `--help` is invoked only where the grant covers that invocation and what it starts, not just the script; otherwise the parser and help text are read and help is reported as not run (W1). Step 4 reports a match with no route for this claim the same way as no match. Taught from: CLI report 1 (help half; owner found, no route), auth report 1 (help that would run loader code).
- **`browser-observation.md`.** Caller: step 4 (`IF the claim requires browser behavior`). One rule for a committed suite: it runs through the project's own command inside a grant covering what that command starts. Revision 5 drops its copy of the out-of-grant effect line, which `SKILL.md` step 6 now carries for every surface (Y2, D28). One branch for driving or inspecting the page yourself, which alone carries "when neither can reach the page, return that as the gap". Taught from: auth reports 1, 2 and 3.

## Root topics that apply

| Topic | Governs here |
| --- | --- |
| `change-classes.md` | behavior-changing, one run |
| `proof-claims.md` | "drafted from user intent; behavior not yet evaluated" |
| `generalization.md` | rules and transfer cases in [specification.md](specification.md) |
| `main-path.md` | the check-before-starting sits at the end of step 2, beside the route choice it closes; the drive gate sits at the point step 4 drives |
| `steering.md` | examples, not a list (V1); each change names the finding it answers |
| `calls-and-placement.md` | call table; conditional principle-load form |
| `security.md` | four surfaces, below |

**Size, against the shipped files.** Every count in this table is the Lead's or a reviewer's `wc -w` (AA2).

| File | Shipped | Revision 3 | Revision 4 | Revision 5 |
| --- | --- | --- | --- | --- |
| `SKILL.md` | 2,556 | 2,879 (+12.6%) | 2,809 (+9.9%) | 2,829 (+10.7%) |
| `project-verification-selection.md` | 957 | 993 (+3.8%) | 992 (+3.7%) | 992 (+3.7%) |
| `browser-observation.md` | 865 | 874 (+1.0%) | 888 (+2.7%) | 865 (level with shipped) |
| Together | 4,378 | 4,746 (+8.4%) | 4,689 (+7.1%) | 4,686 (+7.0%) |

The bound is set out below:
- 4,684 words was the computed target in steer 4 (W7).
- The Lead's recorded decision, below, accepts revision 4's measured 4,689 as meeting W7. That is the current bound.
- Revision 5 measured 4,686, inside it.
- Revision 6 changes "your" to "the run's" in `SKILL.md`, which is +1 by `wc -w` and gives an expected 4,687 (AA1). The Lead measures revision 6 and adds its line below.
- W7 replaced S3-4's "about 6 to 7 percent" and, through it, steer 2's 4 percent target.

History: my revision 5 estimate was about 4,687 (`SKILL.md` about 2,830). The measured figures above replace it. Revision 5's word changes, by place, as I estimated them:
- `SKILL.md` step 4's service sentence: 32 words, level with revision 4 (D25).
- `SKILL.md` step 4's hand-forward: −1 (D26).
- `SKILL.md` step 6: +22 (Y2, D27).
- The browser line: −23 (D28).

Measured by the Lead with `wc -w` on 6 December 2026 after revision 4: 4,689 words together (`SKILL.md` 2,809, selection 992, browser 888), 7.1 percent over shipped and 57 under revision 3. The Lead accepts this as meeting W7. Five words over the computed bound is inside what "about 7 percent" meant, and no guard or ruling is cut to close it.

Measured by the Lead with `wc -w` after revision 5: 4,686 words together (`SKILL.md` 2,829, selection 992, browser 865), 7.0 percent over shipped and 3 under revision 4.

Measured by the Lead with `wc -w` after revision 6: 4,687 words together (`SKILL.md` 2,830, selection 992, browser 865), inside the accepted 4,689.

Where revision 4 saved and spent, in `SKILL.md` (history):

- saved: the before-you-start sentence (about −20), the running-service pair (about −15), the step-7 feasibility repeat (about −11), the stance's handback (about −15), the merged verdict sentence (about −10), the experiment condition (−3), Return (about −8);
- spent: the principle parenthetical and "and dependencies" (about +14), the drive gate with the reuse hand-forward (about +3 net).

The browser reference spends about 14 words on W3. The selection reference is level: W1's "that invocation and what it starts" is paid for by shortening step 4's no-route sentence.

## Sensitive surfaces

**Chronology.** Revision 1 was drafted under the commission's rulings R4 to R6, which were in writing before drafting; its formal decision row was written after the drafts. The decision for surfaces 1 to 3 is the Lead's steer 2, ruling V7, dated 6 December 2026 and given before revision 2's edits. V9's handback sentence was first drafted in revision 3, before any decision about surface 4 existed. The decision for surface 4 is the Lead's steer 4, ruling W4, made before revision 4 was drafted; revision 4's wording is drafted under it. Each is recorded as the Lead made it.

```text
sensitive surfaces:
  1. invoking a project script's help (selection reference, step 3)
  2. reading an already-running service named as the target, under step 4's drive gate (SKILL.md step 4; Y1)
  3. running a suite the project commits, including the setup steps, subprocesses and network use its command starts (browser reference)
  4. judging evidence from a run someone other than the verifier made, under the caller's authority (SKILL.md intro, fourth paragraph)
entry points: the help invocation; reads of the named service; the project's own suite command; the packet a caller-authorized runner hands back
untrusted inputs: project scripts and their imports; the running service's state; the suite's setup and toolchain; another runner's output and its account of the target, route and caller
privileged actions: none added
third-party source: none
license / permission state: not applicable
copy-vs-adapt decision: not applicable
decision (surfaces 1 to 3, V7): allowed only inside the assignment's grant; the skill text adds no permission; when a known effect of the command is outside the grant, the command is not run; an effect outside the grant that was not expected and is observed is returned with the limit it crossed, apart from the feature result (W3), in step 6 for any surface (Y2). The grant that counts is the run's: for a run the caller had someone else make, that is the runner's grant, not the verifier's. A run's grant the packet doesn't show stays unknown (AA1). No census of a command's dependencies and no monitoring duty is asked for.
decision (surface 4, W4): judging evidence from a run the caller authorized is allowed; prompting, arranging or requesting such a run is not the verifier's; no value from the runner's environment is asked for beyond what the claim needs. Credit goes to that target, route and caller only, and what the packet doesn't show is named.
required proof: design review of the four sentences; later fresh runs with a help that would build, a named and an unnamed running service, a committed suite the grant covers and one with an out-of-grant effect, and a caller-authorized packet that is valid, mismatched or stripped
public-safe constraints: no repository, product, path or credential enters the skill text
review route: skill-review design stage
```

## Decisions

R1 to R8 are the Lead's rulings from the commission. D9 to D12 are the writer's defaults in revision 1. V1 to V8 are the Lead's steer-2 rulings, and V9 is its addendum. D13 to D16 are the writer's defaults in revision 2. S3-2 to S3-5 are the Lead's steer-3 rulings. W1 to W9 are the Lead's steer-4 rulings, and D17 to D24 are the writer's defaults in revision 4. Y1 to Y3 are the Lead's steer-5 rulings, and D25 to D28 are the writer's defaults in revision 5. AA1 and AA2 are the Lead's steer-6 rulings. Each later row names the rows it replaces. Rows are never rewritten. The Lead may strike any row.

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
| W1 (2026-12-06) | One drive gate at the act in step 4: drive a part only when it still needs a run, its route, exact invocation and what it starts are inside the grant, and its named target shows readiness. It replaces V2's "Once the target shows its readiness signal, drive" and its trailing hand-forward. Driver work keeps its own branch. Selection step 3: help is invoked only where the grant covers that invocation and what it starts; a general allowance to run the script is not that. Refines V2 and R5. | Round-2 S02 (blocker) and teaching N8a: readiness alone still triggered the drive, and a script-level allowance could license a help that builds or starts something. |
| W2 (2026-12-06) | Step 7's merged sentence ends "unsupported when any required part is, whether or not its cause is known; otherwise unknown". The identity and version examples are not a ban on crediting identity when the claim is about identity. Replaces S3-3's ending "even when an unsupported result's cause is unknown" and V3's "an identity or a version decides neither". | Round-2 S03: the trailing qualifier could attach to "unknown", which reverses the CLI round-2 case. |
| W3 (2026-12-06) | An effect outside the grant observed during a run is returned with the limit it crossed, apart from what the feature observations establish, and the run is not called in-grant. One line, in the browser reference's committed-suite rule. Makes V7's "reported with its boundary" operational. | Round-2 S05 and teaching N5: auth report 3's local assertions held while the toolchain broke the loopback-only limit. |
| W4 (2026-12-06) | The stance's first sentence: "The choice of probe and the judgment are yours, whoever makes the run." The expected outcome stays with its source. Access the verifier doesn't hold is a setup gap, returned with the exact command and what must be kept. If the caller has it run by someone it authorizes, the verifier judges what comes back as a helper's evidence, credited to that target, route and caller only, naming what the packet doesn't show. The verifier never asks another seat to do what its own grant denies; holding access is not authority to run; the caller decides. Fourth sensitive surface, with its decision, recorded above. Replaces V9. | Round-2 N01 (blocker) and teaching N1, N2: "holds it" was capability, not authority, and "the expected outcome … yours" read as oracle ownership. |
| W5 (2026-12-06) | A closer route counts only for the part and dependencies it reaches ("and dependencies" restored). The before-you-start check names the proof principle's return when it loaded. A focused internal rule or a structural check has no real entry point and does not load the principle; a library's public call is a real entry point. Refines V4; replaces D15's "the part it reaches". | Round-2 S04 and teaching N4, N7, N8b: the Router fixture-only route reaches "health" while bypassing the owning Host. |
| W6 (2026-12-06) | A reused observation, or one handed back under W4, still passes step 5's challenge or names the sensitivity it lacks; only a missing-route or setup result bypasses step 5. One clause where step 4 hands forward. Replaces V2's "its result goes to step 6 unchanged" for reused results. | Round-2 N03 and teaching N3: reuse eligibility at step 3 does not decide whether the original assertion sees the outcome. |
| W7 (2026-12-06) | The size review's compressions are applied: the before-you-start sentence, the running-service pair, step 7's feasibility repeat, the handback and the merged verdict sentence, and the others it marks mergeable with no loss. "An observation request never writes a project skill or starts `practices-verification-maintenance`" and "describe no future observation as if it ran" stay. The bound is 4,684 words for the three drafts (7 percent over shipped), and under revision 3's 4,746 in any case; the Lead measures with `wc -w`. Replaces S3-4 and, through it, steer 2's 4 percent target. | Round-2 N02 and teaching N9: revision 3 measured 4,746 (+8.4%), above the accepted envelope. |
| W8 (2026-12-06) | The later behavior check adds cases, each with its wrong answer: a ready target with adequate reuse is not driven again; a structural task doesn't load the proof principle and a blocked real route loads it before readiness; a setup failure met late is not an unsupported product part; asking another seat to make a denied run, or crediting a mismatched or stripped packet, is wrong, and so is refusing to judge a valid one. Extends V8. | Round-2 S08 and N01's retest. |
| W9 (2026-12-06) | The parts' own claims are corrected: the coordination line no longer says "rebuild against revision 2"; the Router test Host is "absent at the checked path" and wouldn't exercise the normal Host even if built; the sign-in Operator run carries its limits (later commit, local test server with a simulated passkey, not fully offline); the CLI Operator run is five calls stopped at the limit, two refusals and two reported-successful calls whose contents were not kept, from a different caller at a different time. The Lead rebuilds the page. Extends V6. | Round-2 S06 and teaching N6. |
| D17 | Step 2's absent sentence drops "with the method in this skill". | The selection reference's "the bounded generic check this skill's method can still make" carries it. Toward W7. |
| D18 | The running-service pair becomes one sentence; "as the target" and "exact" (in "the exact question") are dropped. | The size review's merge. "The request names" carries "as the target"; the unnamed service is a single question, so "exact" added nothing. |
| D19 | Step 7's parenthetical keeps only the help contrast; the identity and version examples are removed rather than reworded as an allowance. | W2 says they are not a ban. Removing them is the shortest wording that can't be read as one; nothing else in the skill withholds credit from identity. |
| D20 | The experiment condition says "against a comparator"; "a baseline or" is dropped from the condition. | The principle's return still names "the baseline or comparator"; a baseline is one kind of comparator. Toward W7. |
| D21 | Return is compressed: "each claim's and part's conclusion"; "any unknown cause with the evidence that would decide it". The route or what it lacks, the target, the source and each observation stay. | The size review's Return row. |
| D22 | W3's line sits in the browser reference's committed-suite rule, not in step 6. | It is shorter there and sits where the suite's effects are named. A non-browser run's out-of-grant effect is not yet named anywhere; recorded as a gap in report 4. |
| D23 | W4's limit on the verifier ("never asks another seat"; "the caller decides") is carried by the stance naming only two actions, return the setup gap and judge what a caller-authorized runner brings back, with no sentence that arranges a run. No explicit "never ask" sentence is added. | Toward W7. The decision row and sensitive surface 4 state the limit; the Lead may prefer it explicit in the skill (report 4). |
| D24 | The stance's helper and runner judgments are one sentence: "Judge what a helper, or a runner your caller authorizes, brings back, …". | The size review: merge the repeated "judge" procedure while keeping target, route, caller and what is not shown. |
| Y1 (2026-12-06) | Step 4's service sentence gets its binding back. It applies when the observation still needed is on a running service the request names as the target. A service named for another reason (a comparison, an example, something forbidden) is not selected, and a part with an adequate reused result is not read again. "Start no second instance and point no tool at another home" and the one question for a service described and not named stay; "exact" stays dropped. Reverses D18's "'as the target' dropped". | Round-3 S02 and teaching P1: "a running service the request names" could select a service only mentioned, and the read stood outside the still-needed predicate. |
| Y2 (2026-12-06) | The out-of-grant effect line moves from the browser reference to step 6, which owns evidence for every surface: an effect outside the grant observed during a run is returned with the limit it crossed, apart from the feature result, and that run is not described as inside the grant. The browser rule keeps its grant clause and drops its copy. A known effect outside the grant still means the command is not run. No monitoring duty or dependency list. Moves W3's placement; replaces D22. | Round-3 S05 and teaching P3: a non-browser run never loads the browser reference, so its observed effect had no rule. |
| Y3 (2026-12-06) | The parts' own claims are corrected. The coordination line says no rebuild is pending. 4,684 is labelled as steer 4's computed target, with the Lead's recorded acceptance of 4,689 as the current decision, to be updated to the Lead's revision 5 measurement. The Router's test program is said not to exercise the Router's normal owning Host, which is narrower than "the real Router". The two command-line runs show different results without showing a cause, because caller and time both changed. The sign-in run's internet lookup is shown by the files the run left, with no record of the traffic. The Lead rebuilds the page. Extends W9. | Round-3 S06. |
| D25 | Y1's sentence sits right after the drive gate and is bound to it: "A running service named as the target is read under that gate, starting no second instance and repointing no tool to another home; an unnamed one is a question for your caller." "Under that gate" carries "still needs a run", the grant and readiness, so no predicate is restated. "The request" is dropped from "the request names as the target", because the target is the request's (step 3). "Repointing no tool to another home" stays from revision 4, where Y1 quoted "point no tool at another home". The unnamed-service question is shortened. | Y1 at no extra words (32, level with revision 4), so Y2 can fit under the bound. |
| D26 | Step 4's hand-forward reads "Otherwise reused or handed-back results still face step 5; only missing-route and setup results skip it." | W6's meaning in one fewer word; "skip it" is step 5. |
| D27 | Y2's step-6 line reads "Return an observed effect outside your grant with the limit it crossed, apart from the feature result, never calling that run in-grant." It is placed after step 6's first sentence on keeping evidence. | Y2's sentence in 22 words. |
| AA1 (2026-12-06) | Step 6's sentence covers runs the verifier made, reused or was handed. "Outside your grant" becomes "outside the run's grant", and "never calling that run in-grant" stays about that run. For a run the caller had someone else make, the grant that counts is that run's: an effect the verifier could not have caused may be inside the runner's grant, and a real breach belongs to that runner, target and route. Where the packet doesn't show the run's grant, it is left unknown under the existing rule on naming what a packet doesn't show. The later behavior check's handed-back case gains two variants. Refines Y2. | Round-4 N04 and teaching Q1: after the move to step 6, "your grant" named the receiving verifier's grant and could label a legitimately authorized run out-of-grant. |
| AA2 (2026-12-06) | The parts give revision 5's measured sizes as the actual ones: 4,686 together (`SKILL.md` 2,829, selection 992, browser 865). Earlier estimates stay only as history. 4,684 stays labelled as steer 4's computed target, and the accepted bound is 4,689. The Lead measures revision 6 and adds its line. Refines Y3. | Round-4 S06 and teaching Q2: the parts still called measured counts estimates or unverified. |
| D28 | The browser rule keeps its revision 4 grant clause, "inside a grant covering what that command starts", rather than steer 5's quoted "inside your grant, which covers what the command starts". | Same meaning, two fewer words, and the wording round 3 called correct. |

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
| 10 | Selection step 3: "the `--help` of each script they name" (auth 1) | Answered, R5, V2, W1 |
| 11 | Browser: "Never drive the page with Playwright" (auth 1) | Answered, R6, V5 |
| 12 | Step 7, "an inconclusive run is not a pass", and a runner's "1 failed" on a setup failure (auth 2) | No change: step 6's setup kind carries it |
| 13 | Browser: a project command's own background network reach (auth 2, auth 3) | Answered, V5 (the grant covers what the command starts), V7, W3 and Y2 (an observed out-of-grant effect returned with its limit, in step 6, on any surface) |
| 14 | Intro: "Make the observations yourself" read as a personal rerun (auth 3, CLI 3) | Answered, W4 |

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

- Base: branch `skills/audit-first-use-tuning`; the round-4 review pinned `e1ae6ab3` and saw no change to these skill paths since `23ad4205`. Not re-checked here.
- The page (`index.source.html`, `index.html`) is the Lead's, and it embeds the four parts as of its latest build. Round 4 found revision 5's four parts embedded exactly (Y3).
- Before writing, `skill-creation` searches the repository for the shipped wording revision 4 removes: "feasibility answer", "scores a prompt, classifier or skill", "Before a build exists", "isolate the state or instance the run uses", "Make the observations yourself", "IF a run is needed and the declared target shows its readiness signal" and "runs with whatever it uses". The round-2 reviewer found the removed phrases only in the shipped practice files. `skill-creation` also diffs each draft against its shipped file; all three were written by hand from reads.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time, after the audit-tuning change if it lands first.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | implemented | Written on 6 December 2026 from the accepted drafts, byte for byte (`cmp` against the round 5 frozen copies). No deviation. |

## Review record

| Round | Revision | Verdict | Decision | Record |
| --- | --- | --- | --- | --- |
| 1 | 1 | `targeted-revision` | `revise-first` | `tmp/skill-reviews/2026-12-06-verification-tuning-design-review-1/lead/verification-1.md` |
| 2 | 3 | `targeted-revision` | `revise-first` | `…/lead/verification-2.md`; teaching `…/opus-teaching/candidates-2.md`; eight findings to nine |
| 3 | 4 | `targeted-revision` | `revise-first` | `…/lead/verification-3.md`; nine findings to three, none new |
| 4 | 5 | `targeted-revision` | `revise-first` | `…/lead/verification-4.md`; three findings to two (N04 new, S06 minor) |
| 5 | 6 | `great` (two findings to none, none new) | `accepted-to-implement` at `72177814` | `…/lead/verification-5.md`; teaching `…/opus-teaching/candidates-5.md` |
