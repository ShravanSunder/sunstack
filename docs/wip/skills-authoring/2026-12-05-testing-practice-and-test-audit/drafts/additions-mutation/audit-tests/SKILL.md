---
name: audit-tests
description: "Use when asked to assess a test suite or recommend which tests to keep, repair, move, combine or remove, in a few named tests, a subsystem or a repository. Not for applying a decided change (practices-testing)."
---

# Audit: Tests

An audit asks one question of each test it examines: what defect would escape if this test were gone? Its result is a **contract map**: the behaviors the code promises, the test that owns each, and a recommendation with evidence for every other test examined. The aim is the same confidence, or more, for less upkeep. How many tests remain is a result to report, never a number to hit.

An audit recommends and edits nothing. Each batch it proposes is then carried out as ordinary work under `practices-testing` by whoever is assigned it. A test that fails while you audit is evidence to report.

## Workflow

1. **Fix the scope to what was asked.** A question about a few named tests examines those tests and their owners, and skips steps 2 and 5. A subsystem audit examines every test of one production responsibility. For a whole repository, measure first, rank its responsibilities by what the measurements show (test size against product size, slow lanes, the same paths repeated across hosts or adapters), audit the top one, and return the ranked rest as the audits still to do. Completion: the scope is stated, with what lies outside it.

2. **Record where you started, and measure.** Note the revision and any local changes. Run the baseline only when the repository's test command leaves the tree as it found it: no snapshot or golden files rewritten, no shared state written, no live target reached. Otherwise record the baseline as not run, with the reason; lane times then come from an earlier run's record, cited as that, or are reported as not measured, and a command you ruled out is never run to fill in a number. An audit makes a mutation run only when its request asks for one and its grant covers it: running the command, and writing wherever the run writes. The request selects this branch; it is not the grant. Then the condition is stricter than for a change: the run works on a disposable copy, never on the audited tree; its tests reach no shared state and no live target; and its report and cache go to a scratch place your grant names, never inside the tree. Establish each of those from the repository's configuration, the command its instructions name and the tool's own documentation. What you can't establish is unknown, and unknown means no run; don't guess an option. A report the repository keeps is a lead until step 4 has settled what it is about. Measure with the repository's own tools and plain counting: test and support size beside product size, tests per package, time per lane, and how many tests keep a process, a socket, real time or real storage real while filed with the fast ones. Completion: revision, baseline or its reason, and each measurement with the command that produced it.

3. **Inventory the tests in scope and tie each to what it protects.** Include cases in shared suites and rows in parameter tables. A test may protect more than one behavior; record each. Go by what the test exercises, whatever its file name says. Completion: no test in scope is left untied, or the unexamined remainder is counted and named.

4. **Trace what each test can detect.** Read a candidate in full beside the production entry point it reaches, and write down what its assertions would actually catch, even when its name promises more. MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return, for each candidate, the wrong behavior that would turn it red, or that none can. IF the candidate shows any of these signs, load `references/false-confidence.md` (eight ways a green test proves less than it seems, and what still earns its place) and return the way it matches, with the line that shows it, or none: it catches no failure that it alone catches; its expected value was supplied by its own fixture, a mock or the code under test; a mock or other stand-in performs the very interaction or effect the test claims; it is a refusal case and you haven't confirmed which check refuses it; it asserts on a type, a declaration or displayed text; or the code it calls has no caller but tests. A fixture or a literal alone is not a sign, and neither is a stand-in for something outside the test's claim. IF a mutation result exists for the scope, load `../../shared-references/mutation-result-reading.md` (whether a result is about this code; what each outcome shows; the four classes for a mutant not caught) and return each mutant in scope that wasn't caught, with its class and the tests it is tied to, or the result as a lead with what makes it one. A wrong behavior nothing catches is evidence for a repair of the owning test. A mutant no test reached is a behavior with no owner in the contract map only with positive evidence that no test owns it: the run covered every test that could, or your own inventory of every lane and configuration found none. With an inventory that is incomplete, whether it has an owner is unknown; say so, and make no run to find out. The audit recommends and writes neither. Completion: each candidate has the failure it detects written beside it, and each uncaught mutant in scope has its class or is listed as a lead.

5. **Choose the owner of each behavior across the records.** Read the records together and look for whole repeated layers: the same cases once per host, provider or adapter, or a private helper tested apart from the path that uses it. Name the suite that owns each behavior, and for every other layer what it alone supplies: a failure the owner can't show, histories the owner never reaches, or the only run on the every-change lane. A shared suite run against two real hosts is one owner run twice. Completion: each behavior has an owning suite, and each remaining layer names what justifies it.

6. **Recommend, with evidence.** Give every examined test one recommendation:
   - **Keep:** name what it alone supplies: a failure, histories its owner never reaches, or the only run on the every-change lane.
   - **Repair:** the behavior is worth guarding and the assertion is weak, misleading or at the wrong boundary.
   - **Combine:** name the destination and the unique cases it must take first.
   - **Move:** the test is right and runs in the wrong lane or sits in the wrong place.
   - **Remove as redundant:** name the surviving test and the wrong behavior both catch.
   - **Remove as retired:** name the decision or contract change that ended the behavior.

   IF you are about to call a test redundant, MUST load `../principle-verify-before-accepting/SKILL.md` and return the surviving test, opened, and the wrong behavior both catch. Looking alike is a reason to open both. Being slow is a reason to move. Where the evidence is missing, the recommendation is an open question with what would settle it. Completion: every examined test has a recommendation with its evidence, or is listed as open.

7. **Propose batches and report.** Order the batches smallest safe one first. For each, give the tests it touches, the unique cases to carry over, the check that will show nothing was lost, the suites to run, and the expected change in size and lane time. Name a mechanical finding, such as a process-spawning test filed with the fast ones, as a candidate for a lint or path check; asking people to remember is the weaker fix. Then report the scope and what was not examined, the measurements, the contract map, the recommendations, the batches, the tests you are deliberately keeping, and every failing or unrunnable test. Completion: someone who wasn't in the audit can carry out a batch, and can find any examined test's behavior, recommendation and evidence.

## Return

Return the report and where it is kept, and say plainly that nothing was changed.

## Completion

Not done while an examined test has no recommendation or open question, a removal rests on likeness or slowness, a failing test is recommended for removal to make a run green, the audit claims more scope than it examined, or anything in the repository was edited or rewritten by a run.
