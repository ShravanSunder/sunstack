# Skill design

The full proposed text of the two new skills and their three references is in `drafts/`, one file per target path. Sections below quote or point at that text; where they differ, the draft file is the proposal.

## Targets, owners and runs

| Run | Target | Owner plugin | Order |
| --- | --- | --- | --- |
| 1 | `principle-write-tests-that-can-fail` | `sunstack-dev` | first; runs 2, 3 and 6 load it |
| 2 | `practices-testing` | `sunstack-dev` | after run 1 |
| 3 | `audit-tests` | `sunstack-dev` | after run 2, which it names as the home of the resulting work |
| 4 | `hegel` | `sunstack-dev` | any time; independent. May be struck without changing runs 1 to 3 or 6 to 8 |
| 5 | `hegel-review` | `sunstack-dev` | with run 4 |
| 6 | `domain-code-standards` | `sunstack-dev` | after run 1 |
| 7 | `role-implementer` | `sunstack-workflow-v2` | after run 2 |
| 8 | `role-verifier` | `sunstack-workflow-v2` | after run 2 |

Surface allocation:

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | unchanged (hidden) | one paragraph rewritten; a third hard call added; two signs added; the scenario pointer extended | new `references/oracles_and_generated_cases.md`; two scenarios added and one reworded in `references/example_scenarios.md` | one fresh-agent task planned |
| 2 | new description | lens, seven ordered steps, return, completion | new `references/choosing-the-test.md` (all runs), new `references/generated-tests.md` (some runs) | trigger trial; one fresh-agent task planned |
| 3 | new description | lens, seven ordered steps, return, completion | new `references/false-confidence.md` (some runs) | trigger trial; one fresh-agent task planned |
| 4, 5 | upstream's descriptions, unchanged | upstream's, unchanged | upstream's, unchanged | the sync script's check; the plugin's validators |
| 6 | unchanged (hidden) | one standard replaced by a principle load; one standard added | none | static validation; skill contract tests |
| 7 | unchanged | one load call replaced | none | skill contract tests; covered by run 2's task |
| 8 | unchanged | one sentence and one conditional load added to the test check | none | skill contract tests; one fresh-agent task planned |

## Sensitive surfaces (decided before the text below was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 4, 5 | third-party source: two skills from `hegeldev/hegel-skill` | any agent whose host lists them; `practices-testing`'s reference by load | the upstream text itself, which agents will follow as instructions | **allowed**, copied unchanged at commit `88dc42e0751539d8c68208a8210f70f34f3e275d`. License: MIT, copyright Antithesis 2026. Copy, not adapt. The Lead read every file at that commit on 5 Dec; it asks for no network access, no credential and no write outside the repository under test. It tells the agent to start a separate agent, which stays subject to the caller's own grant | `node scripts/sync-skills.ts --skill hegel --check` and the same for `hegel-review` pass; the license text is present in each folder; a later pin is read in full before it moves |
| 3 | shell commands: the audit runs the repository's own test commands and counts files | an agent running the audit | the repository under audit | **allowed**: read and run only, no edit; the skill names no command of its own | none executable ships; the text is prose |
| 2 | shell commands: the practice runs the repository's own test commands | an agent changing tests | the repository | **allowed**: commands are the repository's own | none executable ships |
| 1, 6, 7, 8 | none | | | | |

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
> **Walk a space that is small enough.** A reducer with a handful of states and kinds of event has few enough pairs to try all of them. Say what the domain is and where the walk stops. Expect the refusal and the effect of each step as well as the state it lands in; a walk that compares only states passes a wrong message and a swapped error.
>
> **Generate the rest, and count what ran.** Beyond the pinned and the walked, let a generator choose the inputs or sequences and check every step against the oracle. A failing case, once shrunk, becomes a pinned case. Count each case the claim names after its assertion, and report the counts: a run that never reached a case shows nothing about it, whatever its total.
>
> IF the claim is about sequences, state, or two parts working together over time, load `references/oracles_and_generated_cases.md` (what can serve as an oracle; a model kept apart from the code; short sequences from several starting states; reach; a history across two parts; recovery) and return the oracle and why it is independent, the pinned cases, the walked domain or why none, and the reach each named case must show.

In "Take the expected value from somewhere independent", add one sentence after "A snapshot is the code's own output ...": "An oracle changes only when its governing source changes; an expectation edited in the same change as the behavior it judges, with no change to the contract behind it, is the failure the oracle exists to catch."

"Signs you skipped it" gains two lines:

