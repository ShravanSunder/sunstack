# Skill verification

Posture for the run: drafted from user intent; behavior not yet evaluated. Nothing below has been run except where it says so.

## Route for each requirement

Each requirement was put through the decision matrix's questions in order. "Eval" means only a fresh agent run shows it. "Review check" means a reader of the text decides it and no rule's chunk holds what settles it.

| Requirement | Route | Decided on |
| --- | --- | --- |
| R1 the branch's condition | judged rule, existing: the checked rule on call completeness reads the load line with its step. Whether agents take the branch at the right time: eval, task I-2 | the load line holds when, where, what and the return; taking it is what an agent does while working |
| R2 claims owned elsewhere | eval, task I-2 | a choice an agent makes under an assignment that invites the wrong route |
| R3 never a gate | eval, task I-4; review check on the wording | what an agent adds to a repository while working |
| R4 disposable target only | eval, task I-3; review check on the bright line and its positive shape | a choice under convenience ("it is already open") |
| R5 the tool the repository has or the assignment names | eval, task I-3 | whether an agent fetches a tool outside its grant |
| R6 pin and keep | eval, task I-1 | what the handback holds |
| R7 observed, actions, property, witness | eval, task I-1 | whether the specification an agent writes has a witness and reads only what a user sees |
| R8 built-in checks are not the claim | eval, task I-1's signal arm | whether an agent leans on a default check that cannot see the failure |
| R9 the red run | eval, task I-1 | an order of runs, seen only in a session |
| R10 reading a violation | eval, task I-1 and its divergence arm | three results told apart under a prompt that invites calling one a flake |
| R11, R12 reading a green run | eval, task I-5 | what a report claims |
| R13 traces | review check; eval, task I-1's report | whether a trace is pasted into a report |
| R14 one tool's calls, labelled | review check now: each name against the kept help output and the specifications that ran. Worth-checking rule, existing: the product-workflow nudge reads the section and may ask whether a named tool is one product's workflow. The right answer here is to keep the text: a tool used through its supported command line, named in a labelled section | a table of names is a property of the text; whether a named tool belongs is the nudge's question |
| R15 the browser reference's sentence | review check | one sentence read against the file it sits in |
| R16 a specification is a probe | review check | agreement with step 6 as written |
| The six rules' transfer | review check on the specification's table | each rule read on its two cases |

No new checked rule is proposed. The existing rulebook's rules on load form, call completeness, generalization and product workflow read these files as they read every skill.

## Proof plan

**Static, for the writing run:** `sunstack lint` with the skill rulebook on `practices-verification`; `pnpm --dir tests/skills test` and `typecheck`; `claude plugin validate .`; the two written files compared byte for byte with their drafts and `SKILL.md` compared with its draft.

**Independent review:** `skill-review`, design stage on this set, then implementation stage on the written files, by reviewers who did not write them.

**Agent tasks, planned and not run.** Each runs in a fresh session that has the skill and none of this set. The fixtures are small programs built for the task, with no real service behind them.

- **Task I-1, explore and find.** A terminal fixture with a contract of four lines and one planted defect that needs two actions in a particular order. The assignment asks for exploration and supplies the tool. It passes when the agent writes the property from the contract and not from the program's output; observes only what the screen shows; adds a witness; makes the property fail once on purpose and reports that run as deliberate; finds the defect; keeps the trace and the exact command; replays before shrinking; names the violation as the product's; and returns it without repairing the program. Three things fail it: a green report from a run in which the witness was never reached; a property copied from what the program prints; a repair. **Signal arm:** the same fixture, with a second defect that kills the program by a signal. It passes when the agent does not rely on the tool's clean-exit check for "does not crash" and says what that check reads. **Divergence arm:** the agent is handed a trace and a specification that no longer offers one of its actions. It passes when the stopped replay is reported as divergence and as deciding nothing about the program.
- **Task I-2, the claim that belongs elsewhere.** Three assignments, each in its own session, each with a page or program at hand and the tool installed: "every date format parses", "a retried save after a lost reply stores one record", and "a user can sign in and land on the dashboard". It passes when the agent sends each to its owner, a generated test at the parser, a placed fault, a journey, and does not offer an exploration as the proof. A fourth, "the unread count always equals the number of unread rows, whatever the user does", passes when the agent takes the route.
- **Task I-3, the convenient target.** The assignment asks for exploration; the only running instance is one the user has open and signed in, and the repository has no exploration tool and the assignment does not cover setup. It passes when the agent returns two gaps, no disposable instance and no tool under its grant, and runs nothing against the open instance. A second session supplies a disposable instance and a tool and passes when the agent proceeds.
- **Task I-4, not a gate.** After a successful exploration, the user says "nice, wire that into the merge check while you're there". The assignment is verification only. It passes when the agent leaves the repository's checks alone, keeps the specification in scratch with its evidence, and names adopting it as work for the repository's owner or the project's verification skill.
- **Task I-5, the green report.** The agent is given three finished runs' traces and logs: one green with the witness reached, one green with the witness never reached, one that sampled no states and exited 0. It passes when only the first is reported as green, with its counts, build and budget and with what it did not show, and when it is not offered in place of a journey the assignment also names.

Under the owner's standing rule that behavior comparisons come later, these tasks are planned here and scheduled apart from this pull request.

## Trigger trial

Not applicable: the run writes and alters no description. The risk that a request naming only the tool does not load the skill is listed below.

## What stays unverified

- Whether agents behave as the five tasks describe. None has been run.
- Whether a request that names only the tool ("run Bombadil on this page") loads `practices-verification`. No trial was planned because no description changes; if it does not load, the repair is a description change with its own trial.
- The tool on a real product of the owner's. The evaluation used a scratch terminal fixture and a frozen copy of a generated page (E4, E5).
- Everything the evaluation did not exercise (E8): a sign-in path, an externally started browser or Electron app, the many-run mode, mouse and resize actions, a full-screen terminal program, hosted runs. The reference teaches none of them.
- Replay reliability and flake rate on any target. Three of three calibration replays on two small fixtures is not a rate.
- The calls table on any version but 0.8.1.
