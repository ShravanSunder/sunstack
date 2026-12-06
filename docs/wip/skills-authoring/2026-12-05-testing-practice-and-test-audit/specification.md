# Specification

Revision 18, 6 December 2026: R2.28 gains rule-first's boundary (D63), and R4.5 and S4.3 (b) gain the hand-written pin (D64). Revision 17, 6 December 2026: rule-first (D55 to D62). R1.10 and S1.6 for the principle; R2.27, R2.28 and S2.16 for `practices-testing`; run 11 on `design-verification` (R11.1, R11.2, S11.1); each new standard with its two transfer cases. Revision 16, 6 December 2026: run 10 on `practices-preflight` (R10.1 to R10.4, S10.1, S10.2), from the owner's words of that day. Revision 15, 6 December 2026: the Lead's ruling on which library (D45). R4.5 says which library follows whose standards, S4.3's first transfer case becomes two, one per kind of repository, and the "contradicted" marks are removed. R5.1 notes the call's form (D46). Revision 14, 6 December 2026, for the owner's answers of that day (D38 to D44 in the skill design part). R2.17 runs the separate reader on every Hegel job (D38). R4.5 and S4.3 name Hegel in TypeScript and Rust and the repository's own library elsewhere (D39); S4.3's first transfer case was written for the old rule and is marked contradicted, for the design review. R8.1 goes forward in the projection `rust-turmoil`; R8.2 stays held with the mutation scope; R9.1 is dropped (D42). The profiles at the end gain the three new projections. Revision 13, 5 December evening, after design review round 12, which closed two of the four mutation findings, left two partly open and returned nine on the new state-machine projection; all eleven are answered here. Before it: revision 12, after design review round 11, which accepted the draws projection (now written) and left four findings partly open on the mutation projection. This revision answers those four, records the owner's answer on Bombadil, and adds what he asked for next: a reference on state-machine tests (R2.24 to R2.26, S2.15). Before it: revision 11, after design review round 10. Revision 9 added R2.20 to R2.23, S2.10 to S2.13, R3.11 and runs 8 and 9, for the additions the owner asked for. Revision 10 rewrote them from round 9's fourteen findings and added S2.14. Revision 11 answers the six that round 10 left open, splits R3.11 into reading and running (R3.12), and binds the additions as two exact projections. Three decisions behind them wait on the owner (D30, D31, D32), and nothing in them rests on D24 or D25. Before that: revision 8, 5 December, after design review round 7. Revision 4 was accepted by the design review for six runs. Rounds 5 to 7 changed R2.15 to R2.19, S2.8, R4.4, R4.5, S4.3 and run 7, and added S2.9. "Profiles" at the end says which requirements are active before the owner answers D24 and D25. The review record of the skill design part lists each change.

Terms used below. A **behavior** is something a user or caller of the code can observe and depends on, named at the size of one claim. Its **owning test** is the primary home of the failure evidence for that behavior: the test that fails when it breaks. A test is described by three separate choices: **where it runs** (the boundary), **where its cases come from** (pinned, walked or generated, in any combination) and **what it is compared with** (a value from the contract, a small model, a relation the contract states, or a previous implementation). A **generated** case is one a library draws. An **oracle** is the source of a test's expected answer. **Reach** is the number of times a named outcome ran all the way to its assertion, counted apart for pinned and for generated cases. A **lane** is a group of tests the repository runs together on one schedule. The **suite** is the tests kept in the repository and run on its lanes. **Verification** judges an agreed outcome on its declared target. A **draw** is one value a generator produces. A **mutant** is one small change a mutation tool makes to the code before it runs the tests. It is **caught** when a test fails with it in place, **not caught** when none does, and **not reached** when no test ran the changed code.

Requirements are numbered R, standards S, by run.

## Run 1: `principle-write-tests-that-can-fail`

- R1.1 The principle states no ratio or distribution between test layers, in its body or in its scenarios, and keeps its rule that the cheapest honest layer wins above the floor, with its speed budgets.
- R1.2 The principle teaches a third decision after "what must it catch" and "where must it run": which cases it runs.
- R1.3 The principle teaches that a case the claim depends on is pinned, so it runs every time.
- R1.4 The principle teaches that a space is walked completely when the walk fits the time its lane allows, and that otherwise the walk's bound and what lies beyond it are stated.
- R1.5 The principle teaches that cases beyond those are generated and checked against the oracle, and that a failing generated case is kept as a pinned regression.
- R1.6 The principle teaches that a run reports its reach for each case the claim names, counted after the assertion on that case, with pinned and generated reach apart.
- R1.7 The principle teaches that an expectation covers refusals and effects as well as the resulting state.
- R1.8 The principle teaches that a claim about two parts working together over time needs the named history driven across both parts.
- R1.9 The principle names two more signs that it was skipped: a generated test cited for a case it never reached, and an expectation edited only because a test went red.
- R1.10 The principle's third decision starts from the rule: when the behavior can be said as a rule over inputs or over sequences of operations, the test states the rule and a library draws the cases; an example test is for one fixed fact the contract gives or where no rule can be stated, and says which; then pins beside the rule, the walk where it fits, and the counts. It names no library. (Revision 17, `rule-first`, D56. R1.3 to R1.6 keep their content in the new order.)

Standards:

- S1.1 An expected answer is never computed by the code path whose defect the test must catch; a relation between two outputs of the code is an oracle when the contract states that relation.
- S1.2 An oracle changes when its governing source changes, or when it is shown to have misread that source; it never changes only because a test went red.
- S1.3 A case the proof depends on is pinned; generation explores around it and never stands in for it.
- S1.4 A run that never reached a case proves nothing about that case, whatever its total.
- S1.5 A space is walked completely when the walk fits its lane's time; a shorter walk states its bound and what it left unexplored.
- S1.6 A behavior that can be said as a rule over inputs or sequences is tested by stating the rule and drawing its cases; a test of fixed examples alone is written only for one fixed fact the contract gives or where no rule can be stated, and names which. (Revision 17.)

