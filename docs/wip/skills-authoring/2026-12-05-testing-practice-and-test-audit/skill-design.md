# Skill design

Revision 9, 5 December 2026, evening. The owner asked for three additions from an article he pasted (D28). They add to runs 2 and 3 and add runs 8 and 9. The section "Revision 9 additions" holds their design, and nothing in them rests on D24 or D25. The design review has not read this revision. Before it: revision 8, 5 December 2026, after design review round 7, which closed five of the six open findings and accepted the held scope's design, conditional on the owner. The one finding left asked for the exact scope written before he answers; it is the "Write-now profile" section. Revision 4 stands accepted for its six runs. The review record at the end lists what changed and why.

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

Rows 2 and 3 are as revision 8 has them. What revision 9 adds to them is in "Revision 9 additions".

## Sensitive surfaces (decided before the text below was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 3 | shell commands: the audit runs the repository's own test commands and counts files | an agent running the audit | the repository under audit, whose test command may rewrite snapshots, write shared state or reach a live target | **allowed** for reading and counting. A baseline run is allowed only when the command leaves the tree unchanged; otherwise it is recorded as not run. The skill names no command of its own | none executable ships; task B includes a runner that rewrites a golden file |
| 2 | shell commands: the practice runs the repository's own test commands | an agent changing tests | the repository | **allowed**: commands are the repository's own, under the agent's existing grant | none executable ships |
| 2, 3, in revision 9 | shell commands: a mutation tool the repository already has | an agent changing tests, or auditing them | the repository, whose tool can edit the working files in one of its modes and writes a report | **allowed** only in a form that leaves the checkout as it was: on a copy of the tree, with the report outside the tree or where the repository already ignores it, under the repository's own instructions. Neither skill names a command | none executable ships; the mutation arms of tasks A and B |
| 8, 9 | tool options named in a standard | an agent working under the owner's standards | none | **allowed**: each paragraph names the option that keeps the checkout unchanged and rules out the in-place mode in a checkout someone is working in | each option checked in the tool's documentation |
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

## Revision 9 additions

Three additions the owner asked for on the evening of 5 December (D28), after an article he pasted (E25). Each lifts into the shared skills a practice that his main repository already states, in its own review file only (E26, E27). Their full text is in the drafts. Both `drafts/written-now/practices-testing/` and `drafts/practices-testing/` carry them, with `references/mutation-runs.md` new in each, and so does `drafts/audit-tests/SKILL.md`.

**Run 2, `references/generated-tests.md`: a new section, "Draw inputs that meet the rule",** between "State a rule worth breaking" and "Count what the run reached". It holds six shapes of draw and one closing rule. The reference already makes a test fail when a needed generated count is zero, and until now it did not say what to change when that happens. The section's last paragraph is that link: repair the draw, never the requirement. One check joins "Reviewing a generated test", for draws that can't meet the rule. The reference's opening and return name the new part, and so do step 3's content cue and return in `SKILL.md`. The section names no library (D29).

**Run 2, `references/choosing-the-test.md`: one item under "Where it runs",** for a failure that needs a fault at one moment. The principle's reference already drives one history with controlled time and a seam that holds a message. This item makes that a choice of where the test runs, adds the seeded schedule that lets a failing run be repeated, and says what a simulated network does not show.

**Run 2, a new reference, `references/mutation-runs.md`,** loaded from step 7 when the repository has a mutation tool. Job: what a mutation run is for and how to read one. Callers: step 7 of `practices-testing`, for the code a change touched, and step 4 of `audit-tests`, for a result that covers its scope. It is a reference and not main-path text because most changes happen in repositories with no such tool. It owns the form of run that leaves the checkout alone, which mutants matter, the four results, the three decisions for a missed mutant, and the rule that the share caught is never a target or a gate. It names no tool. Taught from E26, E27, E28 and E29. Its load sits in step 7 and not step 3 because step 5 merges and removes tests in between: a run after the subtraction also shows whether the subtraction lost anything.

**Run 3, `audit-tests/SKILL.md`:** one sentence in step 2, and one conditional load in step 4 with one clause added to that step's completion. The sentence makes a mutation run a measurement on the baseline's condition, on a copy of the tree with its report outside it, and otherwise has the audit use a kept report, cited with its commit.

**Run 8, `domain-rust/SKILL.md`, "Tests".** After the paragraph that loads the test principle for async behavior, add:

