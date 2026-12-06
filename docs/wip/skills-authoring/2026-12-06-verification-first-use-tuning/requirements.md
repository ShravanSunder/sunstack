# Requirements: tuning practices-verification after its first real uses

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

**Revision 2**, 6 December 2026, from the Lead's steer 2 (`tmp/skill-writing/2026-12-06-verification-first-use-tuning/steer-2.md`) after design review round 1 (`tmp/skill-reviews/2026-12-06-verification-tuning-design-review-1/lead/verification-1.md`, `targeted-revision`, `revise-first`; teaching handback `opus-teaching/candidates-1.md`). Its rulings are decision rows V1 to V8 in [skill-design.md](skill-design.md). The three named ways a route is closed are withdrawn (V1).

**Revision 3**, 6 December 2026, from the Lead's steer 3 and its addendum (`steer-3.md`, `steer-2-addendum.md`). It adds ruling V9 (who judges and who may run) from two new reports, strikes D13, merges two step-7 sentences, and records the accepted size as row S3-4.

**Revision 4**, 6 December 2026, from the Lead's steer 4 (`steer-4.md`) after design review round 2 (`lead/verification-2.md`, `targeted-revision`, `revise-first`, eight findings to nine). Rulings W1 to W9. W4 replaces V9's two sentences. W7 sets the size bound at 4,684 words for the three drafts, and in any case under revision 3's measured 4,746.

**Revision 5**, 6 December 2026, from the Lead's steer 5 (`steer-5.md`) after design review round 3 (`lead/verification-3.md`, `targeted-revision`, `revise-first`, nine findings down to three, none new). Rulings Y1 to Y3, one sentence each. The drafts end no larger than revision 4's measured 4,689 words.