- A generated or stateful test cited for a case its run never reached.
- An expectation changed alongside the behavior it judges, with no change to the contract behind it.

The scenario pointer (the `IF the case in front of you doesn't match` line) gains two scenario names: "the run that never reached the boundary" and "the expectation that moved with the code".

**Call sites.** One new conditional load of a local reference, in the literal form, with a content cue and a concrete return. The existing scenario load is extended, not duplicated. No new principle citation.

**Reference: `references/oracles_and_generated_cases.md`.**

- Job: the depth for claims about sequences, state and composition. Caller: the third hard call, when its condition holds. Expected inputs: the claim, its governing source, and the boundary chosen by the second hard call.
- It owns: what can serve as an oracle (a naive model that trades speed for obviousness; a reference system or the previous implementation, for a replacement; a table from the contract) and what cannot (a production helper, the tested code's own state, a snapshot nobody checked); keeping the model apart from the code and attaching it through one adapter, so a rewrite changes the adapter and never the model; strict comparison (an insert into a present key is an error, not an overwrite; refusals and effects are compared, not only state); short sequences walked completely from several starting states, longer ones generated and shrunk; reach, counted after the assertion and reported per named case, with rejected and skipped attempts counted apart; a history across two parts (hold a reply past the caller's timeout; fail, then answer; restart between a write and its acknowledgement) driven with controlled time, and what each part's own tests cannot show; recovery stated with its assumptions (the fault cleared, a chance to progress), not as "eventually".
- Good and bad pairs for the oracle, for reach and for a two-part history. Stop: the oracle and its independence are named, each pinned case is written, the walked domain has its bound, and each generated case the claim names has a reach it must show.
- Taught from: evidence E12 to E15 and E18 of the requirements, and the two Sol reviews named there. No tool is named; the language domains and each repository own tools.

**`references/example_scenarios.md`.** Reword the move at line 81 from "the pyramid is a distribution" to "no layer has a quota". Add two scenarios in the file's existing shape: a generated campaign whose required boundary had zero runs while a literal check beside it looked green; and an assertion rewritten in the same change that removed the behavior it protected.

**Wording choices and the gap each answers:**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "three decisions" in the lens | the reader of the lens alone must be able to predict a third section | the mental model predicts the route |
| "no count of tests at any layer is a goal" | success 1; the old sentence taught "many ... fewer ... a small number" | a positive shape replacing a ratio |
| "'A thousand random cases will hit it' is a hope" | success 4; replacing examples with generation is the cheapest move for an agent told to prefer properties | a bright line with its rationalization |
| "Count each case the claim names after its assertion, and report the counts" | success 4 needs a reported number, not a claim of coverage | a required slot beside the output |
| the conditional load's return | the reference must hand back something the test design uses | a concrete return |

## Run 2: `practices-testing`

**Trigger.** Model-invocable and user-invocable: an agent meets the situation unprompted whenever it is about to write or change tests, and `role-implementer` reaches it by load. Description (212 characters):

> Use when deciding which tests a change needs, where a test belongs, or whether to add, combine or delete one, and when a test is flaky or slow. Not for observing a delivery on its target (practices-verification).

The one boundary it names is `practices-verification`, the neighbour most easily confused with it. Codex metadata: an `agents/openai.yaml` with a display name, short description and default prompt, with implicit invocation left on.

**Main path.** Full text: `drafts/practices-testing/SKILL.md`.

- Lens: a test is a standing cost that pays back by failing when a behavior someone depends on breaks, so each behavior gets one owning test and every other test names a failure the owner can't show. The question "what defect would escape if it weren't there?" is the leading phrase; it is a question the model can already answer, and it predicts the route: find the behaviors, find or choose each owner, then remove what the owner makes redundant.
- The second paragraph is the only place this set states what the suite is for and what verification is for.
- Route, ordered because each step's result feeds the next: (1) list the behaviors from the governing design; (2) find each one's existing owner, or decide no test is needed; (3) choose the kind and design the test; (4) file it by cost; (5) subtract what it makes redundant; (6) treat a flaky or slow test as a defect; (7) run what the merge check runs, including dependents' suites.
- Branches, each on an observable condition: the kind is a generated test (step 3); redundancy reaches beyond this change's tests (step 5); a test fails only some of the time, or is slow enough that people stop running it (step 6).
- Completion boundary: five named blockers, each the negation of a standard in the specification.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 3 | `MUST load` | `references/choosing-the-test.md` | per behavior, the kind and the claim that selects it |
| step 3 | principle load, `MUST load` | `../principle-write-tests-that-can-fail/SKILL.md` | per new test, the wrong behavior, the boundary, the oracle and the pinned cases |
| step 3 | `IF the kind is a generated test, load`, with a content cue | `references/generated-tests.md` | the rule, the outcomes the run must reach, how a missing one fails the test |
| step 5 | a named route, not a load | `audit-tests` | the tests left alone, returned as a candidate |
| inside `generated-tests.md` | `IF the library publishes its own agent skill and the host lists it, load` | that skill (for Hegel, `hegel`; for review, `hegel-review`) | the rules it adds, or each of its checks that fails |

