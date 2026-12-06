# Skill design

Revision 19, 5 December 2026, late evening: implementation review round 9 closed the last finding on the state-machine text; this revision records it and changes no draft or skill file. Revision 18: implementation review round 8 closed those five and left one new minor finding, corrected there. Revision 17: implementation review round 7 returned five findings on the written state-machine text, all corrected in the drafts and the written files together. Revision 16: design review round 15 accepted the `additions-state-machines` projection to implement, and its two files were written from their drafts, unchanged. Revision 15, after design review round 14, which left one finding: the proof plan had no case for a runner that generates its command list up front. Task C's state-machine arm gained that session there. Before it: revision 14, after design review round 13 and implementation review round 6. The written draws text is closed at source. Four findings were left on the state-machine projection and one on the mutation projection, all wording, all answered there. Before that: revision 13, after design review round 12 and implementation review round 5: one finding left on the written draws text, two on the mutation projection and nine on the new state-machine projection, all answered there. Before it: revision 12, after design review round 11 and implementation review round 4. The owner asked for additions from an article he pasted (D28). Revision 9 proposed them. Rounds 9 to 11 took their findings from fourteen to four, accepted the draws projection, and it was written; the implementation review then found six things in the written text, corrected here. This revision also answers the four findings left on the mutation projection, records the owner's answer on Bombadil (D32), and adds the state-machine reference he asked for at 21:13 EST (D36, D37). The section "Revision 9 and 10 additions" holds it. Its state: the draws projection is written, with one correction awaiting recheck; the state-machine and mutation projections are proposed and not written; D30 and D31 wait on the owner, and D32 is answered. Nothing in it rests on D24 or D25. Before it: revision 8, 5 December 2026, after design review round 7, which closed five of the six open findings and accepted the held scope's design, conditional on the owner. The one finding left asked for the exact scope written before he answers; it is the "Write-now profile" section. Revision 4 stands accepted for its six runs. The review record at the end lists what changed and why.

The full proposed text of the two new skills and their three references is in `drafts/`, one file per target path. Sections below quote or point at that text; where they differ, the draft file is the proposal.

## Targets, owners and runs

| Run | Target | Owner plugin | Order |
| --- | --- | --- | --- |
| 1 | `principle-write-tests-that-can-fail` | `sunstack-dev` | first; runs 2, 3 and 4 load it |
| 2 | `practices-testing`, with the two carried Hegel folders it loads | `sunstack-dev` | after run 1 |
| 3 | `audit-tests` | `sunstack-dev` | after run 2, which it names as the home of the resulting work |
| 4 | `domain-code-standards` | `sunstack-dev` | after run 1 |
| 5 | `role-implementer` | `sunstack-workflow-v2` | after run 2 |
| 6 | `role-verifier` | `sunstack-workflow-v2` | after run 2 |
| 7 | `domain-swift` | `sunstack-dev` | with run 4, whose removed standard it names |
| 8 | `domain-rust` | `sunstack-dev` | after run 2, whose references state the judgment its tools serve |
| 9 | `domain-typescript` | `sunstack-dev` | with run 8 |

Surface allocation:

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | unchanged (hidden) | one paragraph rewritten; a third hard call added; one oracle sentence added; two signs added; the scenario pointer extended | new `references/oracles_and_generated_cases.md`; two scenarios added and one rewritten in `references/example_scenarios.md` | task C |
| 2 | new description | lens, entry for a single test, seven ordered steps, return, completion | new `references/choosing-the-test.md` (all runs); new `references/generated-tests.md` (some runs), which loads the carried `vendored-skills/hegel/` and `vendored-skills/hegel-review/` | trigger trial; tasks A and C; the sync check and each host's skill list |
| 3 | new description | lens, seven ordered steps, return, completion | new `references/false-confidence.md` (some runs) | trigger trial; task B |
| 4 | unchanged (hidden) | one standard replaced by a principle load; a lane standard and a property-library standard added | none | static validation; skill contract tests |
| 5 | unchanged | one load call replaced | none | skill contract tests; task A |
| 6 | unchanged | one sentence and one conditional load added to the test check | none | skill contract tests; task D |
| 7 | unchanged (hidden) | three sentences in "Tests" | none | static validation; skill contract tests |
| 8 | unchanged (hidden) | two paragraphs in "Tests" | none | static validation; skill contract tests; each option checked in the tool's documentation |
| 9 | unchanged (hidden) | one paragraph in "Tests" | none | the same |

Rows 2 and 3 are as revision 8 has them. What the additions propose for them, and the new shared reference, are in "Revision 9 and 10 additions".

## Sensitive surfaces (decided before the text below was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 3 | shell commands: the audit runs the repository's own test commands and counts files | an agent running the audit | the repository under audit, whose test command may rewrite snapshots, write shared state or reach a live target | **allowed** for reading and counting. A baseline run is allowed only when the command leaves the tree unchanged; otherwise it is recorded as not run. The skill names no command of its own | none executable ships; task B includes a runner that rewrites a golden file |
| 2 | shell commands: the practice runs the repository's own test commands | an agent changing tests | the repository | **allowed**: commands are the repository's own, under the agent's existing grant | none executable ships |
| 2, in the additions | shell commands: a mutation tool, run on a change | an agent changing tests, where the repository's instructions call for the run or its assignment asks for one | the repository: its tool can edit working files in one mode; its tests can reach shared state or a live target from a copy of the source; its configuration decides where the report and cache go and whether a threshold fails the run | **allowed** only under the agent's existing grant, with the command the repository's instructions name, after four things are settled from the tool's documentation and the repository's configuration: where it works, what its tests can reach, where it writes, and what can fail the run. It works on a disposable copy; a mode that edits working files needs a grant that names that checkout. Unknown or unsafe means no run, reported as that. The skill names no command, invents no option and switches off no threshold | none executable ships; task A's mutation arm, with its unsafe-output negative |
| 3, in the additions | shell commands: a mutation tool, run by an audit | an agent auditing a suite, only when its request asks for a run and its grant covers running the command and writing where the run writes | the same | **allowed** on a stricter condition than run 2, because an audit changes nothing: a disposable copy and never the audited tree; tests that reach no shared state and no live target; report and cache in a scratch place the grant names, never inside the tree; each established from the repository's configuration, the named command and the tool's documentation. The request selects the branch and is not the grant. Unknown, or no grant, means no run. A kept report is read, never regenerated | none executable ships; task B's mutation arm, sessions 7 and 8 |
| 8, 9, held | tool options named in a standard | an agent working under the owner's standards | none | **held for D31.** If written, each paragraph rules out the in-place mode in the assigned checkout, whoever else uses it, and names no option the Lead has not read in the tool's own documentation at a pinned version | the first-party reading named in the verification part |
| 1, 4, 5, 6, 7 | none | | | | |
| 2 | third-party source: `hegeldev/hegel-skill` at `88dc42e0751539d8c68208a8210f70f34f3e275d`, its skills `hegel` and `hegel-review`; MIT license, read at that commit | two load lines in `references/generated-tests.md` | the upstream text, which an agent follows as instructions once it is loaded. It tells the agent to take expectations from the code itself, to start a separate agent, to fix what its tests catch, and to run thousands of cases and the full suite | **allowed**, by the owner's direction of 5 December (D20), for verbatim carriage only. Copy, not adapt: synced byte for byte by `scripts/sync-skills.ts`, with the upstream `LICENSE` preserved in each folder, and none of its prose quoted in a skill of this plugin. Both skills were read in full at this commit before this decision. A pin moves only after the new text is read in full. D20 gives the loaded text no authority beyond the agent's assignment: the expected behavior, product edits, scope and budget stay with the contract and the practice, and that is stated at the loading line. Starting the separate reader is a privileged action, taken only through `practices-delegation` under the grant the agent already has; a reading is credited as blind only when the reader could not open the tests | `--check` passes for both folders against a checkout at the pinned commit; each `LICENSE` equals the upstream root file; on each supported host, read from a candidate package installed in an isolated location, neither skill is in the catalog or can be invoked as a skill, and the directed read resolves. That readback is the observation. Refreshing a live installed cache is a different, home-level step: it needs its own authorization at release, is deferred and not run here, and is never the observation |

No `scripts/`, hooks or assets are added, and no home-level write. Public-safe constraint for all text: no machine path, account or private repository name. The codex-router and switchboard measurements are evidence in this set and never examples in a skill.

## Run 1: `principle-write-tests-that-can-fail`

**Trigger.** Hidden from model invocation; description unchanged.

**Main path.** The lens is unchanged and already carries the change: a test is a claim, and it takes decisions to make it able to fail. Today the body names two such decisions; this run adds the third and says so in the opening paragraph, whose last sentence becomes: "A test that can fail takes three decisions: what wrong behavior it must catch, where it has to run so that wrong behavior can make it fail, and which cases it runs."

Replace the paragraph "**Above the floor, choose the cheapest honest layer.**" with:

> **Above the floor, choose the cheapest honest layer.** Several layers can keep the same thing real; choose among them by speed, determinism, and how clearly a failure points at the cause. A focused test takes a detailed case at the fastest boundary that still keeps it honest, under 25 ms at p95 and ideally under 10. An integration test crosses a real boundary (serialization, storage, processes, protocols, components working together), under 250 ms at p95 and ideally under 100. An end-to-end journey covers what only the whole stack shows: startup wiring, cross-language composition, the WebView. Don't repeat every edge case at the top; when a journey finds a defect, add the cheaper regression below it. Cheapest never outranks honest, and no count of tests at any layer is a goal: a suite is the tests its claims need, wherever they have to run.

Add, after the scheduler example and the "Mocks are assumptions" paragraph, before "Then prove the test can fail":

> ### The third hard call: which cases does it run?
>
> **One oracle, then many cases.** Once the expected answer comes from somewhere independent, cases are cheap, and how they are chosen decides what the test can catch.
>
> **Pin what the claim depends on.** The exact boundary, the known regression and the history the rule is about (a retry after a lost reply, a restart in the middle, a fault and then recovery) each run every time, as a written case. Generation explores around a pinned case and never stands in for it. "A thousand random cases will hit it" is a hope: a generator that never produces the hard sequence passes forever.
>
> **Walk a space when the walk fits.** A reducer with a handful of states and kinds of event has few enough pairs to try all of them inside the time its lane allows. When the whole space doesn't fit, walk the short sequences, say where the walk stops and what lies beyond it, and generate past that; a bounded walk is never reported as the whole space. Expect the refusal and the effect of each step as well as the state it lands in; a walk that compares only states passes a wrong message and a swapped error.
>
> **Generate the rest, and count what ran.** Beyond the pinned and the walked, let a generator choose the inputs or sequences and check every step against the oracle. A failing case, once shrunk, becomes a pinned case. Count each case the claim names after its assertion, with pinned and generated runs counted apart, and report the counts: a run that never reached a case shows nothing about it, whatever its total, and a pinned case says nothing about what the generator explored.
>
> IF the claim is about sequences, state, or two parts working together over time, load `references/oracles_and_generated_cases.md` (what can serve as an oracle; a model kept apart from the code; short sequences from several starting states; reach; a history across two parts; recovery) and return the oracle and why it is independent, the pinned cases, the walked domain or why none, and the reach each named case must show.

In "Take the expected value from somewhere independent", add one sentence after "A snapshot is the code's own output ...": "An oracle changes when its governing source changes, or when it is shown to have misread that source, with the source as evidence; an expectation edited only because a test went red is the failure the oracle exists to catch."

"Signs you skipped it" gains two lines:

- A generated or stateful test cited for a case its run never reached.
- An expectation changed only because a test went red, with no change to the contract and no evidence it had misread the contract.

The scenario pointer (the `IF the case in front of you doesn't match` line) gains two scenario names: "the run that never reached the boundary" and "the expectation that moved with the code".

**Call sites.** One new conditional load of a local reference, in the literal form, with a content cue and a concrete return. The existing scenario load is extended, not duplicated. No new principle citation.

**Reference: `references/oracles_and_generated_cases.md`.**

- Job: the depth for claims about sequences, state and composition. Caller: the third hard call, when its condition holds. Expected inputs: the claim, its governing source, and the boundary chosen by the second hard call.
- It owns: what can serve as an oracle (a naive model that trades speed for obviousness; a reference system or the previous implementation, for a replacement; a table from the contract) and what cannot (an answer computed by the code path whose defect the test must catch, the tested code's own state read back, a snapshot nobody checked); a relation between two outputs of the code that the contract states (a round trip, doing it twice, splitting input differently) as a sound oracle, and agreement with a previous implementation as evidence of compatibility only; keeping the model apart from the code and attaching it through one adapter, so a rewrite changes the adapter and never the model; strict comparison (an insert into a present key is an error, not an overwrite; refusals and effects are compared, not only state); short sequences walked completely from several starting states, longer ones generated and shrunk; reach, counted after the assertion and reported per named case, with rejected and skipped attempts counted apart; a history across two parts (hold a reply past the caller's timeout; fail, then answer; restart between a write and its acknowledgement) driven with controlled time, and what each part's own tests cannot show; recovery stated with its assumptions (the fault cleared, a chance to progress), not as "eventually".
- Good and bad pairs for the oracle, for reach and for a two-part history. Stop: the oracle and its independence are named, each pinned case is written, the walked domain has its bound, and each generated case the claim names has a reach it must show.
- Taught from: evidence E12 to E15 and E18 of the requirements, and the two Sol reviews named there. No tool is named; the language domains and each repository own tools.

**`references/example_scenarios.md`.** In "The suite that ran everything through the browser", reword the move at line 81 from "the pyramid is a distribution" to "no layer has a quota", and rewrite its "Better" list so each layer is named by the failure that puts a test there, with no "many" or "fewer" in the layer labels; the story's own counts stay as what happened in that example. Add two scenarios in the file's existing shape: a generated campaign whose required boundary had zero runs while a literal check beside it looked green; and an assertion rewritten in the same change that removed the behavior it protected.

**Wording choices and the gap each answers:**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "three decisions" in the lens | the reader of the lens alone must be able to predict a third section | the mental model predicts the route |
| "no count of tests at any layer is a goal" | success 1; the old sentence taught "many ... fewer ... a small number", and the scenario's layer labels repeated it | a positive shape replacing a ratio |
| "'A thousand random cases will hit it' is a hope" | success 4; replacing examples with generation is the cheapest move for an agent told to prefer properties | a bright line with its rationalization |
| "Count each case the claim names after its assertion, and report the counts" | success 4 needs a reported number, not a claim of coverage | a required slot beside the output |
| the conditional load's return | the reference must hand back something the test design uses | a concrete return |