> Where a test places a network fault, a crash or a restart between Tokio services, it runs on the repository's deterministic simulation; under the owner's set that is Turmoil. Register each service with `Sim::host`, which takes a factory, so `bounce` can start it again after `crash`. Place faults with `partition`, `repair`, `hold` and `release`. Set `Builder::rng_seed` from a value the test prints, because the default seed is random. Reach sockets through `turmoil::net`, which mirrors `tokio::net`. Code that can't take its sockets that way is returned as a gap, never tested with `sleep`. A Turmoil run shows nothing about the real transport.
>
> Where a mutation run is made, the tool is the repository's; under the owner's set that is `cargo-mutants`. It tests each mutant in a copy of the tree unless given `--in-place`, which is never used in a checkout someone is working in. Limit a run with `--in-diff`, `--file` or `--package`, and send its report outside the tree with `--output`. `missed.txt` and `timeout.txt` under `mutants.out` list what to read. Exit code 2 means a mutant was missed and 3 that one timed out; neither is a failed build. A `#[mutants::skip]` carries its reason beside it.

**Run 9, `domain-typescript/SKILL.md`, "Tests".** After its one paragraph, add:

> Where a mutation run is made, the tool is the repository's; under the owner's set that is StrykerJS with `@stryker-mutator/vitest-runner` (`"testRunner": "vitest"`). It mutates a sandbox copy unless `inPlace` is set, which is never set in a checkout someone is working in. Limit a run with `mutate`, and reuse earlier results with `--incremental`. Leave `thresholds.break` unset, so the score fails nothing. The Vitest runner does not support Browser Mode. A `// Stryker disable` comment carries its reason after the colon.

**Call sites added.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| `practices-testing` step 7 | `IF the repository has a mutation tool, load`, with a content cue | `references/mutation-runs.md` | for the code this change touched, each mutant no test caught with its decision, or that no run was made and why |
| `audit-tests` step 4 | `IF a mutation result covers the scope, load`, with a content cue | `../practices-testing/references/mutation-runs.md` | each missed mutant in scope beside the tests that reach that code, as a wrong behavior none of them catches or a change no caller could observe |