**References.**

- `references/choosing-the-test.md`. Job: the choice of kind. Caller: step 3, every run that has a new owner to write. It owns the table from claim to kind, what a test is not for, three worked cases and its stop. It is a `MUST load` module, not inline, because it is one coherent table with cases that would bury the seven steps; its obligation, order and return stay visible in step 3. Taught from E7, E8, E10 and E17.
- `references/generated-tests.md`. Job: what the practice adds for a generated test. Caller: step 3 when the kind is a generated test, and `role-verifier`'s test check for its last section. It owns the library choice and the library's own skill, kinds of rule, an unreached outcome failing the test, case counts by lane, a non-deterministic component, and the review list. It deliberately leaves the oracle, pinning and how reach is counted to the principle and its reference from run 1. Taught from E12 to E15 and E17.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "one owning test ... every further test of that behavior has to name a failure the owner can't show" | success 2 and 3; E4, the same cases once per host | a positive shape |
| "extend an existing owner instead of adding a neighbour" | success 2; agents add tests by default (E19) | a positive shape |
| the three "no test is needed" reasons | success 2; E3, tests of labels | an observable condition and its action |
| "'It looks like a duplicate' is a reason to look, never a reason to delete" | success 3; the opposite failure, deleting on resemblance | a bright line with its rationalization |
| "Add no sleep, retry or skip: each one hides the defect and teaches the next run to ignore a red" | success 5; E7 | a bright line with its reason |
| "and never only its own package" | E16, the misses caught only when the wider suite ran | a stronger completion criterion |
| "whatever its file is called" | E2, integration tests filed as unit tests | an observable condition and its action |

## Run 3: `audit-tests`

**Trigger.** Model-invocable and user-invocable. Description (200 characters):

> Use when asked to audit, prune or slim a test suite, or to find duplicated, misplaced, brittle or slow tests in a repository or subsystem. Not for writing the tests a change needs (practices-testing).

Codex metadata as in run 2.

**Main path.** Full text: `drafts/audit-tests/SKILL.md`.

- Lens: the same question, asked of every test in scope, and its result named as a contract map. "Read-only" and "a count describes the outcome without ever setting a target" are in the lens because both are what an agent asked to "slim the suite" would otherwise get wrong.
- Route, ordered: (1) bound and measure; (2) inventory and assign; (3) trace what each test detects; (4) decide each test with evidence; (5) choose surviving owners across the records; (6) propose batches; (7) report.
- Branches: a candidate looks like proof and may not be (step 3); the agent is about to call a test redundant (step 4).
- Completion boundary: five named blockers.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 3 | principle load, `MUST load` | `../principle-write-tests-that-can-fail/SKILL.md` | per candidate, the wrong behavior that would turn it red, or that none can |
| step 3 | `IF a candidate looks like proof and may not be, load`, with a content cue | `references/false-confidence.md` | the pattern it matches with its line, or none |
| step 4 | principle load, `IF you are about to call a test redundant, MUST load` | `../principle-verify-before-accepting/SKILL.md` | the surviving test, opened, and the wrong behavior both catch |

**Reference.** `references/false-confidence.md`. Job: eight patterns, what still earns its place, one bad and one good finding, and its stop. Caller: step 3. Taught from E9 and E8, written in this repository's own words.

**Wording choices.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "A smaller suite is never the goal" | success 6; a request to "slim" invites deleting to a number | a bright line |
| "a test that fails during the audit is evidence to report, never something to delete" | R3.7 | a bright line |
| the five decisions, each with what it must name | success 6 | a required slot beside the output |
| "name it as a candidate for a lint or path check" | the owner's drop: repeated corrections become checks, not prose | a positive shape |

## Runs 4 and 5: `hegel`, `hegel-review`

**Trigger and main path.** Upstream's, unchanged. `hegel`'s description loads on any request to write tests; that overlaps run 2's and is accepted in D4.

**How they arrive.** Two entries in `plugin-sources.json`:

```json
"hegel": {
  "status": "current",
  "repository": "https://github.com/hegeldev/hegel-skill",
  "commit": "88dc42e0751539d8c68208a8210f70f34f3e275d",
  "sourcePath": "skills/hegel",
  "destinationPath": "plugins/sunstack-dev/skills/hegel",
  "preservePaths": ["LICENSE", "agents/openai.yaml"]
},
"hegel-review": {
  "status": "current",
  "repository": "https://github.com/hegeldev/hegel-skill",
  "commit": "88dc42e0751539d8c68208a8210f70f34f3e275d",
  "sourcePath": "skills/hegel-review",
  "destinationPath": "plugins/sunstack-dev/skills/hegel-review",
  "preservePaths": ["LICENSE", "agents/openai.yaml"]
}
```

`LICENSE` is the upstream repository's MIT text, added locally because the license sits at the upstream root and outside `sourcePath`. `agents/openai.yaml` is local Codex metadata, as the other vendored skills carry.

**Exact unknowns, resolved inside these runs before anything else is written:**

- Whether the checked skill rules report an error on upstream's descriptions, which do not open with "Use when". If they do, the runs stop and return that to the owner with the two choices in D4; no rule and no upstream sentence is bent.
- Whether `tests/skills` asserts a naming or metadata shape these two folders don't meet.

## Run 6: `domain-code-standards`

**Trigger.** Hidden domain skill; description unchanged.

**Main path.** In "The owner's standards, Tests", replace the last list item ("Keep many unit tests, fewer integration tests and fewer still end-to-end smoke tests. Put a test in the permanent suite or an established harness, never in a temporary script or file.") with three items:

> - IF you are about to choose where a test runs, which cases it runs, or how many tests of a kind to write, MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return the wrong behavior each test must catch, the smallest boundary where it stays real, and where its expected answer comes from. No ratio between unit, integration and end-to-end tests is a goal.
> - A unit test is pure and in memory. A test that starts a process, touches the filesystem, opens a socket or waits on real time is not a unit test, whatever its file is called; it goes with the tests that aren't, under `tests/`.
> - Put a test in the permanent suite or an established harness, never in a temporary script or file.

The item above them ("Structure each test as Arrange / Act / Assert. Write few, valuable tests ...") is unchanged.

**Call sites.** One new principle load in the conditional form, same plugin, relative target. A domain skill sits below the practices, so it loads the principle and does not name `practices-testing`.

## Run 7: `role-implementer`

**Trigger.** Unchanged.

**Main path.** In "The work", replace the sentence

> MUST load `sunstack-dev:principle-write-tests-that-can-fail` before you build the scenario, and return a scenario that can fail for the required wrong behavior, exercised at the real boundary, with its assertion oracle kept, and either its observed red or a statement that no pre-fix red was seen.

with

> MUST load `sunstack-dev:practices-testing` before you add, change or remove a test, and return each behavior with its owning test and kind; for each new test, a scenario that can fail for the required wrong behavior, exercised at the real boundary, with its assertion oracle kept, and either its observed red or a statement that no pre-fix red was seen; and each test you merged or removed, with its surviving owner.

The sentences after it ("Preserve product-test legwork ...") are unchanged.

**Call sites.** One cross-plugin load, in the qualified form the file already uses, resolved through its existing base-root line. The direct principle load is dropped because `practices-testing` loads that principle for the same decision, and a principle is loaded once per decision.

## Run 8: `role-verifier`

**Trigger.** Unchanged.

**Main path.** In "The test check", after "a focused test of one valid path is fine when others cover the rest." add:

> A test that proves again what another offered or existing test already proves, with no failure of its own to catch, is a finding too. IF an offered test draws its inputs from a library, load `sunstack-dev:practices-testing/references/generated-tests.md` (its last section lists how a generated test goes weak) and return each weakness the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion.

**Call sites.** One conditional cross-plugin load of a reference by subpath, in the qualified form, with a content cue and a concrete return.

## Root topics that apply

| Topic | Governs |
| --- | --- |
| `descriptions-and-invocation.md` | the two new descriptions, their openers, length and single boundary; the two trigger trials |
| `main-path.md` | the lens and route of runs 2 and 3, each branch and its return, each completion clause; the lens sentence in run 1 |
| `calls-and-placement.md` | every load in the tables above; `choosing-the-test.md` as an all-run module; the reference loaded from two skills; no product's workflow in a general skill |
| `steering.md` | the leading question, the bright lines with their rationalizations, the deletion test on every new sentence |
| `generalization.md` | every rule in the specification; Hegel named only as the owner's labelled choice |
| `worked-examples.md` | the size of runs 2 and 3: seven steps each because order changes what the next step finds; no schema, glossary or script |
| `proof-claims.md` | the posture "drafted from user intent; behavior not yet evaluated" and the planned runs |
| `security.md` | the surfaces decided above |
| `platform.md` | versions, manifests, changelog, Codex metadata for four new folders, and the cross-plugin loads in runs 7 and 8; loaded by the writing runs |

