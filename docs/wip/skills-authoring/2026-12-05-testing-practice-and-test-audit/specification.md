# Specification

Terms used below. A **behavior** is something a user or caller of the code can observe and depends on. Its **owning test** is the one test that fails when that behavior breaks. A **kind** of test is one of: a real-path test through the entry point, a generated test, a comparison of an old and a new implementation, a focused unit test, or a pinned example. A **generated test** is one whose inputs a library draws. An **oracle** is the source of a test's expected answer; it is independent when it does not come from the code under test. **Reach** is the number of times a named outcome ran all the way to its assertion. A **lane** is a group of tests the repository runs together on one schedule, such as on every commit or nightly. The **automated suite** is the tests kept in the repository and run on every change. **Verification** is an independent observation of a delivered build on its real target.

Requirements are numbered R, standards S, by run.

## Run 1: `principle-write-tests-that-can-fail`

Carried unchanged from run 3 of the parked set.

- R1.1 The principle states no ratio or distribution between test layers, and keeps its rule that the cheapest honest layer wins above the floor, with its speed budgets.
- R1.2 The principle teaches a third decision after "what must it catch" and "where must it run": which cases it runs.
- R1.3 The principle teaches that a case the claim depends on is pinned, so it runs every time.
- R1.4 The principle teaches that a space small enough to walk is walked completely.
- R1.5 The principle teaches that cases beyond those are generated and checked against the independent oracle, and that a failing generated case is kept as a pinned regression.
- R1.6 The principle teaches that a generated run reports its reach for each case the claim names, counted after the assertion on that case.
- R1.7 The principle teaches that an expectation covers refusals and effects as well as the resulting state.
- R1.8 The principle teaches that a claim about two parts working together over time needs the named history driven across both parts.
- R1.9 The principle names two more signs that it was skipped: a generated test cited for a case it never reached, and an expectation edited in the same change as the behavior it judges with no change to the governing source.

Standards:

- S1.1 An oracle is independent of the code it judges: it shares no helper with it and reads none of its state.
- S1.2 An oracle changes only when the governing source of the expectation changes.
- S1.3 A case the proof depends on is pinned; generation explores around it and never stands in for it.
- S1.4 A run that never reached a case proves nothing about that case, whatever its total.
- S1.5 A space small enough to walk is walked, with the domain and the bound stated.

| Rule | Case one: a different repository where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S1.1 | A Go ledger whose tests compute expected balances with the production rounding helper. The rule says to take the expectation from a table or a naive sum. | A cache test compares the cache's answer with a second read of the same cache. The rule never names caches, and rejects it: the oracle reads the tested code's own state. | passes |
| S1.2 | A Swift view model whose snapshot is regenerated whenever a test goes red. The rule says the snapshot changes only when the design it encodes changed. | A migration's row-count check is lowered in the same change that drops two rows. The rule never names migrations, and rejects the edit unless the governing source says two rows should go. | passes |
| S1.3 | A Python rate limiter with a property test over random request times and no test at exactly the limit. The rule says to pin the request at the limit and the one just past it. | A team raises a property test from 100 to 100,000 cases to "cover" a boundary that needs two coincident events. The rule never names case counts, and rejects the move. | passes |
| S1.4 | A Kotlin state machine test passes 500 random sequences, none with a cancel after a commit. The rule says the run shows nothing about cancel after commit. | A counter increments when a rule is selected, before its precondition rejects it. The rule never names counters, and rejects the count. | passes |
| S1.5 | A Rust reducer with three states and five kinds of event. The rule says to walk all fifteen pairs. | A test claims an exhaustive walk and stops at depth four with states unexplored. The rule never names depth, and rejects the claim unless the bound and the unexplored frontier are stated. | passes |

## Run 2: `practices-testing`

What the skill must do:

- R2.1 It states what the automated suite is for and what verification is for, one sentence each, and sends verification to `practices-verification`.
- R2.2 It has the agent list the behaviors a change makes or alters from the governing design or plan, and treat the checks that design names as the agreed places to test.
- R2.3 It has the agent search for a behavior's existing owning test and extend it before writing a new test.
- R2.4 It names three cases that need no test: what a type or the compiler already rejects, presentation that no contract fixes, and a configuration value the test would only copy.
- R2.5 It has the agent choose the kind of each new owning test from the claim, with the real-path test as the default regression guard and the unit test for pure logic with many cases.
- R2.6 It loads the test principle for each new test and returns the wrong behavior, the boundary, the oracle and the pinned cases.
- R2.7 For a generated test it has the agent use the repository's property-testing library, state a rule that fixes what the result means, and make the test fail when a required outcome was never reached.
- R2.8 It files a test by what it costs: a test that starts a process, touches the filesystem, opens a socket or waits on real time is an integration test.
- R2.9 It has the agent look, for each test added or strengthened, for the tests that test makes redundant, and merge or remove them only after the surviving owner is shown to catch their failure.
- R2.10 It sends redundancy beyond the change's own tests to `audit-tests`.
- R2.11 It has the agent fix a flaky test at what the runtime doesn't guarantee, or remove it with a written reason, and add no sleep, retry or skip.
- R2.12 It has the agent run the suites of what depends on a changed shared contract, schema, fixture or migration before handing back.

Standards:

- S2.1 Each behavior has one owning test; another test of the same behavior names a failure the owner cannot show.
- S2.2 A test is added only for a wrong behavior that no existing test catches.
- S2.3 The kind of a test follows from the claim it has to show, never from a share of the suite.
- S2.4 A test is removed or merged only after the surviving test is shown to catch the failure it caught.
- S2.5 A flaky test is fixed at its cause or removed with a written reason; it is never silenced.
- S2.6 A generated test fails when an outcome it is cited for was never reached.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S2.1 | A Django service tests a discount rule in a model test, a view test and a browser test. The rule says one owns it and the others keep only what they alone can show, such as the view's permission check. | An agent adds a snapshot of a whole API response that happens to include the discounted price. The rule never names snapshots, and it rejects the snapshot as a second proof of the price with no failure of its own. | passes |
| S2.2 | A Go CLI gains a flag. An existing table test already covers flag parsing; the rule says to add a row, not a test file. | An agent writes a test asserting that a struct has three fields. The rule never names structs, and rejects it: no wrong behavior exists that the compiler doesn't already catch. | passes |
| S2.3 | A command-line tool with almost no pure logic and many file-system effects. The rule says most of its tests cross the real file system; a ratio would have asked for unit tests of nothing. | An agent adds forty journeys that each repeat one parsing edge case. The rule never names journeys, and rejects them: the claim "each case parses right" selects unit tests on the parser. | passes |
| S2.4 | A Rails app has two specs for one validation. The rule says to break the validation, watch the survivor fail, then delete the other. | An agent deletes the slowest ten tests to bring a lane under its time limit. The rule never names speed, and rejects the deletion: no survivor was shown. | passes |
| S2.5 | A Playwright test fails one run in twenty on a slow CI machine. The rule says to find the unguaranteed wait and fix it, or remove the test and say what it claimed. | An agent marks a test "known flaky" in a dashboard and leaves it running with three retries. The rule never names dashboards, and rejects it: the test is silenced. | passes |
| S2.6 | A Kotlin property test of a queue is cited as covering "full, then drained", and no generated run filled the queue. The rule says the test must fail until that outcome is reached or pinned. | A count for "refused when full" sits before the early return that skips the refusal. The rule never names placement, and rejects the credit: the outcome was not reached. | passes |

Hegel is named in the generated-tests reference as the owner's adopted library where a repository has none, labelled as his choice. No other tool is named in the skill.

## Run 3: `audit-tests`

What the skill must do:

- R3.1 It keeps the audit read-only and returns proposed batches.
- R3.2 It bounds the audit to one production responsibility and records the revision, a baseline run and its measurements with their commands.
- R3.3 It inventories every test in scope, including shared suites and table rows, and assigns each to one behavior.
- R3.4 It records what each candidate's assertions can actually detect.
- R3.5 It gives every test one decision of keep, repair, combine, move or remove, with evidence, or lists it as open.
- R3.6 It chooses one owning suite per behavior across the records and names, for every other layer, the failure that layer alone can show.
- R3.7 It reports failing and unrunnable baseline tests and never proposes removing a failing test to make a run green.
- R3.8 It names mechanical findings as candidates for a lint or path check.
- R3.9 It claims a complete audit only when no test in scope is unexamined.

Standards:

- S3.1 A test is judged by the defect that would escape without it.
- S3.2 Resemblance and slowness are reasons to look or to move, never evidence for removal.
- S3.3 A test count describes an audit's outcome and never sets its target.
- S3.4 An audit changes nothing.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S3.1 | A Java service has a test class per controller, each asserting that a mocked service was called. The rule asks what would escape without them; when the answer is "nothing the integration tests miss", they are candidates. | A test that only checks a constant equals its literal looks useless. The rule never names constants, and still keeps it when that constant is a wire value other systems depend on. | passes |
| S3.2 | Two Elixir tests with near-identical names; one alone reaches the retry branch. The rule says to open both before deciding. | An auditor proposes dropping every test over two seconds. The rule never names durations, and rejects the proposal as written; the slow tests move lanes. | passes |
| S3.3 | A team asks for "30% fewer tests". The rule says the audit reports what each test protects and lets the count fall where it falls. | An audit report leads with lines deleted as its headline result. The rule never names reports, and rejects the framing: size is described, not targeted. | passes |
| S3.4 | An auditor finds an obviously dead test in a Python repository. The rule says to record it in a batch and edit nothing. | An auditor "fixes a typo" in a fixture while reading. The rule never names fixtures, and rejects the edit: the baseline no longer matches the revision recorded. | passes |

## Runs 4 and 5: `hegel`, `hegel-review`

- R4.1 Both skills are copied unchanged from `hegeldev/hegel-skill` at commit `88dc42e0751539d8c68208a8210f70f34f3e275d` by the repository's sync script, recorded in `plugin-sources.json`.
- R4.2 Each vendored folder carries the upstream license text and the Codex metadata file the plugin's other skills carry, kept across syncs.
- R4.3 No sentence of either skill is edited locally.

These runs state no standard of their own. The upstream text's rules are Hegel's, and the transfer test is not applied to text this set does not write.

## Run 6: `domain-code-standards`

- R6.1 The owner's test standards state no ratio between unit, integration and end-to-end tests.
- R6.2 The owner's test standards send the choice of test to `principle-write-tests-that-can-fail` at the moment a test is chosen.
- R6.3 The standard that a test lives in the permanent suite or an established harness stays, in its own sentence.
- R6.4 The owner's test standards say that a test that starts a process, touches the filesystem, opens a socket or waits on real time is not a unit test and is filed with the tests that aren't.

Standards:

- S6.1 A test is chosen by the wrong behavior it must catch and the smallest boundary where that behavior stays real, never to fill a quota of a test kind.
- S6.2 A unit test is pure and in memory; a test with a process, a file, a socket or real time in it is filed and run as an integration test.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S6.1 | A command-line tool with many file-system effects. The rule says most of its tests cross the real file system. | Forty end-to-end tests each repeat one parsing edge case. The rule never names end-to-end tests, and rejects them. | passes |
| S6.2 | A Go package keeps `_test.go` files beside the source, and one of them starts an HTTP server. The rule says that test belongs with the integration tests under the repository's own layout. | A test reads the system clock to decide whether a token is expired and sleeps one second. The rule never names clocks or sleeps as such, and rejects filing it as a unit test: it waits on real time. | passes |

## Run 7: `role-implementer`

- R7.1 The Implementer loads `practices-testing` before it adds, changes or removes a test, in place of loading the test principle directly.
- R7.2 The Implementer's return keeps what the old load required: a scenario that can fail for the required wrong behavior at the real boundary, its oracle kept, and its observed red or a statement that none was seen.
- R7.3 The Implementer's return adds each behavior's owning test and kind, and each test merged or removed with its surviving owner.

No new standard; the load carries S2.1 to S2.6.

## Run 8: `role-verifier`

- R8.1 The test check treats a test that proves again what another offered or existing test already proves, with no failure of its own, as a finding for the Implementer.
- R8.2 For an offered test whose inputs a library draws, the test check loads the generated-tests reference and returns each weakness it lists that the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion.

No new standard; R8.1 applies S2.1 and R8.2 applies S2.6.

## Coverage of the success definition

Success 1 is carried by R1.1 and R6.1. Success 2 by R2.2 to R2.6 and R7.1. Success 3 by R2.9, R2.10 and R8.1. Success 4 by R1.2 to R1.6, R2.7 and R8.2. Success 5 by R2.11. Success 6 by R3.1 to R3.9. Success 7 by R2.1.