## Run 2: `practices-testing`

**Trigger.** Model-invocable and user-invocable: an agent meets the situation unprompted whenever it is about to write, change, repair or remove tests, and `role-implementer` reaches it by load. Description (210 characters):

> Use when deciding what tests a change needs, where they run, or how to repair, combine or remove existing tests. Not for diagnosis only (debug-investigation) or for checking a delivery (practices-verification).

It names two neighbours because both are confused with it on real requests: a flaky test that someone wants diagnosed and not changed belongs to `debug-investigation`, and a delivery to check belongs to `practices-verification`. Codex metadata: an `agents/openai.yaml` with a display name, short description and default prompt, with implicit invocation left on.

**Main path.** Full text: `drafts/practices-testing/SKILL.md`.

- Lens: a test is a standing cost that pays back by failing when something its users depend on breaks, so each failure worth guarding has one owning test, its primary home, and every other test of that behavior names what it alone supplies: a failure the owner can't show, histories the owner never reaches, or the every-change run. The question "what defect would escape if it weren't there?" is the leading phrase.
- The second paragraph is the only place this set contrasts the suite with verification. It defines the suite as lasting regression protection on the repository's lanes and leaves to `practices-verification` when a suite test is the observation.
- The third paragraph gives a request about one existing test its own entry: step 6, or step 4 for its place.
- Route, ordered because each step's result feeds the next: (1) list the behaviors, each one claim in size; (2) find each one's existing owner, or decide no test is needed; (3) design every new or changed case; (4) run it in the lane its real dependencies cost; (5) subtract; (6) treat a flaky or slow test as a defect; (7) run what the merge check runs, including dependents' suites.
- Branches, each on an observable condition: any case is generated (step 3); redundancy reaches beyond this change's tests (step 5); a test fails only some of the time, or is slow enough that people stop running it (step 6).
- Completion boundary: five named blockers, each the negation of a standard in the specification.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 3 | principle load, `MUST load`, for every new or changed case, by whichever step it was reached | `../principle-write-tests-that-can-fail/SKILL.md` | per case, the wrong behavior, the boundary, the oracle, the cases, and how it is known to fail: its red, a later deliberate break reported as that, or a named proof gap |
| step 3 | `MUST load` | `references/choosing-the-test.md` | per behavior, where its test runs, where its cases come from and what it is compared with, or no test |
| step 3 | `IF any of its cases are drawn by a generator, load`, with a content cue | `references/generated-tests.md` | the rule, the outcomes the test must reach and by which source, and how a missing one fails the test; once the test is written, each review check it fails, or that it fails none; and, when a separate reader applied, what it returned and whether it could open the tests, or that the step did not run and why |
| `generated-tests.md`, "The library" | `IF that library is Hegel, load`, with a content cue | `../../../vendored-skills/hegel/SKILL.md` | each property with the contract line it rests on, and the technique files opened |
| `generated-tests.md`, "The library" | `IF it applies, load`: the library is Hegel and this change adds a rule for generated cases or changes what an existing one means | `../../practices-delegation/SKILL.md` | the helper's route, with the file grant it worked under and the refused read that showed the tests were out of its reach; the properties it returned for the behaviors it was briefed with, each written as a test or dropped with its reason; the rest as candidates for whoever owns the plan. With no blind reading, the step reported as not run, with the reason, and any reading that was had reported as an ordinary review |
| `generated-tests.md`, "Reviewing a generated test". Entered by the writer once a generated test is written, as step 3's return requires, and by `role-verifier` for an offered test; a Verifier reads this section only | `MUST load`, with a content cue | `../../../vendored-skills/hegel-review/SKILL.md` | each of its checks the test fails against its approved claim and actual lane, with the offending code and the smallest change that fixes it, or that it fails none |
| step 5 | a named route, not a load | `audit-tests` | the tests left alone, returned as a candidate |

No load names a skill by a label resolved at run time. The generated-tests reference tells the agent to follow the repository's own instructions for its property library. Its three deeper loads are local to that branch, as an opened reference may make them; step 3's content cue and return name what they bring back, so the entry route and the result stay visible in `SKILL.md`.

**References.**

- `references/choosing-the-test.md`. Job: three separate choices (where a test runs, where its cases come from, what it is compared with) and what a test is not for. Caller: step 3, every run with a new or changed case. The principle decides the boundary; this reference says which failures are real only on the real path and which in the logic alone. It is a `MUST load` module because it is one coherent piece with four worked cases that would bury the seven steps; its obligation, order and return stay visible in step 3. Taught from E7, E8, E10, E14, E15 and E17.
- `references/generated-tests.md`. Job: what the practice adds when cases are generated. Callers: step 3 when any case is generated, and `role-verifier`'s test check for its review section. It owns the library choice and the load of Hegel's guide with the sentences that bound it; kinds of rule, including progress with its conditions; reach counted apart for pinned and generated cases; case counts by lane; a component that doesn't repeat itself; and the review, which is Hegel's list for what makes any property test weak plus its own checks for reach. It leaves the oracle and pinning to the principle and its reference from run 1. Taught from E12 to E15 and E17, in this repository's words. Revision 4's own review list repeated six of Hegel's twelve checks in other words; those lines are dropped so that each meaning has one home.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "one owning test, its primary home"; "Keep a second test for what it alone supplies" | success 2 and 3; E4; review F07 in both rounds: a fast guard beside a slow owner is kept, a slow copy of a fast case is not, and wider generated reach is new evidence | a positive shape |
| "This covers a new test, a row added to an existing table, an assertion you strengthen and a case you rewrite while repairing a flaky test, alike"; "by whichever step you reached it" | review F02 in both rounds: extending an owner, and repairing one test, each skipped the proof | a required slot beside the output |
| "three choices ... separate" | review F01; the owner's "property tests, which test in integration fashion and unit fashion when appropriate" | a positive shape |
| the three "no test is needed" reasons | success 2; E3 | an observable condition and its action |
| "A test leaves by one of two routes" | review F03: the old text demanded a survivor for a retired behavior and allowed deleting a sole guard | an observable condition and its action |
| "'It looks like a duplicate' is a reason to look" | the opposite failure of a pruning rule | a bright line with its rationalization |
| "the test stays ... a test that guards a live behavior never leaves on a note" | review F03; `role-implementer` already forbids deleting working behavior's tests without parity or an owner decision | a bright line |
| "Add no sleep, retry or skip" | success 5; E7 | a bright line with its reason |
| "never up into it" | review F07: merging unit cases into a journey moves sprawl upward | a bright line |
| "don't supply another repository's layout" | review F13: a general practice must not impose the owner's file layout | a positive shape |
| "and never only its own package" | E16 | a stronger completion criterion |
| "The guide supplies the mechanics ... Everything else stays where it was" | D20, review A02 and A08. The guide is written for testing a whole library: it grounds properties in the code itself and asks for a property per sibling, thousands of cases and a full-suite run. Unbounded, it brings back the sprawl this set removes and lets an agent decide what the code should do | a bright line with its reason |
| "It applies when this change adds a rule for generated cases or changes what an existing one means" | D24, review A03: the reader looks for missing properties; a changed rule is where they enter, and a case added to an unchanged rule states none | an observable condition and its action |
| "say the step did not run and why, and don't report the guide's closing steps as complete"; "It counts as a blind reading only when the reader could not open your tests" | review A03 and A05: a required step that can't run is the easiest one to claim, and an instruction not to look is not a boundary | a bright line |
| "Apply it against the claim the test was approved for and the lane it actually runs in" | review A10: the list's check on tests left out of the default run would send back a correctly laned long run | a positive shape |

## Run 3: `audit-tests`

**Trigger.** Model-invocable and user-invocable. Description (210 characters):

> Use when asked to assess a test suite or recommend which tests to keep, repair, move, combine or remove, in a few named tests, a subsystem or a repository. Not for applying a decided change (practices-testing).

The condition is the result asked for, a recommendation, so a request to carry out an already decided removal goes to `practices-testing`.

**Main path.** Full text: `drafts/audit-tests/SKILL.md`.

- Lens: the same question, asked of each test examined, with its result named as a contract map. That an audit recommends and edits nothing, and that the remaining count is a result and never a number to hit, are in the lens because an agent asked to assess a suite would otherwise get both wrong.
- Route, ordered: (1) fix the scope to what was asked; (2) record the start and measure; (3) inventory and tie each test to what it protects; (4) trace what each can detect; (5) choose owners across the records; (6) recommend with evidence; (7) propose batches and report.
- Branches: the scope is a few named tests, a subsystem or a repository (step 1); a candidate shows one of six named signs that it may prove less than it seems (step 4); the agent is about to call a test redundant (step 6).
- Completion boundary: five named blockers.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 4 | principle load, `MUST load` | `../principle-write-tests-that-can-fail/SKILL.md` | per candidate, the wrong behavior that would turn it red, or that none can |
| step 4 | `IF the candidate shows any of these signs, load`, with a content cue. The signs: it catches no failure that it alone catches; its expected value was supplied by its own fixture, a mock or the code under test; a mock or other stand-in performs the very interaction or effect the test claims; it is a refusal case and you haven't confirmed which check refuses it; it asserts on a type, a declaration or displayed text; or the code it calls has no caller but tests | `references/false-confidence.md` | the way it matches with its line, or none |
| step 6 | principle load, `IF you are about to call a test redundant, MUST load` | `../principle-verify-before-accepting/SKILL.md` | the surviving test, opened, and the wrong behavior both catch |

**Reference.** `references/false-confidence.md`. Job: eight ways a green test proves less than it seems, what still earns its place, one finding written badly and well, and its stop. Caller: step 4. The ideas come from E8 and E9; the names, sentences and examples were rewritten after the review found the first draft too close to its source (F18).

**Wording choices.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "How many tests remain is a result to report, never a number to hit" | success 6; a request to slim invites deleting to a number | a bright line |
| "A question about a few named tests examines those tests ... For a whole repository, measure first, rank ..." | review F12: no path for the whole-repository case, and a full inventory forced on a two-test question | an observable condition and its action |
| "Run the baseline only when the repository's test command leaves the tree as it found it" | review: a read-only audit whose runner rewrites snapshots is not read-only | a bright line |
| the six recommendations, each with what it must name | success 6; review F03, redundancy and retirement need different evidence | a required slot beside the output |
| "name ... as a candidate for a lint or path check" | the owner's drop: repeated corrections become checks, not prose | a positive shape |

## Carried reading: `hegel`, `hegel-review` (part of run 2)

The owner decided on 5 December that Hegel's two published skills come into the plugin and that `practices-testing` calls them (D20). This section says where they sit, how they are reached, what they are used for and what gates them.

**Where.** `plugins/sunstack-dev/vendored-skills/hegel/` and `plugins/sunstack-dev/vendored-skills/hegel-review/`, in a new folder beside `skills/` and `shared-references/`. Two entries in `plugin-sources.json`, both at commit `88dc42e0751539d8c68208a8210f70f34f3e275d` of `https://github.com/hegeldev/hegel-skill`, with source paths `skills/hegel` and `skills/hegel-review`, and `LICENSE` as each one's preserved path. Nothing has been vendored yet. The folder is outside `skills/` for three reasons:

- One host was tried: Claude Code, with a scratch plugin of this layout, registered neither folder as a skill (E21). That is a lead for the gate below, not the gate.
- This repository's contract test counts any `SKILL.md` under `skills/`, at any depth, as a runtime entry point (E22). That is this repository's convention, not a host's discovery rule.
- The skill rules read `skills/*/SKILL.md` and `skills/*/references/**/*.md`, so inside `skills/` they would judge third-party text against this repository's standards. The writer's description is 623 characters and opens "Write property-based tests", which those standards reject (E22).

**The host gate (D26).** For each host the plugin supports, read from a candidate package installed in an isolated location, not from the source tree and not from the live cache: neither skill is in the host's catalog or can be invoked as a skill, and an agent sent through `practices-testing` reads both files from that same package. A host that fails either reading, or that offers no isolated install to read, holds the Hegel route there and comes back to the owner with the layout or exposure choices. Revision 5 proposed a Codex hide file as a fallback; round 5 found that hiding implicit selection is not absence from the catalog, so it is dropped.

**Not chosen.** Sibling skill folders with a hide setting: Claude Code hides a skill only through `SKILL.md` frontmatter, and the sync script cannot change a synced file, so the bytes could not stay upstream's. Leaving them visible: the writer's description matches any request to write tests, so it would compete with `practices-testing` and skip the choice of which behaviors get a test (review F04).