## Decisions (defaults taken; strike any row)

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | A new practice, `practices-testing`, holds the suite-level judgment; the principle stays the judgment for one check | A principle is read in full wherever it is cited and never loads on its own; suite-level steps need a skill an agent can find unprompted |
| D2 | The contrast between the suite and verification is stated once, in `practices-testing` | One home per meaning; `practices-verification` already defines verification |
| D3 | A unit test is defined as pure and in memory | E2; the owner's standard already says `tests/` holds the tests that aren't unit tests, and this says which those are |
| D4 | Hegel's two skills are vendored unchanged through `plugin-sources.json`, and the overlap of `hegel`'s broad trigger with run 2's is accepted | The repository already pins upstream skills this way; one install reaches every host. The alternative is each host's own marketplace install, which the owner's pasted research names; it is unpinned and per machine. If the checked rules reject upstream's descriptions, the owner chooses between that alternative and an exclusion for third-party folders |
| D5 | No tool is named in the principle; `practices-testing` names Hegel once, as the owner's choice where a repository has no property library | The transfer test fails on tool names stated as rules; the owner said "I use Hegel a lot" |
| D6 | The real-path test is the default regression guard, and "generated by default" is not stated | E7 and E8 for the default; E18 against the stronger claim |
| D7 | Removal needs the surviving test shown to catch the same failure | E9; the opposite failure of a pruning rule is deleting on resemblance |
| D8 | The audit is read-only and ships no script | An audit that edits can't be trusted as a measurement; a counting script is earned when a second audit repeats the commands |
| D9 | No recurring schedule for audits is written into a skill | E7 and E19 recommend a routine; when and how often is repository operations, not skill text |
| D10 | `design-verification` is not changed; the checks a design names are treated as the agreed places to test | E11; the Lead already names the deciding checks there |
| D11 | The standard "Write few, valuable tests on business logic and critical paths" is left as it is | It is not a ratio between kinds |
| D12 | One pull request carries the eight runs, with both plugin versions bumped | One deliverable is one pull request by default; a split is the owner's call |
| D13 | The review-audit skill is a later set | It needs the review design settled first |

## Coordination

- Base: `ai-tools` `main` at `2da8b50f`; branch `skills/testing-and-verification` in the worktree `ai-tools.skills-testing-and-verification`. Untracked there and not part of this set: `docs/wip/2026-11-28-v2-workflow-skills-audit/`, `docs/wip/2026-12-04-verification-and-review-pages/`, `docs/wip/2026-12-04-verification-and-review-standards/`, `docs/wip/skills-authoring/2026-11-22-lean-design-records/`, `docs/wip/skills-authoring/2026-12-04-oracle-first-tests-and-trusted-rubric/`. Stage exact paths only.
- Tests that read text this set changes: `tests/skills/lib/contracts/split-role-checker-contract.test.ts` names the test principle; several contract tests read `role-implementer/SKILL.md`. Each writing run greps `tests/skills` for the sentence it replaces before editing.
- Inventories to update with the new folders: `plugins/sunstack-dev/README.md` namespace map; the three marketplace and plugin manifests' versions; the admired-source indexes in the separate catalog (`docs/my-ai-tools/` entries for the two new skills).
- Versions: `sunstack-dev` 3.14.1 to 3.15.0; `sunstack-workflow-v2` 0.17.0 to 0.18.0. One dated changelog entry under `docs/changelog/` with its row in the README.
- Frozen `sunstack-workflow-v1` is not touched; its copies of the role skills keep loading the principle directly.
- Before merge: `pnpm --dir tests/skills test`, the checked rules on every changed skill file, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.

## Run status

| Run | Status |
| --- | --- |
| 1 `principle-write-tests-that-can-fail` | proposed |
| 2 `practices-testing` | proposed |
| 3 `audit-tests` | proposed |
| 4 `hegel` | proposed |
| 5 `hegel-review` | proposed |
| 6 `domain-code-standards` | proposed |
| 7 `role-implementer` | proposed |
| 8 `role-verifier` | proposed |

## Review record

No design review has run. Accepted revision: none.
