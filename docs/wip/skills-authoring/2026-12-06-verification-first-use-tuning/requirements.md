# Requirements: tuning practices-verification after its first real uses

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

**Revision 2**, 6 December 2026, from the Lead's steer 2 (`tmp/skill-writing/2026-12-06-verification-first-use-tuning/steer-2.md`) after design review round 1 (`tmp/skill-reviews/2026-12-06-verification-tuning-design-review-1/lead/verification-1.md`, `targeted-revision`, `revise-first`; teaching handback `opus-teaching/candidates-1.md`). Its rulings are decision rows V1 to V8 in [skill-design.md](skill-design.md). The three named ways a route is closed are withdrawn (V1).

**Revision 3**, 6 December 2026, from the Lead's steer 3 and its addendum (`steer-3.md`, `steer-2-addendum.md`). It adds ruling V9 (who judges and who may run) from two new reports, strikes D13, merges two step-7 sentences, and records the accepted size as row S3-4.

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:practices-verification`: parts in steps 1, 2 and 7; one check before anything starts, builds or drives; a conditional proof-principle load at route choice; one handoff into driving; a named running service; and credit only for the part evidence decides. It also alters the rules of two references, `project-verification-selection.md` and `browser-observation.md`. The trigger, the description and every other reference stay as they are.
- **Run kind:** `update`, one run, one skill.
- **Reusable behavior:** This skill helps agents reliably verify a declared behavior on its real target under a limited grant, by checking before they start that their route is one the grant allows on the named target. When it isn't, they say what it lacks; they observe each part they can, and credit evidence only to the part it decides.

## The need and the success definition

The owner asked, 6 December 2026: "codex router, agent-collaboration and UI for auth need verification validation, you should spawn Codex with the skill and get a report to see how well it works." Three Sol sessions on two repositories each loaded the installed 3.16.0 skill by name and tried to verify one declared behavior. Two of them had a second round with a wider grant: five reports in all. What happened:

- **The debug Router's start and stop was not observed.** The signed artifact existed. The normal route needs the saved profile, configuration and credential store, which the grant forbade. The fixture-only route needs a signed helper Host that was absent, and wouldn't exercise the normal Host anyway.
- **The command-line tool's manual: the help half was observed and holds.** In round 1 the live half was not observed, because no target was named. In round 2 the live half was reached with the target named, and it failed: every read returned a typed refusal within milliseconds. The refusal's cause is unknown, because the verifier didn't keep the refusal code.
- **Passkey sign-in was not observed in either round.** In round 1 the no-build grant couldn't run the fixture builds the cases need. In round 2 the provisioned browser crashed at launch on a sandbox denial, before any assertion. A prompt-cancellation case doesn't exist in the suite.

Afterwards the Lead ran each blocked verifier's exact command as an Operator, from a session that could launch the browser or read the board as an admitted caller, and handed the raw outputs back. Each verifier judged that run in a third report.
- **Passkey sign-in.** The judgment was "observed and holds for the three exercised paths" on the Operator's route. Cancellation was still not observed, and the loopback-only constraint was not met by the toolchain.
- **The command-line tool.** The live half was "observed and fails" on the Operator's route: five deadline kills, two typed refusals and two reported successes across nine board calls. The refusal code `centralUnavailable` was kept this time, and the cause of the timeouts is unknown.

Both verifiers said, without seeing each other's report, that the stance line "Make the observations yourself" could be read as requiring a personal rerun. Both reasoned that the verifier owns the expected outcome, the probe and the verdict, and that an Operator's run is credited to that route, target and caller only.

The Lead's reading: the skill kept the verifiers honest. None reported a pass it hadn't observed, each pinned what it was looking at, and each told a setup or permission gap apart from a product failure. The friction was in deciding early whether a route could be reached, and in a few lines that read two ways.

Success, in the owner's terms: the skill works on real verification requests. Observably, a verifier:

- checks before it starts, builds or drives anything that its route is one the grant allows on the named target, and when it isn't, says what it lacks and what would open it;
- still makes the bounded check the grant allows when the project skill has no route;
- gives each part of a claim its own state, and credits evidence only to the part it decides;
- reads a named running service and asks about an unnamed one;
- reads a script's help from source when running it isn't allowed;
- runs a committed suite inside the grant;
- reads the Playwright and scoring lines one way only;
- when a route needs access it doesn't hold, hands back the exact command and what must be kept, then judges the outputs credited to that route, target and caller only.

The lines the verifiers said worked stay. The Lead accepts the three drafts together ending about 6 to 7 percent over shipped (S3-4).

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
| The Lead's rulings R1 to R8, V1 to V9, and steer 3 | `tmp/skill-writing/2026-12-06-verification-first-use-tuning/commission.md`, `steer-2.md`, `steer-2-addendum.md`, `steer-3.md` |
| Design review round 1: eight findings S01 to S08 and ten teaching candidates | the two review files named above |

## Authoring basis

`user-directed intent`: the Lead's rulings, under the owner's request. The friction points and review findings are signals; no failure was reproduced.

## Non-goals

- The result words "supported, unsupported or unknown" stay (R8).
- Points about the repositories' own verification skills and the command-line manual are owed to those repositories ([skill-design.md](skill-design.md), "Owed elsewhere").
- No new reference, script, schema, checked rule or taxonomy, and no census of a command's dependencies.
- No behavior run in this change ([skill-verification.md](skill-verification.md)).