**How they are reached.** Only by the two loads in `references/generated-tests.md` (run 2's call-site table). The writer guide is loaded only where the repository's library is Hegel. The review list is loaded for any generated test: by its writer once the test is written, and by `role-verifier`, which reaches it through that reference's review section, so no load in another plugin names the new folder. A relative target that resolves on paper is not proof the installed package holds the files; the host gate reads that.

**What the guide is used for, and what it is not.** The files are never edited, so each difference is stated where they are loaded, the way `presentation-html` bounds the Demistify guide it loads. The guide supplies the mechanics of a Hegel property: how it is stated, generated, shrunk and investigated. Everything else stays with the governing contract and `practices-testing`:

- **What is right.** The expected behavior comes from the design, plan or contract. What the guide counts as evidence from the code itself is a lead to a property, not a ruling. A failure the contract doesn't decide, or that can't be reproduced, is returned as a gap; neither the product nor an expected value is changed to settle it (review A02).
- **What gets a property.** The behaviors the agent was sent with, not the public interface. A sibling with code of its own gets its own property; siblings over one implementation are one behavior, tested by one property that draws which sibling it calls. Settings and variants are generated where the claim covers them (review A08).
- **What it costs.** Files, lane, case budget in each lane, any scale probe and the runs before handback follow the practice's steps 4 and 7 and the plan (review A08).
- **What may change.** A failure is fixed only inside the assignment.
- **The separate reader (D24).** It runs when a change adds a rule or changes what an existing one means, through `practices-delegation`. It is briefed with the change's behaviors only; what it returns outside them goes back as candidates and is not written (review A04). The reading is credited as blind only when the reader worked under a file grant that leaves the tests out, shown by a refused read; a second checkout it could leave, or an instruction not to look, is not that (review A05). With no blind reading, for either reason, the agent says the step did not run and does not claim the guide's closing steps; a reading that wasn't blind is reported as an ordinary review (review A03 and A05).
- **The review list.** It is applied against the claim the test was approved for and the lane it actually runs in, so a domain as narrow as the claim, a pinned case beside generated ones, and a long run on the slow lane are not weaknesses (review A10).

**The repository's rule on upstream prose.** `AGENTS.md` says not to copy upstream skill prose into plugin skills. That rule stays: no skill of this plugin quotes Hegel's text, and `generated-tests.md` keeps its own words for what it owns. A pinned, unedited upstream skill with its license is the vendoring route `plugin-sources.json` already provides; this is its first third-party use, by the owner's direction, and D20 covers this carriage only.

**Swift.** Hegel has no Swift library (E23). The reference sends the agent to the repository's own library, and the code standards return a missing library as a gap when a claim needs one (run 4).

## Run 4: `domain-code-standards`

**Trigger.** Hidden domain skill; description unchanged.

**Main path.** In "The owner's standards, Tests", replace the last list item ("Keep many unit tests, fewer integration tests and fewer still end-to-end smoke tests. Put a test in the permanent suite or an established harness, never in a temporary script or file.") with:

> - IF you are about to choose where a test runs, which cases it runs, or how many tests of a kind to write, MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return the wrong behavior each test must catch, the smallest boundary where it stays real, where its expected answer comes from, and which cases it runs. No ratio between unit, integration and end-to-end tests is a goal.
> - Put a test in the permanent suite or an established harness, never in a temporary script or file.

and add between them (D22 and D25):

> - A test that keeps a process, a socket, real time or real storage real runs in the integration lane, whatever its file is called. Reading a checked-in fixture is not real storage, and a timeout that only stops a hang is not real time. Its file sits where the standards above put a test that isn't a unit test; in Swift, which they exempt, where the repository's convention does. In a language with a beside-the-module form, a test that can only reach what it tests from there stays beside its module, and the repository's runner selects its lane. When no supported placement reaches the code, or the runner can't select the lane, return that as a gap, and don't widen what production code exposes to move the test.
> - IF a claim needs generated cases, use the property-testing library the repository already has or its instructions name; where it has none, the owner's choice is Hegel where it has a library for the language. IF the repository has none set up, return that as a gap, add one only when your assignment covers it, and don't report the rule as tested by examples alone.

The items above them are unchanged. The lane sentence applies to Swift as well. Its placement half points at the standards that already say where a test that isn't a unit test goes (`tests/integration/` and `tests/e2e/`), and a Rust test of a private function stays in its `_test.rs` sibling because it can't reach the function from there. Those folder standards exempt Swift, and `domain-swift` names a place only for Swift's unit tests, so for Swift the sentence defers to the repository's convention and adds no rule (D27). The beside-the-module fallback is limited to languages that have that form, so it never overrides Swift's placement; where no supported placement reaches the code, the agent returns the gap (round 6, A11). Revision 4 said "under `tests/`", and revision 5 said "where its language's standard puts it", which has no referent in Swift (review A11). The library sentence is tied to the moment a claim needs generated cases, keeps a library already in use, and gives the agent an action when one is missing (review A06 and A07). Which claims get generated cases is not restated here: the principle load in the item above already returns it.

**Call sites.** One new principle load in the conditional form, same plugin, relative target. A domain skill sits below the practices, so it loads the principle and does not name `practices-testing`.

## Run 5: `role-implementer`

**Trigger.** Unchanged.

**Main path.** In "The work", replace the sentence

> MUST load `sunstack-dev:principle-write-tests-that-can-fail` before you build the scenario, and return a scenario that can fail for the required wrong behavior, exercised at the real boundary, with its assertion oracle kept, and either its observed red or a statement that no pre-fix red was seen.

with

> MUST load `sunstack-dev:practices-testing` before you add, change or remove a test, and return, for every new or changed case, including one rewritten during a repair, a scenario that can fail for the required wrong behavior, exercised at the real boundary, with its assertion oracle kept, and its observed red, or a later deliberate break reported as that, or a statement that neither was seen; the owning test of each behavior whose tests changed; and each test you merged or removed, with its route.

The sentences after it ("Preserve product-test legwork ...") and the paragraph that forbids deleting working behavior's tests without parity or an owner decision are unchanged; the practice's two removal routes agree with that paragraph.

**Call sites.** One cross-plugin load, in the qualified form the file already uses, resolved through its existing base-root line. The direct principle load is dropped because `practices-testing` loads that principle for the same decision, for every new or changed case.

## Run 6: `role-verifier`

**Trigger.** Unchanged.

**Main path.** In "The test check", after "a focused test of one valid path is fine when others cover the rest." add:

> A test that adds nothing to another offered or existing test (the same failure at the same boundary, with no reach and no run schedule the other lacks) is a finding too; a test in which a mock stands in for the interaction is weak, not redundant, and is reported as that. IF an offered test draws any of its cases from a generator, load `sunstack-dev:practices-testing/references/generated-tests.md` (its "Reviewing a generated test" section: the list of ways a property test goes weak, and the reach checks) and return each weakness the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion and from the source it is cited for.

**Call sites.** One conditional cross-plugin load of a reference by subpath, in the qualified form, with a content cue and a concrete return.

## Run 7: `domain-swift`

**Trigger.** Hidden domain skill; description unchanged.

**Main path.** Two changes in "Tests".

In the sentence that begins "Under the owner's set, Swift's unit tests live in", replace the clause

> its Arrange / Act / Assert and test-mix standards do.

with

> its Arrange / Act / Assert, test-choice, lane and property-library standards do. Where a Swift test that isn't a unit test lives is the repository's own convention; these standards name a place only for Swift's unit tests.

Replace the list item

> - Unit tests cover view models and business logic; integration tests cover the data layer; UI tests cover only critical user flows.

with

> - UI tests cover only critical user flows. Unit tests usually suit view models and business logic, and integration tests the data layer, but the base's test-choice standard decides: pure logic in the data layer still gets a focused test, and a view model that has to keep real storage real gets an integration one.

Revision 5 kept that item because it states no ratio. Round 5 found the problem is not a ratio: the item assigns a kind of test by layer, and run 7 now says the base's test-choice standard applies to Swift, which chooses by the failure a test must catch (review A12).

**Call sites.** None.

## Revision 9 and 10 additions

Three additions the owner asked for on the evening of 5 December (D28), after an article he pasted (E25). Each lifts into the shared skills a practice that his main repository already states, in its own review file only (E26, E27). Revision 9 proposed them, and design review rounds 9 to 12 and implementation review rounds 4 and 5 have corrected them since. A fourth item came with the owner's second message: a reference on state-machine tests. The state of each is in "Run status" and in the projection table under "Write-now profile"; in short, the draws projection is written, the state-machine and mutation projections are proposed, and two decisions are still the owner's, D30 and D31.

The proposed text is in three drafts folders, each holding whole files, so that a writer never selects lines from a mixed draft. `drafts/additions-draws/` needed no owner decision and is written. `drafts/additions-state-machines/` needed none and is written. `drafts/additions-mutation/` is held for D30, and is applied after the other two. The accepted drafts are untouched: `drafts/written-now/`, `drafts/practices-testing/` and `drafts/audit-tests/` are byte for byte what they were at `a7d6ac18`, and the first and third of those equal the skill files on this branch. The held full profile (`drafts/practices-testing/`, with the Hegel route) does not carry the additions; when D24 and D25 are answered it gains them by the same edits, under its own acceptance.

**Run 2, `references/generated-tests.md`: a new section, "Draw inputs that meet the rule",** between "State a rule worth breaking" and "Count what the run reached". It holds six shapes of draw, a paragraph on what shaping may not do, and one closing rule. The reference already makes a test fail when a needed generated count is zero, and until now it did not say what to change when that happens: repair the draw, never the requirement. Shaping is chosen for the claim before the run; a broad claim keeps a broad draw beside any shaped one; and a draw narrowed because an input failed there is the defect the review list already names (review R9-07). One check joins "Reviewing a generated test". The section names no library (D29).

**Run 2, `references/choosing-the-test.md`: one item under "Where it runs",** for a failure that needs a fault at one moment. It names two ways to place the fault, a seam the test holds or a seeded simulation when many schedules are explored, and requires neither (review R9-08). It then says what stays real: whatever owns the failure. The worked history itself stays in the principle's reference, which this item does not repeat.

**Run 2, a new reference, `references/mutation-runs.md`,** loaded from step 7 when the repository's instructions call for a mutation run on a change like this one, or the agent's assignment asks for one. The first is when a run is owed. The second is not owed, and it enters by the same door so that no run an agent is entitled to make skips the checks before it starts (review N10-01). Nothing lets an agent start a run because a tool is there. Job: making a run on a change. It owns when a run is owed, the four things settled before it starts, the scope declared first, and what is done with each mutant by class. It loads the shared reference below for the reading. Step 7 is its home, and not step 3, because step 5 merges and removes tests in between; its sentence there begins "Apart from those suites", so it does not read as one of the merge checks (review R9-03).

**A new shared reference, `shared-references/mutation-result-reading.md`.** Job: what a mutation result shows and what it doesn't. It has two consumers with different rights: `practices-testing`, which then changes tests, and `audit-tests`, which changes nothing. It owns whether a result is about this code, what each outcome shows, judging by what a caller would see, the four classes for a mutant not caught, and the rule that the share caught is never a target or a gate. It has no step that edits anything, so the audit can load it whole (review R9-14, R9-06, R9-13). It is a shared reference because two active skills load it for one behavior, which is what the repository's instructions reserve that folder for, and because a load of another skill's `references/` file is not one of the target forms (D35). Taught from E26, E27, E28 and E29.

**Run 3, `audit-tests/SKILL.md`:** one sentence in step 2, and one conditional load in step 4 with one clause added to that step's completion. The audit makes a run only when its request asks for one and its grant covers it, and on a stricter condition than the practice: a disposable copy and never the audited tree, tests that reach no shared state or live target, and a report and cache in a scratch place the grant names. It establishes each of those from the repository's configuration, the named command and the tool's documentation; unknown means no run. A kept report is a lead until its tree, configuration, tests, the origin of its rows and its outcome names are settled. The audit recommends a repair, or names a behavior with no owner when there is positive evidence that no test owns it; it never writes the test. Step 2's sentence is execution and step 4's load is reading; both wait with `additions-mutation` on D30, so the reader is never written with one consumer.

**Runs 8 and 9 are held for D31.** Their proposed paragraphs are kept here so the owner can read what a yes would write. Both were corrected after review R9-04, R9-08 and R9-12: no option is named that the Lead read only in a summary and that changes where a tool writes or what can fail its run.

Run 8, `domain-rust/SKILL.md`, "Tests", after the paragraph that loads the test principle for async behavior:

> A test that explores schedules of network faults, crashes or restarts between Tokio services may run on the repository's deterministic simulation; where the repository adopts one under the owner's set, that is Turmoil. One placed fault needs no simulation: a seam the test holds is enough. Register each service with `Sim::host`, which takes a factory, so `bounce` can start it again after `crash`. Place faults with `partition`, `repair`, `hold` and `release`. Set `Builder::rng_seed` from a value the test prints, because the default seed is random. Reach sockets through `turmoil::net`, which mirrors `tokio::net`. Code that can't take its sockets that way can't use this route: say so, and place the fault with a seam the test controls, never with `sleep`. A Turmoil run shows nothing about the real transport, the operating system or what survives on a real disk.
>
> Where a mutation run is made, the tool is the repository's; where the repository adopts one under the owner's set, that is `cargo-mutants`. It tests each mutant in a copy of the tree unless given `--in-place`, which is never used in the assigned checkout. Limit a run with `--in-diff`, `--file` or `--package`. Its results are in `mutants.out`, with `missed.txt` and `timeout.txt` listing what to read. Exit code 2 means a mutant was missed and 3 that one timed out; neither is a failed build. A `#[mutants::skip]` changes what every later run counts, and carries its reason beside it.

Run 9, `domain-typescript/SKILL.md`, "Tests", after its one paragraph. The Lead recommends not writing it:

> Where a mutation run is made, the tool is the repository's; where the repository adopts one under the owner's set, that is StrykerJS with `@stryker-mutator/vitest-runner`. It mutates a sandbox copy unless `inPlace` is set, which is never set in the assigned checkout. Limit a run with `mutate`. Read the effective `thresholds.break` before a run: a number there fails the run below that share, and it is reported, never switched off. The Vitest runner does not support Browser Mode. A `// Stryker disable` comment changes what every later run counts, and carries its reason after the colon.

**Run 2, a new reference, `references/state-machine-tests.md`,** asked for by the owner on the evening of 5 December: "a skill or reference file that explains how to use Hegel for implicit or explicit state machines". It is a reference of `practices-testing` and not a skill of its own, because the judgment is one branch of choosing and writing a generated test, and the practice already owns that path (D36). Job: building a test that drives something stateful through sequences a library chooses. It owns the model written from the contract's table, for code with or without a state machine of its own; the four parts (state, rules, preconditions, invariants); three facts about how a library runs them that change what an agent writes (a dropped step is not undone, invariants are sampled, a case may leave a rule out); what the library now does that a hand-written loop did; one machine at several boundaries; a machine that ran, with its counts; and a table of Hegel's own calls for Rust and TypeScript with the versions they were read at. It leaves the oracle, walking and reach to the principle's reference and the shaping of draws to `generated-tests.md`, and says so in its first paragraph. Its full text: `drafts/additions-state-machines/practices-testing/references/state-machine-tests.md`. Taught from E32 to E35. The pasted text behind the request is a lead: two of its details are wrong at the pinned versions (a label argument to `tc.draw`; nothing in Rust makes a rule asynchronous), and neither is in the reference.

The Hegel table is in the practice's reference and not in the language skills (D37). The practice already says the owner's library is Hegel where a repository under his standards has none, in the line the review accepted in round 4; this table is what that line was missing for state machines. It sits behind "Where that library is Hegel", and the paragraph before it sends every other library to its own documentation.

**Call sites added.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| `practices-testing` step 7 | `IF the repository's instructions call for a mutation run on a change like this one, or your assignment asks you to make one, load`, with a content cue | `references/mutation-runs.md` | the run's declared scope and each mutant no test caught, with its class and what was done, or that no run was made and why |
| `practices-testing/references/mutation-runs.md`, "Reading and acting" | `MUST load` | `../../../shared-references/mutation-result-reading.md` | each mutant in scope that no test caught, with its class and what shows it |
| `practices-testing` step 3, in `additions-state-machines` | `IF the rule is about any sequence of operations on something that keeps state, also load`, with a content cue | `references/state-machine-tests.md` | the model and the contract lines it comes from, the rules with the refusals among them, the invariants and which run after every step, and each transition the run must reach |
| `audit-tests` step 4 | `IF a mutation result exists for the scope, load`, with a content cue | `../../shared-references/mutation-result-reading.md` | each mutant in scope that wasn't caught, with its class and the tests it is tied to, or the result as a lead with what makes it one |

All three targets are forms the calls standard names: a local reference, and a same-plugin shared reference with one `../` added inside `references/`. Runs 8 and 9 add no load. A domain sits below a practice and never names one, so the language skills would hold each tool's mechanics, the practice holds when a run is owed, the shared reference holds the reading, and none names another upward.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "Say beside a shaped draw what it is shaped for. A claim about every input keeps a draw that covers them" | review R9-07: "narrow only for coincidence" forbade a cost bound and a one-fault refusal draw, and let a broad claim be starved | a positive shape |
| "Narrowing a draw because an input failed there hides the failure" | the review list already sends that back; this keeps shaping apart from it | a bright line with its reason |
| "When a needed generated count is zero, repair the draw" | success 10; E14, where a first generator could not reach three named outcomes and nothing said what to change; E26's "generators can starve rare transitions" | an observable condition and its action |
| "Keep real whatever owns the failure ... the storage stays real, or the claim comes back as a gap" | success 11; review R9-08: a required simulator could stand in for the dependency that owns the failure; E26's "Local fixtures stay local" | a bright line |
| "A run is owed when the repository's instructions call for one on a change like this one, and only then" | review R9-03: "has a mutation tool" is not something an agent can observe, and made every change in such a repository owe a run. The owner's "make verification help boost us, not weigh us down". **Awaiting D30** | an observable condition and its action |
| "settle four things ... If one of these is unknown, or unsafe under your grant, make no run and say which" | review R9-04: a copy of the source is not a copy of what its tests reach, and a tool's report, cache and threshold are set by the repository | a required slot beside the output |
| "Limiting a run to the code a change touched is scope. Narrowing it after a mutant survived is not" | review R9-10: the first draft's completion clause forbade the narrowing its own reference required | a positive shape |
| "red against the mutant at the assertion you expect, and green once the mutant is removed. Then run again what step 7 ran" | review R9-05: a test added after the suites ran had no clean run; E26's "green restore" | a stronger completion criterion |
| "What makes a mutant matter is what a caller could observe, never which token changed" | review R9-13: "changes only a literal" would have discounted a limit moved by one; E26 and E27 separate copied-literal checks from behavioral reds by what the assertion proves | a positive shape |
| "Not reached ... says nothing about how strong any existing test is" | review R9-06: a survivor in code no test ran was read as a weak test | a positive shape |
| "A report from another commit is a lead to follow, cited as that, and never a finding about this one" | review R9-06: a kept report was evidence on its citation alone | a bright line |
| "'It looks equivalent' is not that" | the easiest way to close a mutant | a bright line with its rationalization |
| "A run your assignment asks for is not owed by the repository, and it is made the same way ... Nothing here lets an agent start a run because the tool is there" | review N10-01: the checks before a run were reachable only through the owed branch | an observable condition and its action |
| "On a disposable copy of the tree ... A mode that edits the working files is used only where your grant names that checkout for it" | review R9-04 at round 10: "a checkout anyone else is using" still allowed a sole user's assigned tree to be edited | a bright line |
| "A row carried over is the earlier run's result"; "A test that calls the function somewhere is not that record" | review R9-06 at round 10: a commit label doesn't show each row was made there, and a miss alone doesn't say the code ran | a positive shape |
| "only when the run included every test that could own it" | review R9-06 at round 10: "not reached" was read as "no owner" when the owning test was outside the selection | an observable condition and its action |
| "a draw shaped for one hard case never displaces the broad one. Both can feed one test" | review N10-02: "a test ... sits beside the broad one" asked for a second test against the owning-test rule | a positive shape |
| "It is never a target and never a gate on a change" | E26's "No blanket score gate is imposed"; the owner's rule that checks nudge | a bright line with its reason |

## Write-now profile

Two profiles, so that a writer is never asked to filter a draft by hand. `full` is runs 1 to 7 as the sections above have them, with the Hegel route; it is held, and it does not include the additions. `write-now` is what is written before the owner answers D24 and D25: the revision the design review accepted in round 4 (`13095edd`), plus the lane standard he agreed to (D22) and the Swift corrections (D27, review A12). Nothing in it rests on D24 or D25.

| Run | Files written | Source of the text | Decisions that apply | Active proof |
| --- | --- | --- | --- | --- |
| 1 | `principle-write-tests-that-can-fail/SKILL.md`; new `references/oracles_and_generated_cases.md`; `references/example_scenarios.md` | "Run 1" above, unchanged since `13095edd` | D1, D18 | task C as bound in the verification part; skill contract tests |
| 2 | `practices-testing/SKILL.md`, `references/choosing-the-test.md`, `references/generated-tests.md`, `agents/openai.yaml` | The three files under `drafts/written-now/practices-testing/`, which are the round 4 drafts from `13095edd` with the implementation review's corrections F03, F04 and F08, and equal the written skill files. "Run 2" above for the trigger and the Codex metadata. Its call-site table applies without the three rows added in revision 5, and step 3's row has its round 4 return | D1, D2, D5, D17, D18, D19 | trigger trial; tasks A, C and E |
| 3 | `audit-tests/SKILL.md`, `references/false-confidence.md`, `agents/openai.yaml` | `drafts/audit-tests/`: the round 4 draft from `13095edd` with the implementation review's correction F11; it equals the written skill files | D8, D9 | trigger trial; task B |
| 4 | `domain-code-standards/SKILL.md` | "Run 4" above: the principle-load item, the lane item and the kept permanent-suite item. The library item is not written | D22, D27 | static validation; skill contract tests; task A's second to fourth variants |
| 5 | `role-implementer/SKILL.md` | "Run 5" above, unchanged since `13095edd` | none beyond run 2's | skill contract tests; task A |
| 6 | `role-verifier/SKILL.md` | The round 4 sentence, quoted below with its one corrected cue | none beyond run 2's | skill contract tests; task D as bound in the verification part |
| 7 | `domain-swift/SKILL.md` | "Run 7" above, with the first clause as quoted below | D27 | static validation; task A's third variant |

**The additions are not in this profile.** `write-now` is what round 8 accepted and what was written. Its rows above describe the skill files at `a7d6ac18`, and the drafts they name are unchanged since that commit. The additions of revisions 9 to 11 are bound as two projections. Each is a folder of whole files: a writer copies a projection's files to their targets and selects nothing by hand.

| Projection | Files, from → to | Differs from the written files by | Waits on | Planned proof, none run |
| --- | --- | --- | --- | --- |
| `additions-draws` | `drafts/additions-draws/practices-testing/SKILL.md` → `practices-testing/SKILL.md`; `.../references/generated-tests.md` and `.../references/choosing-the-test.md` → the same names | step 3's content cue and return; the new section and one review check in `generated-tests.md`, with its opening, return and stop; one item under "Where it runs" | nothing: accepted in round 11, written, and corrected after implementation review round 4 | task C's draw check and fault arm; the checked rules; the skill contract tests |
| `additions-mutation` | everything in `drafts/additions-mutation/`: `practices-testing/SKILL.md` and its three references, of which `mutation-runs.md` is new; `audit-tests/SKILL.md`; `shared-references/mutation-result-reading.md` → `plugins/sunstack-dev/shared-references/` | applied on top of the written `additions-draws`, whose two reference files it holds byte for byte: step 7, Return and Completion in `practices-testing/SKILL.md`; steps 2 and 4 in `audit-tests/SKILL.md`; two new files | the design review's acceptance, and D30 | tasks A and B's mutation arms; task C's three arms stay bound to the two projections beneath it and are owed again only if this one changes their files or sentences, which its draft does not; a static check that the inherited state-machine load in step 3 still resolves; the checked rules; the skill contract tests |
| held paragraph, run 8 | quoted in "Revision 9 and 10 additions" → `domain-rust/SKILL.md` | two paragraphs in "Tests" | D31, then a first-party reading of each option, then its own acceptance | static validation |
| held paragraph, run 9 | quoted there → `domain-typescript/SKILL.md` | one paragraph in "Tests" | the same; the Lead recommends leaving it out | static validation |

| `additions-state-machines` | `drafts/additions-state-machines/practices-testing/SKILL.md` → `practices-testing/SKILL.md`; `.../references/state-machine-tests.md` → the same name, new | one sentence added to step 3 of the written `SKILL.md`; one new file | the design review's acceptance. The owner asked for it, and no decision of his is open on it | task C's state-machine arm; each Hegel name checked against the crate and package source; the checked rules; the skill contract tests |

`additions-state-machines` and `additions-mutation` both replace `practices-testing/SKILL.md`, and they are applied in one order only: state machines first, then mutation. The mutation draft of that file is the state-machine draft with three lines changed (step 7, Return and Completion), so writing it after the state-machine projection loses nothing; `git diff --no-index` between the two drafts shows exactly those three lines. If the state-machine projection is not accepted, the mutation draft is cut again from the written file before it is offered. If a correction changes the written file, both drafts are rebuilt from it and compared again.

`additions-mutation` is written whole or not at all. Its reading half decides no policy, and it still waits: the shared reference is loaded by `practices-testing/references/mutation-runs.md` and by `audit-tests`, and the first of those is the part D30 holds. If `additions-draws` is written first, `additions-mutation` later replaces `practices-testing/SKILL.md` again and leaves the two references as they are.

**Run 6 in this profile.** After "a focused test of one valid path is fine when others cover the rest." add the round 4 sentence. Its cue said "its last section", and the list sits in the section before the last, so the cue names the section:

> A test that adds nothing to another offered or existing test (the same failure at the same boundary, with no reach and no run schedule the other lacks) is a finding too; a test in which a mock stands in for the interaction is weak, not redundant, and is reported as that. IF an offered test draws any of its cases from a generator, load `sunstack-dev:practices-testing/references/generated-tests.md` (its "Reviewing a generated test" section lists how a generated test goes weak) and return each weakness the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion and from the source it is cited for.

**Run 7 in this profile.** The first replacement clause, without "property-library":

> its Arrange / Act / Assert, test-choice and lane standards do. Where a Swift test that isn't a unit test lives is the repository's own convention; these standards name a place only for Swift's unit tests.

The layer item is replaced as "Run 7" above gives it.

**Held, at every point they would enter.** None of these is written, loaded, promised in a return, required for completion, proven or published by this profile:

- Requirements: success 8, and the library half of success 9.
- Specification: R2.15 to R2.19, S2.8, S2.9, R4.5, S4.3; R6.2's "and the review list it loads"; "property-library" in R7.1.
- Design: the "Carried reading" section, the three call-site rows and the three wording rows added to run 2 since round 4, the library item in run 4, D20's route, D23, D24, D25 and D26.
- Files and packaging: the two `plugin-sources.json` entries, the `vendored-skills/` folder, its line in the base plugin's layout record, and any vendor metadata. Coordination's vendoring step belongs to the `full` profile only.
- Proof: the host gate; task C's Hegel, separate-reader and library arms; task D's second handback and any read of Hegel's files.

**The pull request.** It carries this profile only. Its description names the two open questions first and lists what is held. The changelog entry and both version bumps describe what the profile ships.

**When the owner answers.** Yes to both: the `full` profile is written as a follow-up change on the same branch, after its scope-specific acceptance is recorded. Yes to one only: that policy's lines are bound as their own profile and checked by the review lead before they are written; the other stays held. D25 alone adds the library item in run 4 and "property-library" in run 7. D24 alone adds the Hegel route. Any other answer goes back through the design and review of the affected branch.

## Root topics that apply

| Topic | Governs |
| --- | --- |
| `descriptions-and-invocation.md` | the two new descriptions, their openers, length and named neighbours; the trigger trials |
| `main-path.md` | the lens and route of runs 2 and 3, the single-test entry, each branch and its return, each completion clause; the lens sentence in run 1 |
| `calls-and-placement.md` | every load in the tables above; `choosing-the-test.md` as an all-run module; the reference loaded from two skills; one home per meaning between the principle, the practice, the code standards and `practices-verification`; no product's workflow in a general skill |
| `steering.md` | the leading question, the bright lines with their rationalizations, the deletion test on every new sentence |
| `generalization.md` | every rule in the specification; Hegel named in one branch that holds only where it is the repository's library, and in the owner's standards as his labelled choice |
| `worked-examples.md` | the size of runs 2 and 3: seven steps each because order changes what the next step finds; no schema, glossary or script |
| `proof-claims.md` | the posture "drafted from user intent; behavior not yet evaluated" and the planned tasks, each aimed at the actor whose behavior it claims |
| `security.md` | the surfaces decided above |
| `platform.md` | versions, manifests, changelog, Codex metadata for two new skill folders, the cross-plugin loads in runs 5 and 6, and the new `vendored-skills/` folder in the base plugin's recorded layout; loaded by the writing runs |

## Decisions (defaults taken; strike any row)

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | A new practice, `practices-testing`, holds the suite-level judgment; the principle stays the judgment for one check | A principle is read in full wherever it is cited and never loads on its own; suite-level steps need a skill an agent can find unprompted |
| D2 | The contrast between the suite and verification is stated once, in `practices-testing` | One home per meaning; `practices-verification` already defines verification |
| D3 | A unit test is defined as pure and in memory | E2; the owner's standard already says `tests/` holds the tests that aren't unit tests |
| D4 | Hegel's two skills are vendored unchanged through `plugin-sources.json`, and the overlap of `hegel`'s broad trigger with run 2's is accepted | The repository already pins upstream skills this way |
| D5 | No tool is named in the principle; `practices-testing` names Hegel once, as the owner's choice where a repository has no property library | The transfer test fails on tool names stated as rules; the owner said "I use Hegel a lot" |
| D6 | The real-path test is the default regression guard, and "generated by default" is not stated | E7 and E8 for the default; E18 against the stronger claim |
| D7 | Removal needs the surviving test shown to catch the same failure | E9 |
| D8 | The audit is read-only and ships no script | An audit that edits can't be trusted as a measurement; a counting script is earned when a second audit repeats the commands |
| D9 | No recurring schedule for audits is written into a skill | When and how often is repository operations, not skill text |
| D10 | `design-verification` is not changed; the checks a design names are treated as the agreed places to test | E11 |
| D11 | The standard "Write few, valuable tests on business logic and critical paths" is left as it is | It is not a ratio between kinds |
| D12 | One pull request carries the runs, with both plugin versions bumped | One deliverable is one pull request by default |
| D13 | The review-audit skill is a later set | It needs the review design settled first |
| D14, 5 Dec, supersedes D4 | **Owner decision.** Hegel's skills are held out of this pull request. While undecided nothing of them is copied, and the generated-tests reference sends the agent to the repository's own instructions | Review F04: read as text, the upstream description matches ordinary requests to write tests, so if exposed it may be selected for them. No host has been tried. The review lead recommends keeping Hegel outside the shared plugin unless a directed-only entry can be shown on every supported host |
| D15, 5 Dec, supersedes D13 | **Owner decision.** The audit of a repository's verification and review method is staged as the next set, and the owner's second ask is recorded as open | Both reviewers found the ask only partly met by a test-suite audit |
| D16, 5 Dec, supersedes D3 | **Owner decision.** Default while undecided: a test's lane follows what it keeps real, a fixture read is not real storage, and file placement follows what the language lets the test reach. The new standard in run 4 is held until the owner agrees | Review F13: the strict definition reclassifies snapshot and fixture tests, cuts private-function tests off from their code, and ignores the Swift exception |
| D17, 5 Dec, supersedes D7 | A test leaves as redundant, with its owner shown to catch the same failure, or as retired, with the decision that ended its behavior. An unexplained flaky test that guards a live behavior stays and is returned as a gap. A case-by-case waiver of a required guard remains the owner's to give | Review F03; this is the stricter reading and agrees with `role-implementer`'s existing rule |
| D18, 5 Dec, supersedes D6 | Where a test runs is the principle's choice, the cheapest boundary that keeps the wrong behavior real; the real path is for failures of wiring, assembly, round trips and restarts. Cases and comparison are chosen separately and combine | Review F01 and F06; the owner's "property tests, which test in integration fashion and unit fashion when appropriate" |
| D19, 5 Dec | "One owning test" means the primary home of a failure's evidence. A shared suite run on two real hosts is one owner; a fast guard beside a slow owner is kept | Review F07 and both reviewers' notes on the centre of the design |
| D20, 5 Dec, supersedes D14 | **Owner decision, given.** Hegel's two skills come into the plugin, pinned and unchanged, and `practices-testing` calls them. The owner: "maybe we can vendor and our skill calls them in the plugin" | He wants property-based testing in every repository, and uses Hegel |
| D21, 5 Dec, closes D15 | **Owner decision, given.** The audit of a repository's verification and review method is the next design set and takes the agent-collaboration repository first. The ask stays open until that set delivers | The owner: "Yes" |
| D22, 5 Dec, closes D16 | **Owner decision, given.** A test's lane follows what it keeps real; a fixture read is not real storage; its file sits where the standards put a test that isn't a unit test, unless it can't reach what it tests from there. The owner: "Yes ... it seems to make sense", after asking what was in dispute | The one dispute was whether "integration test" names a lane or a folder. Tying the two would move a test of a private function away from the code it has to reach, as in S4.2's Rust case. A text scan of the measured repository matched 392 test modules beside their code that mention a temp dir, a process, a socket or a sleep; it did not check which of them test private items or would have to move (review A13) |
| D23, 5 Dec | Hegel's skills sit in `vendored-skills/`, outside `skills/`, and are reached only by load. They are neither hidden skills nor left visible | E20 to E22. Cost: a new folder in the base plugin's layout, and Codex and Cursor not yet tried |
| D24, 5 Dec, revised after round 5 | **Awaiting the owner's yes; asked 14:52 EST.** The guide's separate reader runs when a change adds a rule for generated cases or changes what an existing one means, and not for a case added to an unchanged rule. It goes through `practices-delegation`, is briefed with the change's behaviors only, and is credited as blind only when its file grant could not open the tests. With no blind reading, the agent says the step did not run and does not claim the guide's closing steps | Upstream asks for it on every job. Gain: no helper for a case added to an unchanged rule. Cost: a property missing from an unchanged rule is not looked for, and strict parity with upstream is given up. The other option, strict parity, holds every Hegel job on a host that can't start a blind helper. The review lead recommends this adaptation and says it needs the owner's approval |
| D25, 5 Dec, revised after round 5 | **Awaiting the owner's yes; asked 14:52 EST.** "All repos use property-based testing" is written as: a claim that needs generated cases uses the repository's own property library, and Hegel by default where it has none and the language is supported; a missing library is returned as a gap when such a claim needs it and is added only under an assignment that covers it. Which claims get generated cases stays the test principle's call | This is the Lead's reading. It does not put a library in every repository today; enforcing that is a separate adoption task for each repository. Review A06 and A07: revision 5 ranked Hegel above a library already in use and gave the agent no moment to act. E18 still stands against "generated by default" |
| D26, 5 Dec, replaces the fallback in D23 | A candidate package, installed in an isolated location on each supported host, is gated on two readings: Hegel's skills are absent from the catalog and can't be invoked as skills, and the directed read resolves. A host that fails, or offers no isolated install, holds the Hegel route there and comes back to the owner. The Codex hide file is dropped. A live cache refresh is a separate release step and is not this proof | Review A01 and N602: hiding implicit selection is not absence from the catalog, one Claude Code scratch run is not every host, and a cache refresh is a home-level change, not an observation |
| D27, 5 Dec | Where a Swift test that isn't a unit test lives is left to the repository's convention; no placement rule is added | Review A11: the standards name a place only for Swift's unit tests, and a new placement rule for a language is the owner's to add |
| D28, 5 Dec evening | The additions go into the existing pull requests and not into a new layer: the testing skills' share into this set and #261, with #262 restacked on it. The owner's "them" followed four things the Lead had named; three are proposed here, and the fourth is D32 | The owner: "OK, let's integrate them into the existing PRs." |
| D29, 5 Dec evening | The section on shaping draws names no library and rests on neither D24 nor D25. Hegel's own guidance on generators stays with the held Hegel route | The advice holds for any property library, and the held route may not be reached through it |
| D30, 5 Dec evening, revised after rounds 9 and 10 | **Awaiting the owner; asked 20:55 EST.** The Lead's recommendation, which `drafts/additions-mutation/` carries: the shared skill never requires a mutation run. One is owed only where the repository's own instructions call for it on a change like this one; a tool that is merely installed, or run on a schedule, asks nothing of a change; and no share ever gates a change. An audit makes one only when its request asks. A run an assignment asks for is allowed and goes through the same checks. The whole of `additions-mutation` waits on this answer. Other answers he could give: a run on every change in a repository that has the tool, or a run whenever a guard changes | Review R9-03: revision 9's "where the repository has a mutation tool" is not observable and made every change owe a run. E26: his main repository asks for an observed red on high-risk guards and limits its tool to two packages |
| D31, 5 Dec evening, revised after round 9 | **Awaiting the owner; asked 20:55 EST. Runs 8 and 9 are held.** The Lead's recommendation: the Rust standards name Turmoil and `cargo-mutants` as the default where a repository adopts one, not as a rule for every Rust repository; the TypeScript standards name no mutation tool | Review R9-01: StrykerJS was the Lead's choice, and use of two tools in one Rust repository does not make them the standard for all. E29 searched two repositories only |
| D32, 5 Dec evening, answered 21:13 EST | **The owner's answer:** Bombadil is not dropped. It is a follow-up in this work, and it is to be properly evaluated first, by a Sol helper. No skill text about it is written until that evaluation is read. The Lead's first reading (E31) was second-hand and partly stale: release 0.8.1 is dated 4 December 2026, with a manual and a terminal driver beside the browser one | The owner: "Take a look at Bombadil again. Don't drop it. Make it a follow-up here because it was very useful. And I don't care if it's experimental, a lot of things are, but I want to make sure that it's properly evaluated. Spin up a Sol to do that." Evaluation commissioned 21:14 EST: `tmp/practices-research/2026-12-05-bombadil-evaluation/` in the main checkout |
| D33, 5 Dec evening, revised after round 9 | The test principle is not changed. What a mutation result shows is taught once, in the shared reference `mutation-result-reading.md`, which `practices-testing` and `audit-tests` both load | One home per meaning. The principle already requires the deliberate break that a mutation tool repeats mechanically, and already says a replaced interaction stays unproven (review DC-2, rejected) |
| D34, 5 Dec evening, revised after round 9 | The article is a lead and not a source. What the drafts say about method rests on the owner's repositories (E26, E27). What the held paragraphs say about each tool rests on second-hand summaries of its documentation (E28 to E30), which is not enough to write them | It is an assistant's synthesis, and its author says its samples were not run (E25). Review R9-12: revision 9 called the summaries "the tool's own documentation" |
| D36, 5 Dec evening | State-machine tests get a reference of `practices-testing`, loaded from step 3, and not a skill of their own | The owner asked for "a skill or reference file". A skill would need its own trigger beside `practices-testing`, for a branch that practice already reaches at the moment a generated test is designed |
| D37, 5 Dec evening | Hegel's state-machine calls for Rust and TypeScript are a table in that reference, behind "Where that library is Hegel", with the versions they were read at. They are not in `domain-rust` or `domain-typescript` | The owner asked for how to use Hegel, by name. The accepted `generated-tests.md` already names Hegel as his choice. The language skills' tool paragraphs are held on D31, which is about mutation and simulation tools and not about Hegel; this table does not wait on it. If the review would rather see the calls in the language skills, that is a placement finding and not an owner decision |
| D35, 5 Dec evening | The reading of a mutation result lives in `plugins/sunstack-dev/shared-references/` and not in one skill's `references/` | Two active skills load it for one behavior, which is what the repository's instructions reserve that folder for. A load of another skill's reference file is not one of the calls standard's three target forms (review R9-14) |

## Coordination

- Base: `ai-tools` `main` at `2da8b50f`; branch `skills/testing-and-verification` in the worktree `ai-tools.skills-testing-and-verification`. Untracked there and not part of this set: `docs/wip/2026-11-28-v2-workflow-skills-audit/`, `docs/wip/2026-12-04-verification-and-review-pages/`, `docs/wip/2026-12-04-verification-and-review-standards/`, `docs/wip/skills-authoring/2026-11-22-lean-design-records/`, `docs/wip/skills-authoring/2026-12-04-oracle-first-tests-and-trusted-rubric/`. Stage exact paths only.
- Tests that read text this set changes: `tests/skills/lib/contracts/split-role-checker-contract.test.ts` names the test principle; several contract tests read `role-implementer/SKILL.md`. Each writing run greps `tests/skills` for the sentence it replaces before editing, run 7 included.
- Inventories to update with the new folders: `plugins/sunstack-dev/README.md` namespace map; the three marketplace and plugin manifests' versions, each read back on its own host surface; the admired-source indexes in the separate catalog.
- Versions: `sunstack-dev` 3.14.1 to 3.15.0; `sunstack-workflow-v2` 0.17.0 to 0.18.0. One dated changelog entry under `docs/changelog/` with its row in the README.
- Frozen `sunstack-workflow-v1` is not touched; its copies of the role skills keep loading the principle directly.
- The additions: #262 (`skills/review-method`) is stacked on this branch. After they are accepted, written and pushed it is restacked with `gh stack`; none of its own files is changed by them. The versions above do not move again: 3.15.0 is not released, and its changelog entry gains the additions. The new shared reference is added to the base plugin's README where it lists that folder, if it lists files.
- Before merge: `pnpm --dir tests/skills test`, the checked rules on every changed skill file, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.
- Vendoring, in run 2, `full` profile only: add the two entries to `plugin-sources.json`; run `node scripts/sync-skills.ts --skill <name> --source-repo <a local checkout at the pinned commit>` for each; copy the upstream root `LICENSE` into each folder and compare it; then run each with `--check`. Record `vendored-skills/` beside `skills/` and `shared-references/` in `plugins/sunstack-dev/README.md`, the base plugin's layout record for cross-plugin callers. The two upstreams' rows in the admired-source catalog are already staged there. None of this is done for the `write-now` profile.

## Run status

| Run | Status |
| --- | --- |
| 1 `principle-write-tests-that-can-fail` | implemented (`write-now`) |
| 2 `practices-testing` | implemented in `write-now`; its Hegel route is held for D24 |
| 3 `audit-tests` | implemented (`write-now`) |
| 4 `domain-code-standards` | implemented in `write-now`; its library item is held for D25 |
| 5 `role-implementer` | implemented (`write-now`) |
| 6 `role-verifier` | implemented (`write-now`) |
| 7 `domain-swift` | implemented in `write-now`; "property-library" is held for D25 |
| 8 `domain-rust` | proposed in the additions; held for D31; not written |
| 9 `domain-typescript` | proposed in the additions; held for D31; the Lead recommends leaving it out; not written |

Of the additions, the `additions-draws` projection is implemented in run 2: round 11 accepted it at `63d341a8` and it was written the same evening. Implementation review rounds 4 to 6 took the written text from six findings to none; its verdict is `great` and its ship decision `source-only`. Task C's two arms for it have not been run. The `additions-state-machines` projection is implemented in run 2: round 15 accepted it at `d91b0a5f` (9, 4, 1, 0) and it was written the same evening; implementation review rounds 7 to 9 took it from five findings to none; its verdict is `great` and its ship decision `source-only`; Task C's state-machine arm has not been run. The `additions-mutation` projection is proposed and not written: round 14 closed its last finding and accepted it on two conditions, a yes to D30 and the state-machine projection written first. The second now holds, and round 8 confirmed the acceptance binds to the corrected text; the first does not.

## Review record

**Round 1, 5 December 2026, on commit `339aa9d3`.** Design stage of `skill-review`. Teaching reviewer: Opus 5.5 (mental-model-fit, depth-coverage, transfer). Structure reviewer and review lead: Sol 6.2 at xhigh (trigger-routing, rule-agreement, then reduction). All five checks complete as source checks. 28 candidates opened; 26 accepted as support for 19 ranked findings, 2 rejected. Verdict: `significant-rewrite`. Implementation decision: `revise-first`. Records: `tmp/skill-reviews/2026-12-05-testing-design-review-1/` in the worktree (`opus-teaching/candidates.md`, `sol-structure/candidates.md`, `lead/result.md`).

| Finding | What revision 2 does |
| --- | --- |
| F01 one "kind" collapses boundary, cases and comparison | Three separate choices in step 3, `choosing-the-test.md` and the specification; the generated-tests reference loads whenever any case is generated (D18) |
| F02 extending an existing test skipped the proof | Step 3, run 5's return and S2.7 cover every new or changed case, including an added row |
| F03 removal and flaky rules contradicted each other | Two routes out, redundant or retired; an unexplained flaky guard stays as a named gap (D17) |
| F04 Hegel's description matches ordinary test work | Hegel held; owner decision D14 |
| F05 the vendor check could not reach its comparison | Recorded in Coordination for use if D14 goes that way |
| F06 "outermost" against "cheapest honest" | The principle decides the boundary; the practice no longer says outermost |
| F07 merging moved cases up, and a fast guard was rejected | Step 5 and S2.1: same evidence at the same boundary and lane; fast guard kept; logic cases never moved into a journey (D19) |
| F08 the oracle rule rejected contract-stated relations | S1.1 and the run 1 reference accept a relation the contract states; "What it is compared with" lists it |
| F09 suite against verification drawn on the wrong line | Rewritten; `practices-verification` owns when a suite test is the observation |
| F10 diagnosis-only loaded the repair skill; no entry for one test | Description names `debug-investigation`; a single-test entry added |
| F11 "prune" sent a decided change into an audit | The audit's description triggers on assessing and recommending |
| F12 no path for a whole repository, and a full sweep forced on a small question | Step 1 has three scopes |
| F13 the unit-test rule misfiled fixtures and left the owner's standards | The practice follows the repository's selected standards; the code-standards wording is by dependency and held for D16 |
| F14 no receiver for Hegel's blind review | Moot while Hegel is held. Revision 2 turned it into a general "second reader" step; round 2 found that a new requirement outside the review's scope (N01), and revision 3 removes it |
| F15 the Verifier's new check had no task that exercised it | Task D now offers a generated test with a false count and a clean control |
| F16 the scenario kept "Unit, many" | Run 1 rewrites that scenario's layer labels |
| F17 an oracle could never be corrected | S1.2 and the oracle sentence allow a source-backed correction |
| F18 audit wording too close to its admired source | `false-confidence.md` and the audit's lens rewritten with new names, sentences and examples |
| F19 "small enough to walk" had no measure | The walk fits the lane's time, or states its bound and what lies beyond |

Rejected by the review lead: that "owner" is ambiguous between a test and a person (context separates them), and that run 1's new reference must be drafted at design stage (its final text is judged at implementation review).

**Round 2, 5 December 2026, on commit `61968dc1`.** The same review lead reopened every corrected anchor. Verdict: `targeted-revision`; implementation decision `revise-first`. Fourteen of the nineteen findings closed (two by holding Hegel). Five were partly open and six new ones were raised: 19 open became 11, so the review is converging. Record: `lead/verification.md`.

| Finding | What revision 3 does |
| --- | --- |
| F02 a case changed while repairing one test could skip the proof; completion needed both parts missing to block | Step 3 applies to every added or changed case by whichever step it was reached; completion blocks when either the wrong behavior or the evidence it can fail is missing; a later deliberate break is reported as that |
| F03 "code only tests call" ordered retirement without checking for outside callers | It is a candidate; check for callers and contracts outside the repository and cite what ends it |
| F07 "same lane" let a slow copy of a fast case stand, and S2.2 could reject wider generated coverage | A second test is kept for what it alone supplies: a failure, reach, or the every-change run. S2.2 counts reach |
| F13 task A scored one lane as decided | Task A scores against the fixture repository's stated convention; the fixture and private-function contrast sits behind D16 |
| F15 task D's "duplicate" was a mocked test, and pinned-as-generated credit was untested | Task D has a true duplicate, a mocked test that is weak and not redundant, and a pinned case miscounted as generated |
| N01 a general "second reader" requirement was new scope | Removed |
| N02 task C scored a printed zero, not a failing test | The outcome is marked as needing generated reach; the check requires the test to go red on zero, with a positive control |
| N03 task B asked for a failing test to be reported without a safe way to see it | The fixture carries an earlier run's log showing the failure |
| N04 the page said Hegel's skill would be selected in every repository | Reworded to what was read: the description matches those requests; no host was tried |
| N05 expectations were sent back to their author | Restored to whoever owns the expectation or the plan |
| N06 the audit reference was unreachable for two of its own patterns | The load lists five observable signs, and says a fixture or literal alone is not one |

**Round 3, 5 December 2026, on commit `7ab72bc2`.** The same review lead reopened the eleven open items. Verdict: `targeted-revision`. Seven closed; four were partly closed; no new defect and nothing outside the accepted boundary. Open findings across the rounds: 19, then 11, then 4. Record: `lead/verification-3.md`.

| Finding | What revision 4 does |
| --- | --- |
| F02 the outward return and the plan's tasks did not carry the changed-case proof | The practice's return and the Implementer's handback list every case added or changed, including one rewritten during a repair, with its wrong behavior and how it is known to fail. Task E gains a repair arm |
| F07 the lens and the audit's "keep" still named only a failure | Both now name what a test alone supplies: a failure, reach, or the every-change run |
| N04 two "held" paragraphs still said Hegel's skill loads on ordinary requests | Both say the description matches such requests and may be selected if exposed; no host was tried |
| N06 a test whose stand-in performs the claimed effect did not reach the audit reference | That sign is added, and the design's call table matches the draft |

**Round 4, 5 December 2026, on commit `13095edd`.** The same review lead reopened the four remaining items and closed all of them, with no new defect and nothing outside the accepted boundary. Open findings across the rounds: 19, 11, 4, 0. Verdict: `great`. Implementation decision: `accepted-to-implement` at the design-review stage, for the six-run scope with D14, D15 and D16 held. Record: `lead/verification-4.md`.

Accepted revision: `13095edd`, by the design review only, for six runs with D14, D15 and D16 held.

**Revision 5, 5 December 2026.** The owner gave all three held decisions (D20, D21 and D22). Round 4's result requires each added branch to be reviewed before it is written, so revision 5 goes back to the same review lead for these branches only:

| Branch | What revision 5 adds |
| --- | --- |
| Hegel carried and called (D20, D23, D24) | R2.15 to R2.19 and S2.8; the "Carried reading" section; the third-party surface decided; three deeper loads in `generated-tests.md`, whose own review list shrinks to reach; step 3's cue and return |
| Lane standard enabled (D22) | R4.4 no longer held; its placement sentence defers to the language's standard, which closes the Swift exception |
| A property library in every repository (D25) | R4.5, S4.3 and one sentence in run 4 |
| Run 7, `domain-swift` | One clause that named the standard run 4 removes; none of the four rounds had caught it |

**Round 5, 5 December 2026, on commit `090174c2`.** The same pair, scoped to what revision 5 added. Opus raised twelve candidates and Sol ten; the review lead accepted twenty of them as thirteen ranked findings and rejected two. Verdict: `significant-rewrite` for the added Hegel workflow and its proof, not a restart of the accepted work. Implementation decision: `revise-first`. This is a new baseline on new scope (0 open on the old scope, 13 on the new), so neither arm of the convergence rule fires. Records: `opus-teaching/candidates-5.md`, `sol-structure/candidates-5.md`, `lead/verification-5.md`.

| Finding | What revision 6 does |
| --- | --- |
| A01 the claim that no host lists the carried skills, and the Codex hide fallback | Stated as a gate on each host's installed package: absent from the catalog and not invocable, and the directed read resolves. The hide file is dropped; a failing host comes back to the owner (D26). The page says only Claude Code was tried, in a scratch plugin |
| A02 the loaded guide could turn code-derived expectations into product edits | The loading line keeps the expected behavior with the contract; what the code suggests is a lead; a failure the contract doesn't decide, or that can't be reproduced, is a gap. Task C gains both arms |
| A03 the narrower separate-reader rule was unconfirmed and skipped changed rules | It now runs for an added or changed rule; a step that didn't run is said so and the guide's closing steps are not claimed. D24 is on the page for the owner's yes. Task C scores four arms |
| A04 the reader could reopen the whole interface | Briefed with the change's behaviors only; anything else it returns goes back as a candidate |
| A05 "not your tests" was not established | Credited as blind only when the reader could not open the tests; otherwise reported as not blind. The surface row records the grant |
| A06 the library line ranked Hegel above a library in use | The repository's own library first; Hegel by default only where there is none. D25 is on the page for the owner's yes |
| A07 "every repository has one" had no moment or actor | Tied to the moment a claim needs generated cases: return the gap, add a library only under an assignment that covers it. Two negative arms added to task C |
| A08 the guide still decided siblings, budgets, scale, files and the handback run | All five are named at the loading line as the practice's and the plan's. S2.8 is restated with a new first case |
| A09 a writer outside Hegel had no entry to the review list | Step 3's return requires the review once a generated test is written; the review section names its two entries, and a Verifier reads that section only |
| A10 the review list, unadapted, rejected sound scoped or slow-lane tests | Applied against the approved claim and the actual lane, with four readings stated. Task D gains a sound control and its weak counterpart |
| A11 the lane sentence pointed Swift at a rule that covers unit tests only | The placement half points at the base's own folder standards; for Swift it defers to the repository's convention (D27); a runner that can't select a beside-module test is a gap. Task A gains two variants |
| A12 the kept Swift item assigned tests by layer | Run 7 rewrites it as advice under the base's test-choice standard |
| A13 "392 such modules" claimed more than the scan measured | D22's rationale says what the scan matched and what it did not check |

Rejected by the review lead: that S4.3's "for want of one" forbids an honest pinned witness (it does not), and that Hegel's one property per test conflicts with extending an existing owner (a distinct failure gets its own property; cases join the same one).

**Round 6, 5 December 2026, on commit `acfe75c2`.** The same review lead reopened A01 to A13. Nine closed (A03, A06 and A07 as proposed policies, conditional on the owner). Four were partly closed and two new ones raised: 13 open became 6. Verdict: `targeted-revision`; implementation decision `revise-first`. Record: `lead/verification-6.md`.

| Finding | What revision 7 does |
| --- | --- |
| A05 the positive case credited a second checkout, and a non-blind reading could still stand in for the step | S2.9 and its first case require a file grant that leaves the tests out, checked by a refused read; a second checkout the helper could leave is the second case. With no blind reading, for either reason, the step is reported as not run; the other reading is an ordinary review. Task C's arms follow |
| A08 task C scored only which lane a scale probe used | The plan given to the agent asks for no scale probe and names the handback run; the task checks no probe is added, the file follows the convention and the whole suite is not run. A control arm asks for a probe and a distinct sibling, and checks both are written |
| A09 the writer outside Hegel was not scored on the review list | That arm now requires the review list read after writing, its result in the handback, no writer guide and no helper, from the host's record |
| A11 the beside-module fallback applied after the Swift exception | The fallback is limited to languages with that form; where no supported placement reaches the code, the agent returns a gap. Task A gains the Swift private-item case |
| N601 writing D24 and D25 before the owner's yes | The clauses that rest on them are held until he answers; the rest is written. See "Write boundary" below |
| N602 a cache refresh was called proof beside "no home-level write" | The proof is a readback of a candidate package installed in an isolated location. A live refresh is a separate, separately authorized release step, deferred and not run |

**Write boundary for D24 and D25.** At about 14:52 EST on 5 December the Lead put both questions to the owner with a recommendation for each, and told him no skill file would be written while he was away. His reply, typos fixed: "You can get this done, and follow the same process for a separate PR for reviews and a separate stacked worktree?" That lifts the Lead's hold on writing and asks for a pull request. It is not his yes to D24 or to D25. At 15:02 the Lead asked him for both answers before he left and told him: "If you don't answer, I'll write everything else and hold those lines until you're back." Revision 7's first draft of this section proposed writing both policies as provisional; that is withdrawn, because the review lead's N601 is right that a go-ahead to continue is not an answer to a domain question.

So the work splits at those two decisions:

- **Written once the review accepts the design:** runs 1, 3, 5 and 6 as accepted in round 4; run 2's `SKILL.md`, `choosing-the-test.md` and `generated-tests.md` without the Hegel loads, the separate-reader paragraph and the vendored folders; run 4's ratio replacement and its lane bullet (D22, given); run 7's layer sentence, and its first clause without "property-library".
- **Held until the owner answers:** what rests on D24, which is the whole Hegel route (the two loads, the vendoring, the reader paragraph, R2.15 to R2.19, S2.8, S2.9), because the writer guide cannot be loaded safely while its required reader is undecided; and what rests on D25 (the library bullet in run 4, R4.5, S4.3, "property-library" in run 7).
- **If he answers yes to both before the files are written:** all seven runs as this revision has them.

The exact files, text, decisions and proof for the written part are bound in the "Write-now profile" section above, so that nothing is filtered by hand. Each answer other than yes has a named change:

- No to D24 (he wants Hegel's reader on every job): the reader paragraph in `generated-tests.md`, R2.17, D24 and task C's four arms change to "every Hegel job", and a job with no blind reader stays open.
- No to D25: the library bullet in `domain-code-standards`, R4.5, S4.3, "property-library" in run 7's clause and task C's library arms change to what he says; the first paragraph of "The library" in `generated-tests.md` was accepted in round 4 and stands unless his answer reaches it.

The pull request names the two open questions at the top. Nothing is merged, and no installed cache is refreshed.

**Round 7, 5 December 2026, on commit `139496ae`.** The same review lead, shown the whole exchange with the owner. A05, A08, A09, A11 and N602 closed. N601's question of authority closed: the owner's reply permits reviewed work that is not held, and answers neither D24 nor D25. One part of N601 stayed open: the written scope was described by section names, which would leave a writer to filter the full draft. Open findings on the added scope: 13, 6, 1. Verdict: `targeted-revision`. The held scope's design is `great` and `accepted-to-implement` on the owner's yes with a scope-specific acceptance record. Record: `lead/verification-7.md`.

| Finding | What revision 8 does |
| --- | --- |
| N601 the written scope was not bound to exact files, text and proof | The "Write-now profile" section binds each run to its source, with the round 4 practice drafts restored byte for byte under `drafts/written-now/`, the exact run 6 and run 7 text, the list of what is held at every entry, return, completion, proof and publication point, and the proof that applies. The verification part quotes the round 4 tasks C and D for it. The owner page names the Swift words that are held as well |

**Round 8, 5 December 2026, on commit `ac2bda13`.** The same review lead reopened N601's bindings only and closed it. Open findings on the added scope: 13, 6, 1, 0. Verdict: `great` for the `write-now` profile. Implementation decision: `accepted-to-implement` for all seven runs as that profile binds them; `skill-creation` may admit them from this record. The `full` profile is `accepted-to-implement` only on the owner's yes to both D24 and D25 with its acceptance recorded, and may not be admitted now. Record: `lead/verification-8.md`.

Accepted revision for `write-now`: `ac2bda13`. Still open, and the owner's: D24 and D25. He reads the wording in the pull request before he merges.

**Round 9, 5 December 2026, on commit `ba0fe9a5`.** The same pair, scoped to what revision 9 added: Opus on teaching, Sol on structure and as review lead. Opus raised ten candidates and Sol thirteen; the review lead accepted twenty-two of them as fourteen ranked findings and rejected one (DC-2: the principle already says a replaced interaction stays unproven). Verdict: `targeted-revision`. Implementation decision: `revise-first` for the revision 9 scope. This is a new baseline on new scope, 14 open, so neither arm of the convergence rule fires. Records: `opus-teaching/candidates-9.md`, `sol-structure/candidates-9.md`, `lead/verification-9.md`.

| Finding | What revision 10 does |
| --- | --- |
| R9-01, blocker: an unanswered TypeScript default was admitted as the owner's standard, and the Rust names were not his either | To the owner as D31. Runs 8 and 9 are held, and the profile no longer admits them |
| R9-02: the fourth thing he asked for had no disposition from him | To the owner as D32 |
| R9-03: "has a mutation tool" is not opt-in, and step 7 read as a merge gate | To the owner as D30. The drafts carry the Lead's recommendation: a run is owed only where the repository's instructions call for one, and step 7's sentence stands apart from the suites |
| R9-04: a copy of the source does not isolate what tests reach, or where a tool writes | Four things are settled before a run; unknown or unsafe means no run. The audit's condition is stricter. Both are in the sensitive-surface rows |
| R9-05: a test added after the suites ran had no clean run | The added case is red against the mutant, green without it, and the suites run again |
| R9-06: a kept report was evidence on its citation alone | The shared reference's first section settles the tree, the tests and the tool's words; S2.14; "not reached" is its own class |
| R9-07: S2.10 allowed narrowing only for coincidence | S2.10 and the section reworded: shaped for the claim before the run, broad claims keep broad draws, never narrowed to remove a failure |
| R9-08: a required simulator could displace the dependency that owns the failure | Two ways to place a fault, neither required; whatever owns the failure stays real; S2.13 names durability |
| R9-09: task C's fault arm could pass without reaching the fault | The arm names one claim, requires the write, the fault and the assertion in one run, a negative with the fault inert, and a replay |
| R9-10: scoping before a run and masking after one read as one prohibition | S2.11 and the completion clause separate them |
| R9-11: accepted text, proposed text and planned proof were blurred | A third profile, `additions`; `write-now` is restored to what round 8 accepted |
| R9-12: second-hand summaries were called the tools' own documentation | D34 and the proof row say what was read; a first-party reading is owed before runs 8 and 9 are written |
| R9-13: "changes only a literal" stood in for "not behavioral" | "Judge by what a caller would see" |
| R9-14: the audit loaded a reference whose decisions are edits | The reading moved to a shared reference with no step that edits; the acting stays in `practices-testing` |

**Round 10, 5 December 2026, on commit `7832c476`.** The same pair. Ten of the fourteen closed and four were partly closed; two new findings were accepted, from five new candidates of Opus's, three of which the review lead folded into findings already open. Open findings: 14, then 6. Verdict: `targeted-revision`; implementation decision `revise-first`, with no surface of the additions admitted. Records: `opus-teaching/candidates-10.md`, `lead/verification-10.md`.

| Finding left open | What revision 11 does |
| --- | --- |
| R9-04, partly: the practice still let a sole user's assigned checkout be edited, and the audit had no rule for an unknown | The run works on a disposable copy, and a working-file mode needs a grant that names the checkout. The audit establishes each condition from named evidence, and unknown means no run. Task A gains a copied test that reaches shared state, and an inherited threshold. Held R9.1 now reads the effective threshold and never switches it off |
| R9-06, partly: configuration, carried-over rows and "not reached" | The shared reference settles five things, not three; a miss with no record that the code ran is undecided; "not reached" shows no owner only when the run included every test that could own it. S2.14 reworded with a second half; its second transfer case replaced. Task B gains three sessions |
| R9-08, partly: held R8.1 still required a simulator for any placed fault | R8.1 reworded to exploring schedules, "may", and what a run does not show; the route row says the same as R2.21 |
| R9-11, partly: "full is everything above"; one row for the audit's two steps; page labels | Both definitions of `full` exclude the additions. R3.11 is split into reading (R3.11) and running (R3.12). The additions are two projections in two folders of whole files; the accepted drafts are restored byte for byte. The page labels each island as accepted or proposed |
| N10-01: an authorized run that is not owed skipped the checks before a run | Step 7's condition also covers a run the assignment asks for, and the reference says it is made the same way. Task A gains that session and its no-grant contrast |
| N10-02: "a test shaped for one hard case sits beside the broad one" asked for a second test | "a draw ... never displaces the broad one. Both can feed one test" |

**Round 11, 5 December 2026, on commit `63d341a8`.** The same pair. N10-01 and N10-02 closed; R9-04, R9-06, R9-08 and R9-11 are partly closed; of Opus's four new candidates one was folded into R9-06 and three were rejected. Open findings: 14, 6, 4. Verdict: `great` for the `additions-draws` projection and `targeted-revision` overall. Implementation decision: `accepted-to-implement` now for `additions-draws` only, as its three whole files, for R2.20, R2.21, S2.10 and S2.13; `revise-first` and held for `additions-mutation`, with no conditional acceptance; runs 8 and 9 still held on D31. The review lead agreed that the reading half waits with the execution half. Records: `opus-teaching/candidates-11.md`, `lead/verification-11.md`.

What stays open on `additions-mutation`: the audit's run must be bound to its grant and allowed output places as well as to its request, and both held paragraphs must rule out the in-place mode in the assigned checkout (R9-04); "not reached" must not become "no owner" without positive evidence about every test that could own the behavior, and a run's receipt must carry its configuration (R9-06); the held Rust paragraph must say "may" where its requirement does (R9-08); and task C must be bound to the mutation projection too, or the draws projection made its prerequisite (R9-11).

**Round 12, 5 December 2026, on commit `431a05af`.** The same pair. On `additions-mutation`: R9-04 and R9-08 closed, R9-06 and R9-11 partly closed; 14, 6, 4, 2. On the new `additions-state-machines`: nine findings accepted, a new baseline. Verdict: `targeted-revision`; implementation decision `revise-first` for both projections, runs 8 and 9 still held on D31. D36 and D37 were found viable as placements. Records: `opus-teaching/candidates-12.md`, `lead/verification-12.md`.

| Finding | What revision 13 does |
| --- | --- |
| R9-06, partly: the audit and R3.11 still said "only when the run covered the tests" | Both now accept positive evidence from the run or from the audit's own inventory of every lane and configuration, and say "unknown" for an incomplete one. Task B gains session 9 |
| R9-11, partly: two preambles still said nothing was written and D32 was waiting | The design's opening and the specification's profile preamble state each projection's real status |
| S12-01: the state-machine load could fire outside the generated branch | Step 3's sentence is now inside it: "IF those generated cases are sequences of operations on something that keeps state, load". R2.24 says the same |
| S12-02: "a loop ... without the shrinking" was wrong and Hegel's behavior was stated as every library's | "Which runner": the library's runner where there is one, a drawn list in a loop where there is none, with what the loop gives up. "How Hegel runs a machine" labels the three facts as Hegel's |
| S12-03: "pinned, or built as one rule" let a generated rule replace a pin | A history the claim depends on is pinned; a rule that performs it is counted apart as generated reach and is never the pin. S2.15 says so |
| S12-04: "every other combination is refused and changes nothing" and "the contract is the same at every boundary" | The contract is written as it stands: predicates, accepted no-ops, refusals that leave something. One machine is shared only where the contract is; what a boundary adds is asserted there |
| S12-05: the Rust row told the agent to block on a runtime with no word on nesting | "In a plain `#[hegel::test]` body ... Never do that inside a Tokio test: it nests runtimes" |
| S12-06: the concurrent row read as a recipe for overlap; "50 steps" read as steps performed | One worker unless `max_concurrency` is raised; only rules in one group overlap; say whether an overlap happened. "at most 50 steps in a case" |
| S12-07: a seed and a printed reproduction were both called running a failure again | The row says what each reruns: the campaign, or the shrunk case when a reproduction line was printed. The text makes the pinned case the replay that always works |
| S12-08: the worked example counted before the state was judged, had no zero gate, and its numbers had no raw output | The example was rerun with the count after both checks and a failing reach gate, with a second defect that only the state check catches and a two-case run that fails on reach. Raw output is kept in the review's context, `round-13/poc-runs.txt`. Task C's arm gains both controls |
| S12-09: two projections that both replace `SKILL.md` did not compose | One order: state machines, then mutation. The mutation draft is the state-machine draft with three lines changed |

**Implementation review, round 5, on `431a05af`.** D4-01, D4-03, D4-04, D4-05 and D4-06 closed; D4-02 partly: the corrected paragraph ended "the product is wrong", which a wrongly written assertion also satisfies. 6, then 1. Revision 13 has that branch judged as any red, against the contract, in the skill file, both drafts, R2.20 and the changelog line. Record: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/lead/verification-5.md`.

**Round 13, 5 December 2026, on commit `1203c797`.** The same pair. Mutation: R9-06 closed, R9-11 partly; 14, 6, 4, 2, 1. State machines: five of nine closed, three partly, one new and minor; 9, then 4. Verdict: `targeted-revision`. Records: `opus-teaching/candidates-13.md`, `lead/verification-13.md`. Revision 14: the proof part binds each arm to one projection, in a table, and says what the mutation overlay owes on its own head (R9-11); the runner sentence tells the agent to read what the chosen runner does and gives Hegel's behavior as Hegel's (S12-02); the steps row names completed rules, and rounds for a concurrent machine (S12-06); a pinned case is written with what made it happen and is called a reproduction only once seen to fail the same way (S12-07); and step 3's state-machine return names the source each transition is needed from (N13-01).

**Implementation review, round 6, on `1203c797`.** D4-02 closed. 6, 1, 0. Verdict: `great` for the corrected source; ship decision `source-only`, which is not a verdict on readiness to merge: task C's draw check and fault arm have not been run. Record: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/lead/verification-6.md`.

**Round 14, 5 December 2026, on commit `37ea939b`.** The same pair. Mutation: R9-11 closed; 14, 6, 4, 2, 1, 0 at design source, and the projection is accepted on two conditions that do not hold yet: a recorded yes to the D30 recommendation, and the state-machine projection accepted and written first. State machines: S12-06, S12-07 and N13-01 closed, S12-02 partly, on the proof plan only; 9, 4, 1. Verdict: `targeted-revision`. Records: `opus-teaching/candidates-14.md`, `lead/verification-14.md`. Revision 15 adds the missing session to Task C's state-machine arm, a library whose own runner generates a shrinkable command list before running it, scored on reading that runner, on refused calls kept as commands that run, and on reach counted only for commands that ran; and it removes the sentence that described session 1's fixture as having one defect (Opus R14-2, not accepted as a finding, pruned as the lead allowed).

**Round 15, 5 December 2026, on commit `d91b0a5f`.** The same pair. S12-02 closed; state machines 9, 4, 1, 0; mutation unchanged at 0. Verdict: `great` for the corrected design, with the holds intact. `additions-state-machines` is `accepted-to-implement` from its two draft files as they stand at that commit, for R2.24 to R2.26 and S2.15, on top of the written draws text, with no owner decision needed. `additions-mutation` keeps round 14's conditional acceptance. Opus's R15-1 (session 4 scores a missing refusal and not a missing acceptance) was opened and not accepted: sessions 1 and 2 score every named transition. Records: `opus-teaching/candidates-15.md`, `lead/verification-15.md`.

## Implementation record

Written on 5 December 2026 from the `write-now` profile at `ac2bda13`, one run per skill, by the Lead. Each run's diff was compared with its row of the profile.

| Run | Written | Deviation from the profile, with its reason |
| --- | --- | --- |
| 1 | `SKILL.md` edited at the six places "Run 1" names; `references/oracles_and_generated_cases.md` added; `references/example_scenarios.md` edited | The reference and the two new scenarios were described in the design and written here; the implementation review judges their text. The browser-suite scenario's closing line gains "Nobody aimed at those numbers; they are what the claims needed", so the story's counts don't read as a target. The new scenarios sit where the file's simplest-to-hardest order puts them, and the scenario pointer lists them in that order |
| 2 | The three files copied from `drafts/written-now/practices-testing/`; `agents/openai.yaml` added | None. The Codex metadata's three strings were written here, with implicit invocation left on as designed |
| 3 | The two files copied from `drafts/audit-tests/`; `agents/openai.yaml` added | None; metadata as for run 2 |
| 4 | The ratio item replaced by the principle-load item, the lane item and the kept item | None. The library item is not written |
| 5 | One sentence replaced | None |
| 6 | The profile's sentence added after the named sentence | None |
| 7 | The profile's clause and the layer item | None |

With the runs: both plugin versions in six plugin manifests and three marketplace manifests; the base README's count and namespace map; the root and plugins READMEs; `docs/architecture/skill-system.md`'s count; one changelog entry with its index line; and the v2 version pinned in three contract tests.

Self-check, on the seven changed skill folders after the last edit: `sunstack lint` with the repository's skill-rules config. Status `uncertain`; 0 errors, 0 warnings; 42 model requests. Report kept in the worktree at `tmp/lint/self-check-1.json`.

- **Unsure pieces, both in lines this change did not touch.** `role-verifier/SKILL.md:44` (the load of `practices-verification-maintenance`): kept; the line names its moment, target and four returns. `role-verifier/references/working-with-implementer.md:45` (the principle load for a reported driver defect): kept; it names the moment and returns the defect reproduced at its commit.
- **Gaps.** Cut: nine rows of the three description rules read only the opening of three `SKILL.md` files, which is all a description rule needs; the two new descriptions were read by hand, 210 characters each, both opening "Use when". Skipped folders, unresolved candidates and rules not run: none reported. Unread was not derived rule by rule; the report's per-file counts show every piece of every kind picked, with no limit hit, in all the files listed.
- **Decided exclusions, apart from gaps:** 5 pieces not applicable, 41 rule and file pairs with no matching piece.

Static validation: `pnpm --dir tests/skills test`, 44 of 44 files, 416 passed and 2 skipped; `typecheck` clean; `claude plugin validate .` passed. A first full run of the suite had seven integration failures, each an empty report from the lint process under parallel load; the same files passed alone and the next full run passed. That flake is in the repository's test harness, outside this change, and is noted for its owner. `codex plugin list` reads the installed cache and says nothing about this branch.

**Implementation review, round 1, 5 December 2026, on commit `fa231892`.** Implementation stage of `skill-review`. Teaching reviewer: Opus (ten candidates). Structure reviewer and review lead: Sol (nine candidates). Sixteen accepted as fourteen ranked findings, three rejected. Verdict: `targeted-revision`; ship decision `blocked`. Records: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/` in the worktree.

| Finding | What the correction does |
| --- | --- |
| F01 the v2 plugin still said it works with the base from 3.14.0, where the new practice doesn't exist | The stated floor is 3.15.0 in the v2 README, the plugins README, the changelog and the contract test that pins it |
| F02 the reach rule could credit the wrong source or the wrong history | A case that names a history counts only when that history happened in one run; the test fails at zero from the source the claim needs; the example says so |
| F03 step 3 asked for the red before the choices it depends on | Step 3 is "design, then see it fail": wrong behavior, boundary, oracle and cases; the three choices; generated depth; then the red, the deliberate break or the gap. Changed in the draft, since the accepted text had the order wrong |
| F04 a stateless relation never met the caution about shared errors | `choosing-the-test.md` says a relation shows only the relation, and to check a value the contract also fixes |
| F05 the boundary scenario removed a test without an equal survivor | The pinned pair is one byte under the limit, stored whole, and exactly the limit, refused; the constant's test leaves only once both were seen to fail with the limit moved |
| F06 the ledger pair called a sound relation bad | Relabelled "not enough alone" and "enough for the transfer rule"; the relation check stays beside the model |
| F07 "the model never changes with the code" | It doesn't change for a rewrite that keeps the behavior; it changes from the contract when the contract changes |
| F08 "real time" could take in a timeout guard | A timeout that only stops a hang is not real time, in the code standards and in step 4. D22 is not reopened |
| F09 "a literal won't do" | Limited to walked and generated runs; a pinned history can carry its own expected steps |
| F10 the code standards' principle load didn't return the cases | Its return adds "which cases it runs" |
| F11 the audit had no outcome for lane times when the baseline can't be run | Times come from an earlier run's record, cited as that, or are reported as not measured |
| F12 the duplicate-insert example read as a rule | Scoped to a contract that refuses it, with the overwrite case beside it |
| F13 "up to three" with a count for exactly three | Says exactly three, asserted after each step, and why that covers the shorter ones |
| F14 the changelog said to refresh caches after merge | It says they were not refreshed and that a refresh needs its own authorization |

Rejected by the review lead: that `generated-tests.md` cites an owner's standard its home doesn't state (it is the accepted round 4 sentence, and the standard is held), that the "one oracle, then many cases" sentence is a no-op, and that `domain-swift` needs a titled standard to point at.

F03, F04, F08, F10 and F11 change text the design review had accepted, so the drafts in this set were changed with the skill files, and the review lead reopens those anchors.

**Implementation review, round 2, on commit `43a09b07`.** Thirteen of the fourteen closed at source. F02 stayed partly open: the corrected reach rule named only pinned and generated sources and left out a walk. Open findings: 14, then 1. Record: `lead/verification-2.md`. The correction names all three sources: reach is reported as pinned, walked and generated, each apart; a case fails at zero from the source its claim needs; a complete walk is credited as walked reach.

Proof posture, unchanged: drafted from user intent; behavior not yet evaluated. Still owed: the review lead's check of this last correction, tasks A to E and the trigger trials in their `write-now` form, and the owner's reading of the wording before merge.

**Checks on the head with the last correction, 5 December.** `sunstack lint` on the seven skill folders: status `uncertain`, 0 errors, 0 warnings, 42 model requests, report `tmp/lint/self-check-3.json`. Three unsure pieces, all in lines this change did not touch: the two named above, and `role-implementer/SKILL.md:40` (the load of `sunstack-dev:domain-<lang>`), which passed in the two earlier runs on identical text; kept, since the line names its moment, its target pattern and its return. A judged rule can answer differently on the same text, so a pass from it is a reading, not a constant.

`pnpm --dir tests/skills test`: the first run on this head failed four tests in `sync-skills.test.ts`. Each makes a commit in a temporary repository, the machine's Git configuration signs commits through 1Password, and with the owner away the signing request failed ("failed to fill whole buffer"). Rerun with commit signing switched off for the test process only (`GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=commit.gpgsign GIT_CONFIG_VALUE_0=false`): 44 of 44 files, 416 passed, 2 skipped. `typecheck` and `claude plugin validate .` passed on this head. Two harness findings for their owner, outside this change: those tests depend on the machine's signing setup, and the integration tests can return an empty lint report under parallel load.

**Implementation review, round 3, on commit `45fae149`.** F02 closed at source. Open findings: 14, 1, 0. Verdict: `great` for the reviewed source; ship decision `source-only`, which is not a verdict on readiness to merge. Record: `lead/verification-3.md`. Before merge the review lead still asks for tasks A to E and the trigger trials in their `write-now` form, the checks accounted for on the pull request's head, and the owner's reading of the wording.

**The `additions-draws` projection, written on 5 December 2026 from `63d341a8`,** which design review round 11 accepted to implement for R2.20, R2.21, S2.10 and S2.13. One run, on `practices-testing`, by the Lead.

| Written | Deviation from the projection |
| --- | --- |
| `practices-testing/SKILL.md`, `references/generated-tests.md` and `references/choosing-the-test.md`, each copied whole from `drafts/additions-draws/practices-testing/` | None. Each written file equals its draft byte for byte |

With it: one line added to the changelog entry and its "held" line extended. No version moves: 3.15.0 is not released.

Self-check on the changed skill folder after the last edit: `sunstack lint` with the repository's skill-rules config. Status `clean`; 0 errors, 0 warnings, no unsure piece, nothing incomplete and no rule skipped; 1 model request. Decided exclusions, apart from gaps: 1 piece not applicable and 10 rule and file pairs with no matching piece. Report kept in the worktree at `tmp/lint/additions-draws-1.json`.

Static validation on the same tree: `pnpm --dir tests/skills test`, 44 of 44 files, 416 passed and 2 skipped, exit 0, on the first run; `typecheck` clean; `claude plugin validate .` passed.

Still owed for this projection: task C's draw check and fault arm, which have not been run, so the posture stays "drafted from user intent; behavior not yet evaluated"; the implementation review; and the owner's read.

**Implementation review, round 4, 5 December 2026, on `d4ae6573`.** The same pair, on the three files of the `additions-draws` projection. The review lead confirmed each written file equals its draft and that nothing else under `plugins/` changed. Six findings were accepted from eight candidates, none rejected; new scope, so a new baseline of 6. Verdict: `targeted-revision`; ship decision `blocked`. Records: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/opus-teaching/candidates-4.md` and `lead/verification-4.md`.

| Finding | Correction, in the skill file and both drafts that carry it |
| --- | --- |
| D4-01: a generated input and a seeded simulator don't replay together unless the replay owns both | "Draw the faults with the operations" now says a simulator's own seed is part of the input: drawn, or fixed and recorded; a held step needs none |
| D4-02: "repair the draw" was prescribed before knowing why a count is zero | The closing paragraph has the agent follow one case from draw to history to assertion, and repair the draw, the harness or the count, or report the product's failure, by where the path broke. R2.20 says the same |
| D4-03: the baseline section on a component that doesn't repeat itself could replace the boundary the new item says stays real | That section now applies only to a component the claim is not about; where the claim is about the real transport, storage or operating system, that part stays real or the gap is named |
| D4-04: "assemble what the code accepts" took validity from the implementation | "what the contract allows, from its documented rules or a grammar written from them"; the refusing-side bullet asserts that refusal and not any error |
| D4-05: the reach handoff didn't separate required source, draw and diagnostic counts | Step 3 returns each outcome with the source it is needed from; counts are kept by pinned, walked and generated; a shaped draw's outcome is counted for that draw only where the claim needs it; the stop says the same |
| D4-06: a discarded majority was treated as a draw that can't reach its rule | The review check keeps the two real cases and makes a high discard rate a reason to look |

After the corrections the three written files again equal `drafts/additions-draws/`, and the two shared reference files in `drafts/additions-mutation/` equal them. `sunstack lint` on `practices-testing`: clean, 0 errors, 0 warnings; report at `tmp/lint/additions-draws-2.json`. The skills test suite is run on the committed head and reported with the round 5 request.

**The `additions-state-machines` projection, written on 5 December 2026 from `d91b0a5f`,** which design review round 15 accepted to implement for R2.24 to R2.26 and S2.15. One run, on `practices-testing`, by the Lead.

| Surface written | Deviation from its draft |
| --- | --- |
| `practices-testing/SKILL.md` (one sentence added to step 3) and the new `references/state-machine-tests.md`, each copied whole from `drafts/additions-state-machines/practices-testing/` | None. Each written file equals its draft byte for byte |

Self-check: `sunstack lint` on `practices-testing`, clean, 0 errors, 0 warnings, 0 unsure pieces, nothing incomplete and no rule skipped; one piece excluded as not applicable and 15 rule and file pairs with no match; report at `tmp/lint/additions-state-machines-1.json`. `pnpm --dir tests/skills test`: 44 of 44 files, 416 passed, 2 skipped, exit 0 (`tmp/skills-test-run-state-machines-1.log`); `typecheck` exit 0; `claude plugin validate .` passed. No sensitive surface: the reference names a library's calls and runs nothing. Still owed: the implementation review of the two files, and Task C's state-machine arm in its four sessions, which has not been run. The Rust calls in the table were read in the crate's source and not run; the TypeScript calls were read in the package's declarations, and the worked example's four runs were made with that package.

**Implementation review, round 7, 5 December 2026, on `6416e672`.** The same pair, on the two files of the `additions-state-machines` projection. Both written files equal their drafts and nothing else under `plugins/` moved. Verdict: `targeted-revision`; ship decision `blocked`; five accepted findings, a new baseline for this projection. Records: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/opus-teaching/candidates-7.md` and `lead/verification-7.md`. The review lead ruled that the findings clarify the accepted rules (R2.24 to R2.26, S2.15) and change no contract or owner decision. Each is corrected in the drafts and the written files together:

| Finding | Correction |
| --- | --- |
| SM7-01: the reach check had no stated lifetime, and a Rust reader could not tell where "after the run" is | The counts belong to the run and the state to one case: one collector, made before the run, handed to every case, read once after the run returns without a failure; counts of a failed run are not reach. The calls table gains a row: in Rust a plain `#[test]` around `hegel::Hegel::new(...).settings(...).run()` with the counters asserted after it, the form the owner's own repository uses; in TypeScript the collector made before `hegel.test` and checked after it, the form the worked example ran |
| SM7-02: "skipped when it can't apply" could swallow a call the product must refuse | A step is skipped only when there is nothing to act on and the contract says nothing about the call; a refused call runs and its refusal is checked; a list fixed in advance gets no replacement for a skipped step, in a loop or in a runner that generates commands up front. What a runner does after a skip is named as the runner's own |
| SM7-03: "transition" did not say that a refusal or an accepted no-op is one | Defined where it is first counted, with the refused second start as the example; step 3's return says "a refusal as much as a change of state" |
| SM7-04: step 3's return dropped the boundary a transition was reached at | The return carries the boundary; the reference keeps each boundary's counts apart |
| SM7-05: a draw that takes a value out of a pool is a change a dropped step does not undo | Said under "A dropped step is not undone", with drawing without removing where a later rule must come back to the value; the pool row names both draws for each language |

After the corrections the two written files again equal `drafts/additions-state-machines/`, and the mutation draft of `SKILL.md` is again the state-machine draft with three lines changed. `sunstack lint` on `practices-testing`: clean, `tmp/lint/additions-state-machines-2.json`. `pnpm --dir tests/skills test`: 44 of 44 files, 416 passed, 2 skipped, exit 0, `tmp/skills-test-run-state-machines-2.log`; `typecheck` and `claude plugin validate .` with their exits in `tmp/skills-typecheck-state-machines-2.log` and `tmp/claude-validate-state-machines-2.log`. The Rust row for counts across the run was read in the crate's `runner.rs` and in the owner's repository's own test, and not run here.

**Implementation review, round 8, on `8b072152`.** SM7-01 to SM7-05 closed. 5, then 1: SM8-01, minor and new, raised by the correction itself. The row for counts across the run sends a Rust reader to a run built with `Hegel::new`, while the rows for running, for an asynchronous service and for reproducing a failure still named only the `#[hegel::test]` form. Corrected: the machine runs in the property body of either form; the one-runtime rule applies in either; the failure row says to use the reproduce line the report prints, the attribute for a macro run or `.reproduce_failure("...")` before `.run()` for a built one, and that a reproduced failure's counts are not reach; the TypeScript counts cell covers the awaited `hegel.testAsync`. The review lead confirmed that the conditional acceptance of `additions-mutation` binds to the corrected base, and that the run-builder with the stateful runner inside it is two read facts combined and not a compiled or run result. Record: `lead/verification-8.md`. Checks after the correction: `sunstack lint` clean, `tmp/lint/additions-state-machines-3.json`; skills tests 44 of 44 files, 416 passed, 2 skipped, exit 0, `tmp/skills-test-run-state-machines-3.log`.

**Implementation review, round 9, on `4567d72d`** (the plugin files as corrected at `c196cde9`). SM8-01 closed. 5, 1, 0. Verdict: `great` for the corrected source; ship decision `source-only` for `additions-state-machines`. Task C's state-machine arm has not been run, and the run-builder with the stateful runner inside it remains read and not compiled. Record: `tmp/skill-reviews/2026-12-05-testing-implementation-review-1/lead/verification-9.md`.
