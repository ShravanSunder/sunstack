# Offered Tests

This reference owns the check of tests someone offers as proof of a claim: whether each one shows what it is cited for, and whether the offered set covers what the claim needs. It is the same check whoever makes it, a paired Verifier, a reviewer or an agent working alone. Expected inputs: the claim and the outcome its requirement names, from the governing source; each offered test, and where its runs live. Return: for each test, its answers to the four questions below with the line that shows each, its generated-test review result where one applies, and each weakness or redundancy as a finding, a redundancy naming its survivor; for the set, each missing case with the wrong behavior it would catch. Where the findings go is the caller's.

You read and judge here. You write and fix no test from this reference and start no helper; a finding goes to whoever owns the test.

## Four questions for each test

1. **Does its scenario and assertion match the outcome the requirement names?** An assertion on a mock's call, or on an internal call, is not the outcome.
2. **Does it run at the boundary it claims?** Name what it keeps real and what it replaces. A test in which a mock stands in for the very interaction it is named for leaves that interaction unproven: it is weak, not redundant, and is reported as weak.
3. **Would it fail if the behavior broke?** MUST load `../../principle-write-tests-that-can-fail/SKILL.md` and return the wrong behavior the test must catch and whether its assertion fails for it where the test runs. Where it is cheap and your grant allows it, break the behavior in your own scratch copy and watch the test fail, never in the author's tree.
4. **Does it add something another test lacks?** Compare it by the main path's step 5, the offered test as the candidate and the other offered or existing test that may cover it as the survivor. IF you have not read step 5 in this session, load `../../practices-testing/SKILL.md` (its step 5, Subtract, only: you apply its comparison and run none of its workflow) and return the comparison for this offered test: the survivor you opened, whether it rejects the same failure on the same target and schedule, and what the offered test alone supplies, or nothing; or the exact gap where no survivor could be opened or compared. A redundancy is a finding that names its survivor. How a duplicate leaves is step 5's, not this reference's.

IF any offered test draws its cases from a generator, load `generated-tests.md` (its "Reviewing a generated test" section only: the ways a generated test goes weak, and the draws and reach checks) and return each weakness the test shows, with the line, and whether each outcome the run is cited for was counted after its assertion and from the source it is cited for.

## The offered set as a whole

Check that the claim's obligations, and the negative and edge cases that matter, each have an offered or existing test that answers the four questions. A focused test of one valid path is fine when others cover the rest. A missing case is a gap in the set: name it with the wrong behavior it would catch and the boundary where that behavior stays real, and leave the test to its owner. Where the test runs is the test principle's choice of the cheapest boundary that keeps the wrong behavior real; it is not a count of tests per interaction.

## When to stop

Stop when each offered test has its four answers with their lines, each generated test has its review result, each redundancy names its survivor, and each gap in the set names the wrong behavior it would catch; the caller routes them.