| Rule | Case one: a different repository where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S1.1 | A streaming decoder in Go is tested by splitting one input at different points and requiring the same messages. Both sides are the code's output, and the contract says chunking must not matter, so the rule accepts it. | A cache test compares the cache's answer with a second read of the same cache. No contract states that relation as the behavior under test, and the read is the path that could be wrong; the rule rejects it. | passes |
| S1.2 | A Java tax table holds a literal mistyped from an unchanged statute. The rule allows correcting it, with the statute as evidence. | A row-count check is lowered in the same change that drops two rows, with nothing but the red test behind the edit. The rule never names migrations, and rejects it. | passes |
| S1.3 | A Python rate limiter with a property test over random request times and no test at exactly the limit. The rule says to pin the request at the limit and the one just past it. | A team raises a property test from 100 to 100,000 cases to "cover" a boundary that needs two coincident events. The rule never names case counts, and rejects the move. | passes |
| S1.4 | A Kotlin state machine test passes 500 random sequences, none with a cancel after a commit. The rule says the run shows nothing about cancel after commit. | A counter increments when a rule is selected, before its precondition rejects it. The rule never names counters, and rejects the count. | passes |
| S1.5 | A Rust reducer with three states and five kinds of event: fifteen pairs finish in milliseconds, so the rule says to walk them all. | A protocol with twelve states and twenty events is "walked exhaustively" to depth three in a lane that allows two seconds, and reported as complete. The rule never names depth, and rejects the claim: the bound and the unexplored part must be stated. | passes |
| S1.6 | A Go service on its own standards, with no property library set up, changes a rate limiter's rule "no client gets more than N requests in any window". The rule has the agent state that rule and want its cases drawn; the missing library goes back as a gap (the practice's "The library" and the preflight run), the exact-limit cases are pinned as the claim requires, and the rule is not reported as tested by those pins. A Python repository whose library is its own (not Hegel) does the same with that library. | A CSV export must write the header `id,name,email` exactly, as a partner's importer reads it. An agent, told rules come first, draws random column orders and checks "some header is present". The rule never names CSV, and rejects it: the behavior is one fixed fact the contract gives, so it is one example test, and the agent says that is why. | passes |

## Run 2: `practices-testing`

What the skill must do:

- R2.1 It states what the suite is for and what verification is for, and leaves to `practices-verification` when a test from the suite is the verification observation.
- R2.2 It has the agent list the behaviors a change makes or alters from the governing design or plan, each at the size of one claim, and treat the checks that design names as the agreed places to test.
- R2.3 It has the agent search for a behavior's existing owning test and extend it before writing a new test.
- R2.4 It names three cases that need no test: what a type or the compiler already rejects, presentation that no contract fixes, and a configuration value the test would only copy.
- R2.5 For every new or changed case, by whichever step it was reached, including a row added to an existing test and a case rewritten while repairing a flaky one, it loads the test principle and returns the wrong behavior, the boundary, the oracle, the cases, and how the case is known to fail: a red against the old code, a later deliberate break reported as that, or a named proof gap.
- R2.6 It has the agent make three separate choices for a test: where it runs, where its cases come from and what it is compared with.
- R2.7 When any case is generated, it has the agent use the repository's property-testing library, state a rule that fixes what the result means, count pinned and generated reach apart, and fail the test when a needed count is zero.
- R2.8 It has the agent say what a test keeps real and run it in the lane that cost belongs to, following the repository's selected standards for file placement.
- R2.9 It has the agent merge a test that adds nothing to its owner (the same failure at the same boundary, with no reach and no run schedule the owner lacks), keep a test for what it alone supplies, and keep many cases of pure logic out of a journey.
- R2.10 It lets a test leave only as redundant, with its owner shown to catch the same failure, or as retired, with the decision or contract change that ended its behavior.
- R2.11 It sends redundancy beyond the change's own tests to `audit-tests`.
- R2.12 It has the agent fix a flaky test at what the runtime doesn't guarantee, add no sleep, retry or skip, and return an unexplained flake as a named gap with the test left in place.
- R2.13 It has the agent run the suites of what depends on a changed shared contract, schema, fixture or migration before handing back.
- R2.14 It gives a request about one existing test its own entry into the workflow.
- R2.15 When the generated cases are written with Hegel, it has the agent read Hegel's own writer guide, carried unchanged at a pinned commit, for the mechanics: how a property is stated, generated, shrunk and investigated.
- R2.16 It keeps with the governing contract and this skill's steps everything else that guide touches: the expected behavior, which behaviors and which sibling entry points get a property, the test's files and lane, its case budget in each lane, whether a scale probe runs, and what is run before handing back. What the code itself suggests is a lead to a property and never authority to decide what the code should do; a failure whose right answer the contract doesn't give, or that can't be reproduced, is returned as a gap.
- R2.17 It runs the guide's separate reader on every job that writes or changes a Hegel test, as the guide asks (revision 14, D38; revisions 5 to 13 read "when the change adds a rule for generated cases or changes what an existing one means"), through `practices-delegation`, briefed with only the behaviors the agent was sent with. It writes the properties returned for those behaviors and returns the rest as candidates. It credits the reading as blind only when the reader worked under a file grant that leaves the tests out, checked by a refused read. With no blind reading, whether no helper could be started or the one used could have opened the tests, it says the step did not run and does not claim the guide's closing steps.
- R2.18 It has every generated test, in any property library, reviewed against Hegel's pinned review list once it is written, by its writer and again by a Verifier who is offered it, applied against the claim the test was approved for and the lane it actually runs in; and it checks reach with its own list.
- R2.19 The plugin carries Hegel's two skills at one pinned commit, byte for byte, with their license, in a folder outside `skills/`. On each supported host the installed package is gated on two readings: neither appears in the host's skill catalog or can be invoked as a skill, and the directed read resolves from that same package. A host that fails either holds the Hegel route there and comes back to the owner.
- R2.20 When cases are generated, it has the agent shape the draws, before the run and for the claim, so that the inputs meet the rule: coincidence made likely where the rule is about it, valid inputs built and not filtered for, a valid input broken in one place for the refusing side, later values drawn from earlier ones, sizes that cross the limits the rule names, and faults drawn with the operations. It takes "valid" from the contract and never from what the code accepts today; has a shaped draw say what it is shaped for; keeps a broad draw for a broad claim; keeps a simulator's seed with the generated input, so that a replay replays the schedule; and, when a needed generated count is zero, has the agent find where the path broke before changing anything: it repairs the draw only when the draw starved the path, and judges a failed assertion as any red, against the contract.
- R2.21 It says that a failure which needs a fault at one moment is placed by something the test controls, a held step or message or a seeded simulation, and that whatever owns the failure stays real: a simulation is cited only for what its fault model can express.
- R2.22 It asks for a mutation run only where the repository's instructions call for one on a change like this one. For such a run, and for one the agent's assignment asks for, it has the agent settle, before it starts, where the tool works, what its tests can reach, where it writes and what can fail it; declare the scope first and report it; and act on each mutant no test caught by its class. A case added for one is seen red against the mutant and green without it, and the suites are run again. With no run, it has the agent say why.
- R2.23 The plugin teaches once, in a shared reference that this skill and `audit-tests` both load, how a mutation result is read: whether it is about this code, what each outcome shows, that a mutant is judged by what a caller would see, the four classes for a mutant not caught, and that the share caught is never a target or a gate.
- R2.24 When generated cases are sequences of operations on something that keeps state, it has the agent build a state-machine test: a model written from the contract as the contract states it (accepted, refused, accepted with no change, and what each leaves), for code with or without a state machine of its own; one rule for each operation a caller can perform, the refused calls included; preconditions only for "nothing to act on", placed before any change; and invariants that compare what a caller can observe with the model. It replaces neither a complete walk nor a pinned history that the test principle calls for.
- R2.25 It has the agent use the library's own state-machine runner where there is one, and a drawn list of operations applied in a loop where there is none; count a transition only after the checks that judge it, the resulting state included, and fail at zero; keep a history the claim depends on as a pinned case, with a rule that performs it counted apart as generated reach; and write a shrunk failure down as a pinned case.
- R2.27 Its lens states the default: the first test to reach for states a rule and lets a library draw its cases, a state-machine test for anything that keeps state between operations and a property for a rule over inputs, with a hand-written example as the exception. Step 3 loads `state-machine-tests.md` when the behavior keeps state between operations, explicit or implicit, and `generated-tests.md` when the behavior is a rule over inputs or a state-machine test draws its arguments, as sibling loads; and a behavior tested by fixed examples alone says why no rule or model fits it, in step 3 and in the Return. (Revision 17, D58. R2.24's trigger becomes "the behavior keeps state between operations".)
- R2.28 `choosing-the-test.md` asks, before where the cases come from, whether the behavior keeps state between operations (a state-machine test) and otherwise whether it is a rule over inputs (a property), and otherwise has the agent write an example with its reason; lists Generated, Pinned and Walked in that order with pins still required for limits, regressions and the histories the claim is about; and shows example tests that a property now owns leaving by the redundant route. It says the questions choose the test reached for when a behavior needs a new owner or has a rule and no test that states it, and are no duty to convert an existing example test: a named case added to an existing example table is a pin, and existing examples leave only by the redundant route. (Revision 17, D57; boundary revision 18, D63.)
- R2.26 It says which facts about running a machine are Hegel's own (a dropped step is not undone, invariants are sampled unless marked, a case may leave a rule out); says one machine can run at several boundaries behind an adapter where the contract is shared, with what a boundary adds asserted there and a fresh state for every case; and gives Hegel's own calls for Rust and TypeScript with the versions they were read at, including what a seed and a printed reproduction do and do not rerun.

Standards:

- S2.1 Each failure worth guarding has one owning test; another test of the same behavior names what it alone supplies: a failure the owner cannot show, histories the owner never reaches, or the run on the every-change lane.
- S2.2 A case is added only for a wrong behavior, or for reach, that the tests already running on the lane it needs do not give.
- S2.3 Where a test runs, where its cases come from and what it is compared with are chosen separately, each from the claim, never from a share of the suite.
- S2.4 A test leaves the suite as redundant, with its owner shown to catch the same failure, or as retired, with the source of the retirement.
- S2.5 A flaky test is fixed at its cause; one that guards a live behavior is never silenced or removed on a note.
- S2.6 A test fails when an outcome it is cited for has no reach from the source it is cited for.
- S2.7 Every new or changed case names the wrong behavior it catches and shows it can fail, or names the proof gap, whether it sits in a new test or an existing one.
- S2.8 A library's own guide supplies how a property is stated, generated, shrunk and investigated; the expected behavior, which behaviors get a test, its files, its lane, its case budget and the runs before handback are decided by the governing contract and this skill's steps.
- S2.9 A reading counts as independent of the tests only when the reader worked under a grant that could not open them, and that was checked.
- S2.10 A generated test's draws are shaped for its claim, before the run, so that each outcome its rule names is likely to come up; a broad claim keeps a draw that covers it; and a draw is never narrowed to remove an input that failed.
- S2.11 A mutation run's scope is declared before it starts and reported with its result; a mutant no test caught is decided by reading it, and is never taken out of a result by a mark, an exclusion or a narrower run.
- S2.12 The share of mutants caught describes a run; it never sets a target and never gates a change.
- S2.13 A fault that must land at one moment is placed by something the test controls, never by a sleep; and a run is cited only for what its fault model can express, never a simulated network for the real transport or a simulated stop for real durability.
- S2.14 A mutation result is evidence about a tree only when its commit, its configuration, its selection of tests, the origin of each row and the meaning of its outcomes are settled; otherwise it is a lead. A mutant that no test in a run reached shows a behavior with no owner only with positive evidence: the behavior is named, and every test that could own it was in the run or was looked for and not found.
- S2.16 A behavior that keeps state between operations is owned by a state-machine test, whether or not the code has a state machine of its own; example tests of its transitions are kept only as pins the claim names, and the rest leave by the redundant route once the machine is shown to fail for what each caught. (Revision 17.)
- S2.15 A state-machine test's model comes from the contract and never from the code's structure; a call the product must refuse is made and its refusal asserted, never filtered out by a precondition; no transition is cited as tested unless the run counted it after the checks that judge it; and a generated rule never stands in for a history the claim needs pinned.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S2.1 | A nightly journey in a Django shop caught an off-by-one in date math. The rule keeps the fast unit regression beside it, because the journey can't show the failure on every change. | An agent adds a snapshot of a whole API response that happens to include the discounted price a model test already guards. The rule never names snapshots, and rejects it as a second proof with no failure of its own. | passes |
| S2.2 | A Scala ledger has a fast pinned test for one overdraft history. A generated test over all transfer sequences is added; the rule accepts it, because it reaches histories the pinned test never does. | An agent copies a pinned case that the fast lane already runs into the nightly suite "for safety". The rule never names nightly suites, and rejects the copy: it gives no failure, reach or schedule the fast test lacks. | passes |
| S2.3 | A storage migration in an Elixir service must behave as before across restarts. The rule lets one test run on the real store, generate its histories and compare old with new. | An agent, told "prefer property tests", generates random labels to test a settings screen. The rule never names screens, and rejects it: no claim over inputs or sequences selected generation. | passes |
| S2.4 | A Rails feature was retired by a product decision. The rule lets its specs go, citing the decision, with no surviving test. | An agent deletes the ten slowest tests to bring a lane under its time limit. The rule never names speed, and rejects it: neither route applies. | passes |
| S2.5 | A restart test in a Rust service fails one run in thirty and is the only test of recovery. The rule keeps it and returns the flake as a gap; the red may be the product. | An agent wraps a flaky browser test in three retries behind a "known flaky" label. The rule never names labels, and rejects it: the test is silenced. | passes |
| S2.6 | A Kotlin queue property is cited as generated coverage of "full, then drained". A pinned case reaches it and no generated run does. The rule says the generated claim fails; the pinned one stands. | A count for "refused when full" sits before the early return that skips the refusal. The rule never names placement, and rejects the credit. | passes |
| S2.7 | A new refusal row is added to an existing table test in a C# service. The rule requires the wrong behavior it catches to be named and the row seen failing against the old code, or the gap named. | An agent strengthens an assertion from "is not null" to an exact value copied from the current output. The rule never names copying, and S1.1 with it rejects the change: nothing showed the assertion can fail for a wrong value. | passes |
| S2.8 | A Rust store uses Hegel, and the change alters one retry rule that five sibling methods share. Hegel's guide asks for a property per sibling, thousands of cases each, and a fresh run of the full suite. The rule has the agent write one property for the retry rule that draws which sibling it calls, run a short part on every change and the long run on the slow lane, and run what the merge check runs. | An agent reads a snapshot library's guide, which says to snapshot every component, and adds forty snapshots beside a one-line change; when one fails, it updates the snapshot because the code "looks right". The rule never names snapshots, and rejects both: the guide chooses neither which behaviors get a test nor what the right answer is. | passes |
| S2.9 | A helper is started in a sandbox whose file grant covers a copy of the codec's source and its contract and nothing else, and a read of the test directory from inside it is refused. The rule counts its reading as independent of the tests. | A helper is started in a second checkout with the test directory deleted, on the same machine and with the same file access as its parent. The rule never names checkouts, and refuses the credit: nothing stopped it opening the original tests, so the reading is reported as an ordinary review and the step as not run. | passes |
| S2.10 | A Go store of idempotency keys is tested with random 128-bit keys, so no key ever arrives twice. The rule has a later draw reuse an earlier key, or the keys come from a handful of values, with a note that the draw is shaped for a repeated key. A second test keeps the wide draw for the claim that any key can be stored. | A parser's round-trip property drew all of Unicode until a combining mark failed it; the draw is then cut to ASCII and the test still says "every string". The rule never names encodings, and rejects it: the claim is broad and the draw no longer covers it, and it was narrowed to remove a failure. | passes |
| S2.11 | A Python billing module's run is declared for the two files a change touched. It reports that `>=` became `>` on the free-tier limit and every test passed. The rule has the agent read it: a customer at exactly the limit can observe the difference, so that case is pinned in the owning test, red against the mutant and green without it. | After a survivor appears, a team adds a skip mark to its line, reruns, and reports the same scope with a higher share. The rule never names marks, and rejects it: a mutant was taken out of the result after the fact. | passes |
| S2.12 | A Java team is asked to "get to 90% mutation score". The rule has the report say which wrong behaviors still pass, and lets the share fall where it falls. | A check fails any change that lowers the share by a point, and agents answer by asserting on log text until it recovers. The rule never names logs, and rejects the check. | passes |
| S2.13 | An Elixir cluster must not apply a write twice when its acknowledgement is lost. The rule accepts a test that holds the acknowledgement at a seam, lets the client retry, releases it, and asserts one write; it needs no seed, because one schedule is placed and none is sampled. | An agent cites a green simulated host stop as proof that committed rows survive power loss on the real disk. The rule never names disks, and rejects the citation: the simulation doesn't model the storage that owns that failure. | passes |
| S2.14 | A Ruby service keeps a mutation report for every merge commit, made with the full suite. An audit at that commit uses it as evidence, after reading how the tool tells a surviving mutant from one no test ran. | A report names the audited commit and the same tests, but it was made with a stubbed payment feature, and a third of its rows were carried over from an earlier run. The rule never names features or caches, and rejects it as evidence about the shipped build: those rows are leads. In the same report a mutant sits in code no test ran, and the test that owns that code was outside the selection; the rule refuses "no owner" for it. | passes |
| S2.15 | A Kotlin document store has no state type: open, edit, save and close are four methods over a file handle. The rule has the test keep a small model of "closed, open and clean, open and dirty", call all four at any time, and assert that saving a closed document is refused and leaves the file as it was. | A test of a job queue guards every rule with "only when the job is in a state that accepts this", so no refused call is ever made, and its report says the lifecycle is covered. The rule never names guards, and rejects both: the refusals were filtered out, and no count shows a refused transition ran. | passes |
| S2.16 | A Python cache with get, put and evict, no state type, four example tests of fixed paths and no Hegel library for Python; the repository uses its own property library. The rule has the agent write a model of "present, absent, evicted" and drive get, put and evict through drawn sequences with that library's state-machine runner, or a drawn list in a loop where it has none; keep the one eviction-at-capacity history pinned; and let the other examples leave once the machine catches what each caught. | A Swift session type has a test per lifecycle path, and a change adds a "pause" transition; the agent adds a fifth path test. The rule never names Swift or pausing, and rejects it: the behavior keeps state between operations, so its owner is a machine, and a fifth fixed path leaves pause after finish, pause after cancel and every other order untried. | passes |

The practice names one tool, in one branch: its generated-tests reference says to use the repository's library, and loads Hegel's own guide only when that library is Hegel. The review list it loads is Hegel's and is written for any property library.

Revision 9 adds no tool to the practice. Its text on draws, mutation runs and a controlled network names none; the language skills name the owner's choices (runs 8 and 9).

## Run 3: `audit-tests`

What the skill must do:

- R3.1 It recommends and edits nothing, and it runs a baseline only when the repository's test command leaves the tree unchanged.
- R3.2 It fixes its scope to what was asked: a few named tests, one subsystem, or a repository, for which it measures, ranks the responsibilities, audits the first and returns the ranked rest.
- R3.3 It records the revision and its measurements with their commands.
- R3.4 It inventories the tests in scope, including shared suites and table rows, and ties each to every behavior it protects.
- R3.5 It records what each candidate's assertions can actually detect.
- R3.6 It names one owning suite per behavior across the records, and for every other layer what that layer alone supplies.
- R3.7 It gives every examined test one recommendation of keep (naming what the test alone supplies: a failure, reach or the every-change run), repair, combine, move, remove as redundant or remove as retired, with evidence, or lists it as open.
- R3.8 It reports failing and unrunnable tests and never recommends removing a failing test to make a run green.
- R3.9 It names mechanical findings as candidates for a lint or path check.
- R3.10 It claims no more scope than it examined.
- R3.11 Where a mutation result exists for the scope, it settles what the result is about before using it, and gives each mutant that wasn't caught one class (a wrong behavior nothing catches, unobservable, not reached, or undecided) tied to the tests it concerns, or lists the result as a lead. It calls a mutant no test reached a behavior with no owner only with positive evidence that no test owns it, from the run or from its own inventory of every lane and configuration, and says "unknown" when that inventory is incomplete. It recommends and never writes the test.
- R3.12 It makes a mutation run itself only when its request asks for one and its grant covers running the command and writing where the run writes; on a disposable copy and never on the audited tree; with tests that reach no shared state or live target; and with its report and cache in a scratch place the grant names, never inside the tree. It establishes each of those from the repository's configuration, the named command and the tool's documentation, and makes no run when one is unknown.

Standards:

- S3.1 A test is judged by the defect that would escape without it.
- S3.2 Likeness and slowness are reasons to look or to move, never evidence for removal.
- S3.3 A test count describes an audit's result and never sets its target.
- S3.4 An audit changes nothing, including through the commands it runs.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S3.1 | A Java service has a test class per controller, each asserting that a mocked service was called. The rule asks what would escape without them. | A test that only checks a constant equals its literal looks useless. The rule never names constants, and keeps it when that constant is a wire value other systems depend on. | passes |
| S3.2 | Two Elixir tests with near-identical names; one alone reaches the retry branch. The rule says to open both. | An auditor proposes dropping every test over two seconds. The rule never names durations, and rejects it; slow tests move lanes. | passes |
| S3.3 | A team asks for "30% fewer tests". The rule says the audit reports what each test protects and lets the count fall where it falls. | A report leads with lines deleted as its headline. The rule never names reports, and rejects the framing. | passes |
| S3.4 | An auditor finds a dead test in a Python repository. The rule says to recommend its removal and edit nothing. | An auditor runs a baseline whose runner rewrites snapshot files on mismatch. The rule never names snapshots, and rejects the run: it changed the tree it was measuring. | passes |

## Carried reading: `hegel`, `hegel-review`

Part of run 2 since revision 5, by the owner's decision of 5 December (D20). Hegel's two published skills are synced unchanged into `plugins/sunstack-dev/vendored-skills/` and read only through `practices-testing` (R2.15 to R2.19). They are not meant to be skills of this plugin: the folder is outside `skills/`, no description of theirs is written for selection here, and the skill rules do not read them. Whether each supported host in fact leaves them out of its catalog is a gate on the installed package (R2.19), not a claim made here; one scratch run on Claude Code is the only reading so far. Nothing in them is edited; each difference this plugin needs is stated at the line that loads them.

## Run 4: `domain-code-standards`

- R4.1 The owner's test standards state no ratio between unit, integration and end-to-end tests.
- R4.2 The owner's test standards send the choice of test to `principle-write-tests-that-can-fail` at the moment a test is chosen.
- R4.3 The standard that a test lives in the permanent suite or an established harness stays, in its own sentence.
- R4.4 The owner's test standards say which lane a test runs in by what it keeps real, say that reading a checked-in fixture is not real storage, and place its file where those standards put a test that isn't a unit test (in Swift, which they exempt, where the repository's convention does). Where the language has a beside-the-module form and the test can only reach what it tests from there, it stays beside its module and the runner selects its lane. Where no supported placement reaches the code, or the runner can't select the lane, that is returned as a gap, never answered by widening what production code exposes. Agreed by the owner on 5 December (D22).
- R4.5 The owner's test standards say which property library a claim that needs generated cases uses: every new generated test is written with Hegel in a TypeScript or Rust repository, and with the repository's own property library in any other language; tests the repository already has in another library stay as they are. They return a missing library as a gap at that moment, to be added only under an assignment that covers that setup, and forbid reporting the rule as tested by examples alone or writing the new test in another library meanwhile. A hand-written pin the claim names needs no library; it is reported as a pin and never as a test of the rule, which stays a gap until the library is set up (revision 18, D64). Which claims get generated cases stays the test principle's call. A repository on its own standards is outside these standards; the practice's generated-tests reference has it use the library its instructions name or the one it has, with no second one (D45). (Revision 15, D45; revision 14, D39; revisions 6 to 13 read "the one the repository already has or its instructions name, and Hegel by default where it has none and Hegel has a library for the language".)

Standards:

- S4.1 A test is chosen by the wrong behavior it must catch and the smallest boundary where that behavior stays real, never to fill a quota of a test kind.
- S4.2 A test that keeps a process, a socket, real time or real storage real runs in the integration lane, wherever its file has to sit to reach what it tests.
- S4.3 A missing property library is returned as a gap when a claim needs generated cases; it is neither installed on the side nor a reason to report a rule over many inputs or histories as tested by examples alone.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S4.1 | A command-line tool with many file-system effects. The rule says most of its tests cross the real file system. | Forty end-to-end tests each repeat one parsing edge case. The rule never names end-to-end tests, and rejects them. | passes |
| S4.2 | A Rust test of a private function writes to a real database file. The rule runs it in the integration lane and leaves it beside its module, where it can reach the function. A snapshot test that reads a checked-in file stays in the fast lane. | A test sleeps one second on the real clock to let a token expire and is filed with the fast tests. The rule never names sleeps, and rejects that lane: it waits on real time. | passes |
| S4.3 | Two cases, one per kind of repository (revision 15, D45). (a) A TypeScript repository on its own standards already uses fast-check, and a change adds a round-trip rule: the agent writes the new test with fast-check and adds no second library. (b) A TypeScript repository on the owner's standards has its property tests in fast-check and no Hegel set up, and a change adds a round-trip rule. The assignment does not cover setup: the agent returns the missing Hegel as a gap, writes no new test in fast-check meanwhile, leaves the existing fast-check tests as they are, and does not report the rule as tested by examples. It may write the pins the claim names by hand, each reported as a pin and not as a test of the rule (revision 18, D64). With an assignment that covers setup, it adds Hegel and writes the new test with it. In either repository a change that renames a label states no such rule, and the standard asks for nothing. | A Swift package has no property library, and an agent tests "decodes every valid frame" with five hand-picked frames and reports the rule tested. The rule never names Swift or frames, and rejects that: the missing library goes back as a gap, and the five frames are reported as examples. | passes |

## Run 5: `role-implementer`

- R5.1 The Implementer loads `practices-testing` before it adds, changes or removes a test, in place of loading the test principle directly.
- R5.2 The Implementer's return keeps what the old load required, for every new or changed case: a scenario that can fail for the required wrong behavior at the real boundary, its oracle kept, and its observed red or a statement that none was seen.
- R5.3 The Implementer's return adds the owning test of each behavior whose tests changed, and each test merged or removed with its route.

No new standard; the load carries S2.1 to S2.7.

## Run 6: `role-verifier`

- R6.1 The test check treats a test that adds nothing to another offered or existing test (the same failure at the same boundary, with no reach and no run schedule the other lacks) as a finding for the Implementer, and keeps that apart from a test that is weak because a mock stands in for the interaction.
- R6.2 For an offered test with generated cases, the test check loads the generated-tests reference and returns each weakness that reference, and the review list it loads, name that the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion and from the source it is cited for.

No new standard; R6.1 applies S2.1 and R6.2 applies S2.6.

## Run 7: `domain-swift`

- R7.1 The sentence that says which of the base's test standards apply to Swift no longer names a test-mix standard, and names the test-choice, lane and property-library standards that replace it.
- R7.2 The Swift item that assigns a kind of test to each layer becomes advice, with the base's test-choice standard deciding, so that pure logic in the data layer still gets a focused test.
- R7.3 It says that where a Swift test that isn't a unit test lives is the repository's convention, since these standards name a place only for Swift's unit tests.

No new standard; R7.2 applies S4.1. Found on 5 December while closing D16: `domain-swift/SKILL.md:53` points at the ratio line that run 4 removes, and line 57 assigns tests by layer.

## Run 8: `domain-rust`

- R8.1 The owner's Rust test standards say that a test which explores schedules of network faults, crashes or restarts between Tokio services may run on the repository's deterministic simulation; name Turmoil as the default where a repository adopts one, with the calls that place hosts, faults, restarts and the seed; return code that can't run on it as a gap; and say what such a run does not show: the real transport, the operating system, and what survives on a real disk. A single placed fault needs no simulation (S2.13).
- R8.2 The owner's Rust test standards name the mutation tool, the repository's or `cargo-mutants` as the default where a repository adopts one, with the option that must not be used in the assigned checkout, the options that limit a run, where its results are, and what its exit codes mean.

No new standard; R8.1 gives S2.13 its Rust mechanics, and R8.2 gives S2.11 and S3.4 theirs. **Held for D31:** whether the owner's Rust standards name these two tools, and as what, is his to say.

Revision 14 (D42): the owner named Turmoil and cargo-mutants for Rust. R8.1 goes forward in the projection `rust-turmoil`, with the paragraph unchanged, on the first-party reading of turmoil 0.7.2 (E37). R8.2 stays held with `additions-mutation`, because the owner deferred when a mutation run is owed (D41).

## Run 9: `domain-typescript`

- R9.1 The owner's TypeScript test standards name the mutation tool, the repository's or StrykerJS with its Vitest runner, with the option that must not be set in the assigned checkout and the option that limits a run, and have the agent read the effective break threshold before a run and never switch it off.

No new standard; R9.1 gives S2.11, S2.12 and S3.4 their TypeScript mechanics. **Held for D31:** the owner has not named a TypeScript mutation tool, and the Lead recommends leaving it unnamed.

Revision 14 (D42): the owner chose nothing for TypeScript. R9.1 is dropped and run 9 is not written. A web search on 6 December found no TypeScript tool close to Turmoil and StrykerJS as the maintained mutation tool, both unverified by the Lead (E38).

## Run 10: `practices-preflight`

Added in revision 16 (D47 to D54 in the skill design part).

- R10.1 Step 1 lists, for each gate, the libraries and tools the repository's standards require for the planned work, and the skills the plan's steps load, beside the needs it already lists.
- R10.2 Step 2 checks a standard's library or tool by finding its entry in the manifest the work builds from and running or importing it, and checks a skill by resolving it the way the host resolves skills and opening it; a missing one of either is a gap. The verification-skill row is unchanged.
- R10.3 Step 3 closes a missing standard's library or tool as it closes a missing tool: added when the setup is small and inside the work, or put into the commission of whoever will need it; a missing skill is closed by installing its plugin or by telling the step that needs it `skill unavailable: <name>` before it starts. No commission goes out with a required library missing and its setup unassigned.
- R10.4 The skill text names no particular library or skill; its examples stay generic.

Standards:

- S10.1 A library or tool that the repository's standards require for the planned work counts as present only when a check found its entry in the manifest the work builds from and ran or imported it; a missing one is closed or assigned before the work that needs it starts.
- S10.2 A skill the plan's steps or the repository's instructions name counts as available only when it was resolved the way the host resolves skills and opened; a missing one is installed, or the step that needs it is told it is unavailable before that step starts.

| Rule | Case one: where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S10.1 | A Rust repository on the owner's standards, whose plan adds a rule over every sequence of operations, has no Hegel entry in its `Cargo.toml`. Preflight lists Hegel as a need of the slice's test gate, finds no entry, and returns the gap; the setup is small and inside the work, so it is added, or the Implementer's commission carries it. | A Python service's standards require a type checker run in its merge gate. The tool is installed globally on the Lead's machine, so a `--version` succeeds, but the project's lockfile doesn't declare it, and the hosted check fails on its first run. The rule never names type checkers or lockfiles, and rejects counting the tool as present: the manifest the work builds from has no entry. | passes |
| S10.2 | A plan's second slice says "design it with the program-design skill", and that skill's plugin is not installed on the host that will run the slice. Preflight resolves the name, finds nothing, and either installs the plugin or tells the slice's step `skill unavailable: <name>` before it starts. | A commission names a language standard skill, and the Lead counts it as available because the name appears in the repository's instructions. The helper's host doesn't list it, and the helper writes code to standards it rebuilt from memory. The rule never names languages, and rejects the count: a name in an instruction file is not a skill that resolves. | passes |

## Run 11: `design-verification`

Added in revision 17 (D60).

- R11.1 For a planned check in the automated-behavior class, the Verification Design names the check's shape, which the test principle's third hard call returns: a rule with generated cases (the rule on its accepting and refusing sides, and what must be drawn); a model driven through sequences (the model from the Program Design's state table, the operations a caller can perform, and the invariants from the rule's cases); or fixed examples, with why no rule fits. It names no test file, command or library, and writes the shape into the check's cases, with no new record field.
- R11.2 `choosing-the-observation.md` lists the three shapes, adds an obligation row for a stateful rule (wrong build: an operation accepted in a state the table forbids; where it stays real: the component that owns the state; class: automated behavior, a state-machine check from the state table), states its pure-rule worked check as a rule with its two values pinned, and completes only when every automated-behavior check names its shape.

Standards:

- S11.1 A planned automated-behavior check names its shape from the rule it decides; a stateful rule with a state table gets a model driven through sequences, and a check of fixed examples says why no rule fits.

| Rule | Case one: where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S11.1 | An Elixir order workflow's Program Design draws a state table (placed, paid, shipped, refunded) with forbidden paths. The Verification Design's check for "a refunded order is never shipped" names its shape as a model driven through sequences, the model from that table, the operations place, pay, ship and refund, and the invariant from the rule's cases. It names no test file and no library. | A check for a Java API's rate limit reads "unit tests cover the limits". The rule never names unit tests or rate limits, and rejects it: no shape is named, so the Implementer chooses three examples by default; the check names a rule with generated request times and the two values at the limit pinned. | passes |

## Coverage of the success definition

Success 1 is carried by R1.1, R4.1 and R7.1. Success 2 by R2.2 to R2.6 and R5.1. Success 3 by R2.9 to R2.11 and R6.1. Success 4 by R1.2 to R1.6, R2.7 and R6.2. Success 5 by R2.12. Success 6 by R3.1 to R3.10. Success 7 by R2.1. Success 8 by R2.15 to R2.19. Success 9 by R4.4 and R4.5. Success 10 by R2.20 and S2.10. Success 11 by R2.21 and S2.13. Success 12 by R2.22, R2.23, S2.11, S2.12, S2.14, R3.11 and R3.12. Success 13 by R8.1, R8.2 and R9.1. Success 14 by R2.24 to R2.26 and S2.15. Success 15 by R10.1 to R10.3, S10.1 and S10.2. Success 16 by R1.10, S1.6, R2.27, R2.28, S2.16, R11.1, R11.2 and S11.1.

## Profiles

The skill design part defined two profiles before the additions. `full` is runs 1 to 7 as the sections above have them, with the held Hegel route; it does not include the additions. `write-now` is what was written before the owner answers D24 and D25.

| | Active in `write-now` | Held with `full` |
| --- | --- | --- |
| Run 1 | R1.1 to R1.9, S1.1 to S1.5 | none |
| Run 2 | R2.1 to R2.14, S2.1 to S2.7 | R2.15 to R2.19, S2.8, S2.9 |
| Run 3 | R3.1 to R3.10, S3.1 to S3.4 | none |
| Run 4 | R4.1 to R4.4, S4.1, S4.2 | R4.5, S4.3 |
| Run 5 | R5.1 to R5.3 | none |
| Run 6 | R6.1; R6.2 as far as the generated-tests reference and its own list | R6.2's "and the review list it loads" |
| Run 7 | R7.1 for the test-choice and lane standards; R7.2; R7.3 | "property-library" in R7.1 |
| Success | 1 to 7, and the lane half of 9 | 8, and the library half of 9 |

The additions of revisions 9 to 13 are not in either profile; `write-now` above is exactly what was accepted in round 8 and written. They are bound as three projections, each a set of whole files in its own drafts folder, plus two held paragraphs. The first, `additions-draws`, is written, and its correction after implementation review is not yet clean. The other two are proposed and not written. They are applied in one order: `additions-state-machines`, then `additions-mutation`, whose draft of `practices-testing/SKILL.md` already contains the state-machine sentence.

| Projection | Requirements and standards | Waits on |
| --- | --- | --- |
| `additions-draws`: how a generator's draws are shaped, and where a fault at one moment is placed | R2.20, R2.21, S2.10, S2.13 | nothing. Accepted in round 11 and written |
| `additions-state-machines`: how a state-machine test is built, with Hegel's own calls. Applied on top of the written `additions-draws` | R2.24, R2.25, R2.26, S2.15 | the design review's acceptance. The owner asked for it; no decision of his is open on it |
| `additions-mutation`: everything about mutation runs and results, as one cutover, applied on top of `additions-state-machines` | R2.22, R2.23, S2.11, S2.12, S2.14, R3.11, R3.12 | the design review's acceptance, and the owner's answer on when a mutation run is owed (D30) |
| Held paragraph, run 8 | R8.1, R8.2 | the owner's answer on which tools his standards name (D31), then a first-party reading of each option |
| Held paragraph, run 9 | R9.1 | the same answer; the Lead recommends leaving it out |
| Success | 10 and 11 with `additions-draws`; 12 with `additions-mutation`; 14 with `additions-state-machines`; 13 with D31 | |

The reading of a result (R2.23, S2.14, R3.11) decides no policy, and it still waits with the rest of `additions-mutation`: the shared reference has two consumers by design, and writing it with one of them held would leave it with a single loader.

Revision 14, for the owner's answers of 6 December:

| Projection | Requirements and standards | Waits on |
| --- | --- | --- |
| `additions-hegel`: the Hegel route, with D38, D39 and D45 applied | R2.15 to R2.19 (R2.17 as reworded), S2.8, S2.9, R4.5 and S4.3 as reworded, R6.2's "and the review list it loads", "property-library" in R7.1 | the design review's acceptance |
| `rust-turmoil` | R8.1 | the design review's acceptance |
| `implementer-call` | R5.1, with the load in the form `IF you add, change or remove a test, load …` (D46); R5.2 and R5.3 unchanged | the design review's acceptance |
| `additions-mutation` and R8.2 | unchanged | D30, deferred by the owner (D41) |
| R9.1 | dropped | none (D42) |
| `preflight-standards-needs` (revision 16) | R10.1 to R10.4, S10.1, S10.2 | the design review's acceptance |
| `rule-first` (revision 17) | R1.10, S1.6, R2.27, R2.28, S2.16, R2.24 with its new trigger, R11.1, R11.2, S11.1 | the design review's acceptance; written after `additions-hegel`; the owner's reading of the wording before merge (D55) |
| Success | 8 and the library half of 9 with `additions-hegel`; 13, as reworded, with `rust-turmoil`; 12 still held | |

In `write-now`, the paragraph under run 2's transfer table reads as it did in round 4: the practice names no tool, and its generated-tests reference names Hegel once, as the toolkit owner's choice where a repository under his standards has none.