The second load goes from one skill to another skill's reference inside one plugin, as `role-verifier` already does for `generated-tests.md`. Runs 8 and 9 add no load. A domain sits below a practice and never names one, so the language skills hold each tool's mechanics, the practice holds the judgment, and neither names the other.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "Say beside the draw that it is narrow on purpose, and leave the wide range to a rule that is not about coincidence" | the review list already sends back a range narrowed after a failure, and without this a small pool reads as that defect (E12's full input domain) | a positive shape |
| "When a needed generated count is zero, repair the draw" | success 10; E14, where a first generator could not reach three named outcomes and nothing said what to change; E26's "generators can starve rare transitions" | an observable condition and its action |
| "What runs on a simulated network says nothing about the real transport or the operating system" | success 11; E26's "Local fixtures stay local" | a bright line |
| "A mutant that changes only a stored literal ... its red shows nothing about behavior" | E26 and E27: both repositories separate stored-literal checks from behavioral mutants | a positive shape |
| "'It looks equivalent' is not that" | the easiest way to close a missed mutant | a bright line with its rationalization |
| "Never mark, exclude or narrow a run to make its report clean" | success 12; the mirror of narrowing a generator after a failure | a bright line |
| "It is never a target and never a gate on a change" | E26's "No blanket score gate is imposed"; the owner's rule that checks nudge | a bright line with its reason |
| "Where the repository has none, no run is owed" | the owner's "make verification help boost us, not weigh us down": a general practice does not require a tool | an observable condition and its action |
| "never used in a checkout someone is working in" (runs 8 and 9) | S3.4 and the audit's first rule; an interrupted in-place run leaves mutants in the working files (E28) | a bright line |

## Write-now profile

Two profiles, so that a writer is never asked to filter a draft by hand. `full` is every run as the sections above have it; it is held. `write-now` is what is written before the owner answers D24 and D25: the revision the design review accepted in round 4 (`13095edd`), plus the lane standard he agreed to (D22) and the Swift corrections (D27, review A12). Nothing in it rests on D24 or D25.

| Run | Files written | Source of the text | Decisions that apply | Active proof |
| --- | --- | --- | --- | --- |
| 1 | `principle-write-tests-that-can-fail/SKILL.md`; new `references/oracles_and_generated_cases.md`; `references/example_scenarios.md` | "Run 1" above, unchanged since `13095edd` | D1, D18 | task C as bound in the verification part; skill contract tests |
| 2 | `practices-testing/SKILL.md`, `references/choosing-the-test.md`, `references/generated-tests.md`, `agents/openai.yaml` | The three files under `drafts/written-now/practices-testing/`, which are the round 4 drafts from `13095edd` with the implementation review's corrections F03, F04 and F08, and equal the written skill files. "Run 2" above for the trigger and the Codex metadata. Its call-site table applies without the three rows added in revision 5, and step 3's row has its round 4 return | D1, D2, D5, D17, D18, D19 | trigger trial; tasks A, C and E |
| 3 | `audit-tests/SKILL.md`, `references/false-confidence.md`, `agents/openai.yaml` | `drafts/audit-tests/`: the round 4 draft from `13095edd` with the implementation review's correction F11; it equals the written skill files | D8, D9 | trigger trial; task B |
| 4 | `domain-code-standards/SKILL.md` | "Run 4" above: the principle-load item, the lane item and the kept permanent-suite item. The library item is not written | D22, D27 | static validation; skill contract tests; task A's second to fourth variants |
| 5 | `role-implementer/SKILL.md` | "Run 5" above, unchanged since `13095edd` | none beyond run 2's | skill contract tests; task A |
| 6 | `role-verifier/SKILL.md` | The round 4 sentence, quoted below with its one corrected cue | none beyond run 2's | skill contract tests; task D as bound in the verification part |
| 7 | `domain-swift/SKILL.md` | "Run 7" above, with the first clause as quoted below | D27 | static validation; task A's third variant |

**Revision 9 in this profile.** All of it is in `write-now`. Run 2 also writes `references/mutation-runs.md` and the revision 9 edits to its three files, from `drafts/written-now/practices-testing/`. Run 3 writes the two edits in `drafts/audit-tests/SKILL.md`. Run 8 writes `domain-rust/SKILL.md` and run 9 `domain-typescript/SKILL.md`, from the paragraphs quoted in "Revision 9 additions". D28 to D34 apply. Active proof: static validation, the skill contract tests, and each tool option checked in that tool's documentation. The new arms of tasks A, B and C are not run.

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
| D28, 5 Dec evening | The three additions go into the existing pull requests and not into a new layer: the testing skills' share into this set and #261, with #262 restacked on it | The owner: "OK, let's integrate them into the existing PRs." |
| D29, 5 Dec evening | The section on shaping draws names no library and rests on neither D24 nor D25. Hegel's own guidance on generators stays with the held Hegel route | The advice holds for any property library, and the held route may not be reached through it |
| D30, 5 Dec evening | A mutation run is owed only where the repository has a mutation tool. It follows that repository's instructions, and it never gates a change | E26: the main repository limits its runs to two packages and says "No blanket score gate is imposed". A general practice does not install a tool |
| D31, 5 Dec evening | The language skills name the owner's tools: Turmoil and `cargo-mutants` for Rust, StrykerJS for TypeScript. **StrykerJS is the Lead's choice. The owner has not named it, and no repository of his uses it (E29). Strike this part of the row to leave TypeScript unnamed; run 9 then falls away** | Turmoil and cargo-mutants are in use in his main repository (E26). The article names Stryker (E25) |
| D32, 5 Dec evening | Bombadil is not adopted | E31: experimental by its own README, and no replay of a failing run was found. "A component that doesn't repeat itself" already requires that a generated failure can run again |
| D33, 5 Dec evening | The test principle is not changed. What a mutation result means is taught once, in `practices-testing/references/mutation-runs.md`, and `audit-tests` loads it | One home per meaning. The principle already requires the deliberate break that a mutation tool repeats mechanically |
| D34, 5 Dec evening | The article is a lead and not a source. Every sentence written rests on a tool's own documentation or on the owner's repositories | It is an assistant's synthesis, and its author says its samples were not run (E25), as with E17 |

## Coordination

- Base: `ai-tools` `main` at `2da8b50f`; branch `skills/testing-and-verification` in the worktree `ai-tools.skills-testing-and-verification`. Untracked there and not part of this set: `docs/wip/2026-11-28-v2-workflow-skills-audit/`, `docs/wip/2026-12-04-verification-and-review-pages/`, `docs/wip/2026-12-04-verification-and-review-standards/`, `docs/wip/skills-authoring/2026-11-22-lean-design-records/`, `docs/wip/skills-authoring/2026-12-04-oracle-first-tests-and-trusted-rubric/`. Stage exact paths only.
- Tests that read text this set changes: `tests/skills/lib/contracts/split-role-checker-contract.test.ts` names the test principle; several contract tests read `role-implementer/SKILL.md`. Each writing run greps `tests/skills` for the sentence it replaces before editing, run 7 included.
- Inventories to update with the new folders: `plugins/sunstack-dev/README.md` namespace map; the three marketplace and plugin manifests' versions, each read back on its own host surface; the admired-source indexes in the separate catalog.
- Versions: `sunstack-dev` 3.14.1 to 3.15.0; `sunstack-workflow-v2` 0.17.0 to 0.18.0. One dated changelog entry under `docs/changelog/` with its row in the README.
- Frozen `sunstack-workflow-v1` is not touched; its copies of the role skills keep loading the principle directly.
- Revision 9: #262 (`skills/review-method`) is stacked on this branch. After the additions are pushed it is restacked with `gh stack`; none of its own files is changed by them. The versions above do not move again: 3.15.0 is not released, and its changelog entry gains the additions.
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
| 8 `domain-rust` | designed in revision 9; not written |
| 9 `domain-typescript` | designed in revision 9; not written |

Revision 9's additions to runs 2 and 3 are designed and not written.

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
