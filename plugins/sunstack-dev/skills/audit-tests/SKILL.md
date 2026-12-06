---
name: audit-tests
description: "Use when asked to assess a test suite or recommend which tests to keep, repair, move, combine or remove, in a few named tests, a subsystem or a repository. Not for applying a decided change (practices-testing)."
---

# Audit: Tests

An audit asks one question of each test it examines: what defect would escape if this test were gone? Its result is a **contract map**: the behaviors the code promises, the test that owns each, and a recommendation with evidence for every other test examined. The aim is the same confidence, or more, for less upkeep. How many tests remain is a result to report, never a number to hit.

An audit recommends and edits nothing. Each batch it proposes is then carried out as ordinary work under `practices-testing` by whoever is assigned it. A test that fails while you audit is evidence to report.

## Workflow

1. **Fix the scope to what was asked.** A question about a few named tests examines those tests and their owners, and skips steps 2 and 5; step 4 still compares each with a likely peer by the testing practice's definition. A subsystem audit examines every test of one production responsibility. For a whole repository, measure first, rank its responsibilities by what the measurements show (test size against product size, slow lanes, the same paths repeated across hosts or adapters), audit the top one, and return the ranked rest as the audits still to do. Completion: the scope is stated, with what lies outside it.

2. **Record where you started, and measure.** Note the revision and any local changes. Run the baseline only when the repository's test command leaves the tree as it found it: no snapshot or golden files rewritten, no shared state written, no live target reached. Otherwise record the baseline as not run, with the reason; lane times then come from an earlier run's record, cited as that, or are reported as not measured, and a command you ruled out is never run to fill in a number. Measure with the repository's own tools and plain counting: test and support size beside product size, tests per package, time per lane, and how many tests keep a process, a socket, real time or real storage real while filed with the fast ones. Completion: revision, baseline or its reason, and each measurement with the command that produced it.

3. **Inventory the tests in scope and tie each to what it protects.** Include cases in shared suites and rows in parameter tables. A test may protect more than one behavior; record each. Go by what the test exercises, whatever its file name says. Completion: no test in scope is left untied, or the unexamined remainder is counted and named.

4. **Trace what each test can detect.** Read a candidate in full beside the production entry point it reaches, and write down what its assertions would actually catch, even when its name promises more. MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return, for each candidate, the wrong behavior that would turn it red, or that none can. The signs: another test has the same entry point, inputs or assertion; its expected value was supplied by its own fixture, a mock or the code under test; a mock or other stand-in performs the very interaction or effect the test claims; it is a refusal case and you haven't confirmed which check refuses it; it asserts on a type, a declaration or displayed text; or the code it calls has no caller but tests. IF the candidate shows any of these signs, load `references/false-confidence.md` (eight ways a green test proves less than it seems, and what still earns its place) and return the way it matches, with the line that shows it, or none. A fixture or a literal alone is not a sign, and neither is a stand-in for something outside the test's claim. A likely peer is another test with the same entry point, inputs or assertion; open it in full before comparing. IF a candidate has a likely peer, load `../practices-testing/SKILL.md` (its step 5, Subtract, only: you apply its comparison to the opened peer and run none of its workflow, since the audit edits nothing) and return whether the peer, as survivor, rejects the same failure, on the same target, on the same schedule, and what the candidate alone supplies (a history, a target or a schedule), or nothing; where the peer can't be opened, return that as the gap. This reaches a named-test audit that skips step 5. Completion: each candidate has the failure it detects written beside it, and each candidate with a likely peer has the comparison or its gap.

5. **Choose the owner of each behavior across the records.** Read the records together and look for whole repeated layers: the same cases once per host, provider or adapter, a private helper tested apart from the path that uses it, or a lasting journey and an end-to-end test driving the same behavior on the same target. When a test adds nothing, and what a second test alone supplies, are defined once, in the testing practice's step 5. MUST load `../practices-testing/SKILL.md` (its step 5, Subtract, only: you apply its definition and run none of its workflow, since the audit edits nothing) and return, for each behavior, the suite that owns it, and for every other layer what it alone supplies by that definition, or that it supplies nothing. A step 4 comparison already made for a test is reused, not repeated. Completion: each behavior has an owning suite, and each remaining layer names what justifies it.

6. **Recommend, with evidence.** Give every examined test one recommendation:
   - **Keep:** name what it alone supplies, by the definition step 4 or step 5 applied; a test with no peer supplies the failure it detects.
   - **Repair:** the behavior is worth guarding and the assertion is weak, misleading or at the wrong boundary.
   - **Combine:** name the destination and the unique cases it must take first.
   - **Move:** the test is right and runs in the wrong lane or sits in the wrong place.
   - **Remove as redundant:** name the survivor, the wrong behavior both catch, the target and schedule both run on, and that the candidate supplies nothing the survivor doesn't.
   - **Remove as retired:** name the decision or contract change that ended the behavior.

   IF you are about to call a test redundant, MUST load `../principle-verify-before-accepting/SKILL.md` and return the surviving test, opened, and the wrong behavior both catch. Looking alike is a reason to open both. Being slow is a reason to move. Where the evidence is missing, the recommendation is an open question with what would settle it. Completion: every examined test has a recommendation with its evidence, or is listed as open.

7. **Propose batches and report.** Order the batches smallest safe one first. For each, give the tests it touches, the unique cases to carry over, the check that will show nothing was lost, the suites to run, and the expected change in size and lane time. Name a mechanical finding, such as a process-spawning test filed with the fast ones, as a candidate for a lint or path check; asking people to remember is the weaker fix. Then report the scope and what was not examined, the measurements, the contract map, the recommendations, the batches, the tests you are deliberately keeping, and every failing or unrunnable test. Completion: someone who wasn't in the audit can carry out a batch, and can find any examined test's behavior, recommendation and evidence.

## Return

Return the report and where it is kept, and say plainly that nothing was changed.

## Completion

Not done while an examined test has no recommendation or open question, a removal rests on likeness or slowness, a failing test is recommended for removal to make a run green, the audit claims more scope than it examined, or anything in the repository was edited or rewritten by a run.