**Revision 6**, 6 December 2026, from the Lead's steer 6 (`steer-6.md`) after design review round 4 (`lead/verification-4.md`, `targeted-revision`, three findings down to two). It makes two rulings:
- **AA1:** the grant that counts for an observed effect is the run's.
- **AA2:** the measured sizes are the actual sizes.

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:practices-verification`: parts in steps 1, 2 and 7; one check before anything starts, builds or drives; a conditional proof-principle load at route choice; one handoff into driving; a named running service; and credit only for the part evidence decides. It also alters the rules of two references, `project-verification-selection.md` and `browser-observation.md`. The trigger, the description and every other reference stay as they are.
- **Run kind:** `update`, one run, one skill.
- **Reusable behavior:** This skill helps agents reliably verify a declared behavior on its real target under a limited grant, by checking before they start that their route is one the grant allows on the named target. When it isn't, they say what it lacks; they observe each part they can, and credit evidence only to the part it decides.

## The need and the success definition

The owner asked, 6 December 2026: "codex router, agent-collaboration and UI for auth need verification validation, you should spawn Codex with the skill and get a report to see how well it works." Three Sol sessions on two repositories each loaded the installed 3.16.0 skill by name and tried to verify one declared behavior. Two of them had a second round with a wider grant: five reports in all. What happened:

- **The debug Router's start and stop was not observed.** The signed artifact existed. The normal route needs the saved profile, configuration and credential store, which the grant forbade. The fixture-only route needs a signed helper Host that was absent at the checked path. Even if built, that test program wouldn't exercise the Router's normal owning Host, though it can drive narrower Router effects (Y3).
- **The command-line tool's manual: the help half was observed and holds.** In round 1 the live half was not observed, because no target was named. In round 2 the live half was reached with the target named, and it failed: every read returned a typed refusal within milliseconds. The refusal's cause is unknown, because the verifier didn't keep the refusal code.
- **Passkey sign-in was not observed in either round.** In round 1 the no-build grant couldn't run the fixture builds the cases need. In round 2 the provisioned browser crashed at launch on a sandbox denial, before any assertion. A prompt-cancellation case doesn't exist in the suite.

Afterwards the Lead ran each blocked verifier's exact command as an Operator, from a session that could launch the browser or read the board as an admitted caller, and handed the raw outputs back. Each verifier judged that run in a third report.
- **Passkey sign-in.** The judgment was "observed and holds for the three exercised paths" on the Operator's route. That run was at a later commit than the first try, on a local test server with a simulated passkey, and it was not fully offline: the toolchain broke the loopback-only limit. That internet lookup is shown by the files the run left; no record of the traffic was kept (Y3). Cancellation was still not observed.
- **The command-line tool.** The live half was "observed and fails" on the Operator's route. Of nine board calls, five were stopped at the 30-second limit and two returned refusals. Two more the tool reported as successful, but their contents were not kept. The run was from a different caller at a different time from round 2. The two runs show different results without showing a cause, because caller and time both changed (Y3). The refusal code `centralUnavailable` was kept this time, and the cause of the timeouts is unknown.

Both verifiers said, without seeing each other's report, that the stance line "Make the observations yourself" could be read as requiring a personal rerun. Both reasoned that the verifier owns the probe and the verdict, and that an Operator's run is credited to that route, target and caller only. They also said they owned the expected outcome. W4 keeps that with its source: the verifier states the outcome from its source and does not own it.

The Lead's reading: the skill kept the verifiers honest. None reported a pass it hadn't observed, each pinned what it was looking at, and each told a setup or permission gap apart from a product failure. The friction was in deciding early whether a route could be reached, and in a few lines that read two ways.

Success, in the owner's terms: the skill works on real verification requests. Observably, a verifier:

- checks before it starts, builds or drives anything that its route is one the grant allows on the named target, and when it isn't, says what it lacks and what would open it;
- still makes the bounded check the grant allows when the project skill has no route;
- gives each part of a claim its own state, and credits evidence only to the part it decides;
- reads a named running service and asks about an unnamed one;
- reads a script's help from source when running it isn't allowed;
- runs a committed suite inside the grant;
- reads the Playwright and scoring lines one way only;
- when a route needs access it doesn't hold, returns that as a setup gap with the exact command and what must be kept, never asking another seat to do what its own grant denies; and judges what a runner its caller authorizes brings back, credited to that target, route and caller only;
- drives a part only when it still needs a run, its exact invocation and what it starts are inside the grant, and the named target is ready; still challenges a reused or handed-back result;
- reports an observed effect outside the run's grant beside the feature result, never calling that run inside its grant, on any surface (Y2). For a run its caller had someone else make, that is the runner's grant, not its own; where the packet doesn't show it, it stays unknown (AA1);
- reads a running service only when it is named as the target and a part still needs that read (Y1).

The lines the verifiers said worked stay. Size: 4,684 words was the computed target in steer 4 (W7). The Lead's recorded decision accepts revision 4's measured 4,689 as meeting it, and that is the current bound. Revision 5 measured 4,686 (`SKILL.md` 2,829, selection 992, browser 865), 7.0 percent over shipped (AA2). Revision 6 changes "your" to "the run's" (+1 by `wc -w`). The Lead measures it and adds the figure.

## Who reaches the skill, and when

Unchanged: an agent unprompted or by name when checking a declared behavior on its target; `practices-verification-maintenance` step 4 and `role-verifier`, which load it for a live pass.

## Evidence

The tuning points were each seen once or twice. The one exception is the mismatch between the commissions' verdict words and the skill's result words, which all three sessions met; no change is made for it (R8). No point is a recurring failure, and none was reproduced.

| Signal | Source |
| --- | --- |
| Router start and stop | `tmp/first-use-evidence/verification/router-commission.md`, `router-report.md` |
| Command-line manual, rounds 1 and 2 | `cli-commission-1.md`, `cli-report-1.md`, `cli-commission-2.md`, `cli-report-2.md` |
| Passkey sign-in, rounds 1 and 2 | `auth-ui-commission-1.md`, `auth-ui-report-1.md`, `auth-ui-commission-2.md`, `auth-ui-report-2.md` |
| Operator runs judged by the verifiers: passkey sign-in and command-line live reads (two reports, each one run) | `auth-ui-report-3.md`, `cli-report-3.md`, with their commissions |
| The Lead's rulings R1 to R8, V1 to V9, steer 3 and W1 to W9 | `tmp/skill-writing/2026-12-06-verification-first-use-tuning/commission.md`, `steer-2.md`, `steer-2-addendum.md`, `steer-3.md`, `steer-4.md` |
| Design review round 1: eight findings S01 to S08 and ten teaching candidates | the two review files named above |
| Design review round 2: nine findings (S02 to S06, S08, N01 to N03) and teaching candidates N1 to N9 | `…/lead/verification-2.md`, `…/opus-teaching/candidates-2.md` |
| Design review round 3: three open (S02, S05, S06), none new; rulings Y1 to Y3 | `…/lead/verification-3.md`, `steer-5.md` |
| Design review round 4: two open (N04 new, S06 minor), S02 and S05 closed; rulings AA1, AA2 | `…/lead/verification-4.md`, `steer-6.md` |

## Authoring basis

`user-directed intent`: the Lead's rulings, under the owner's request. The friction points and review findings are signals; no failure was reproduced.

## Non-goals

- The result words "supported, unsupported or unknown" stay (R8).
- Points about the repositories' own verification skills and the command-line manual are owed to those repositories ([skill-design.md](skill-design.md), "Owed elsewhere").
- No new reference, script, schema, checked rule or taxonomy, and no census of a command's dependencies.
- No behavior run in this change ([skill-verification.md](skill-verification.md)).
