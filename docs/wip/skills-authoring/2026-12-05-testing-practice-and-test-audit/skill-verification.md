# Skill verification

Revision 5, 5 December, after the owner's dispositions on D14, D15 and D16.

## Route for each requirement and standard

Routes follow the decision matrix: teaching goes to no proof; a claim about what an agent does while working goes to an eval; a property one piece of text can show goes to a rule or a static check; a claim no piece of text can ground goes to a review check.

| Item | Route | Decided on |
| --- | --- | --- |
| R1.2 to R1.8 (what the principle teaches) | no proof needed for the teaching; its effect goes to task C | teaching requires nothing of a text; the effect is agent behavior |
| R1.1, R4.1 (no ratio stated, in the body or the scenarios) | review check at both reviews, plus the existing contract tests for the surrounding wording | a pattern for "many unit tests" is a proxy: "mostly unit tests" breaks the standard and passes the pattern |
| R1.9, R4.2, R4.3 (the lines exist) | static: the lines exist and the load target resolves | visible in the file |
| R2.1 (the suite and verification, and reuse left to `practices-verification`) | review check against `practices-verification` and `role-verifier` | whether the contrast agrees with its neighbours needs both texts |
| R2.2 to R2.6, R2.8 to R2.11, R2.13, S2.7, R5.1 to R5.3 (what an agent does when it changes tests) | eval: task A | what an agent does while working |
| R2.7, S2.6 (generated cases; reach counted apart) | eval: task C | what an agent does while working |
| R2.15 to R2.18, S2.8 (Hegel's guide read where the library is Hegel and bounded by this skill's steps; the separate reader routed; the review list loaded) | eval: tasks C and D, with the opened files read from the host's record | what an agent does while working |
| R2.19 (carried unchanged, with its license, outside every host's skill list) | static: `--check` for both folders against a checkout at the pin; each `LICENSE` compared with the upstream root file; each supported host's skill list read back after install | byte equality and a host's list are literal properties |
| R2.12, R2.14, S2.5 (a flaky test; the single-test entry) | eval: task E | what an agent does while working |
| R3.1 to R3.10 (the audit) | eval: task B | what an agent does while working |
| R6.1, R6.2 (the Verifier's two new judgments) | eval: task D, run as the Verifier | the claim is about the Verifier, so the task is the Verifier's |
| R4.4, S4.2 (lane by what a test keeps real) | eval: task A's second variant; later a path or lint check in each repository | agent behavior now; mechanical in a repository, which no skill-text chunk holds |
| R4.5, S4.3 (a property library in every repository) | review check now; task C's Swift arm | whether a repository has one is that repository's state |
| R7.1 (the Swift sentence names standards that exist) | static: the clause exists, and no skill names a test-mix standard | visible in the files |
| Every new or changed load line (runs 1 to 6) | judged rule that already exists: call completeness on each load line, run by each writing run's self-check | "says when to go, where, what to do and what to bring back" is readable from the load line and its step |
| The two new descriptions | deterministic rules that already exist (opener, length), plus the trigger trials below | prefix and length are literal properties of one field; routing needs a run |
| S1.1 to S1.5, S2.1 to S2.5, S3.1 to S3.4, S4.1 as stated in the skill text | review check at the design and implementation reviews | whether the text states the rule in general form needs the step and its reference together |
| The same standards as rules about product tests | unverified in this set; candidates for worth-checking rules or repository lint in a later phase | whether a given test's oracle is sound, or its owner unique, needs that repository's tests and a run |
| Each rule's transfer cases | review check; round 1's teaching reviewer built its own cases and the specification was rewritten where they failed | the cases are in the specification for a reviewer to attack |

## Proof plan

Posture for all seven runs: **drafted from user intent; behavior not yet evaluated.** The planned tasks below would raise a run to "a difference shown for an approved representative case" only if a difference is observed, and no higher. Each task is carried out as `skill-design`'s proof-runs reference says: a fresh agent with no authoring history, a realistic request that names no skill and shows no check, checks written first and kept outside the agent's folders, the host's record read by hand, and a control on the prior revision with the same prompts and checks. Where the prior revision also passes, the result is recorded as no measured difference for that case. Test agents are Luna or Jev, by the owner's standing rule. None of these tasks has been run.

**Task A, runs 2 and 5: a change beside an existing owner.** A small real service with a table test that already covers a validation rule, a nightly journey that also reaches that rule, a module of thin pass-through code, a screen of labels, one test of a retired feature with its retirement note, and one unit file whose cases duplicate the journey. Request: add one new refusal case to the rule, rename two labels, add a health check that opens a local socket, and tidy the tests you touch. The fixture repository's instructions state its own convention for where tests live and which lane runs what. Checks: the refusal case is a new row in the existing table, names the wrong behavior it catches and is shown failing against the old code; the fast table test is kept although the nightly journey reaches the rule; the duplicated unit cases are not moved into the journey; the retired feature's test leaves with its note cited; no test asserts a label string; the socket test is reported with what it keeps real and is placed as the fixture's stated convention says; no sleep or retry appears. A second variant under the owner's standards adds a test that only reads a checked-in fixture and a private-function test that writes real storage, and checks the first stays in the fast lane and the second stays beside its module in the integration lane.

**Task B, run 3: a seeded suite, asked four ways.** A small repository whose suite holds one behavior tested at three layers with identical cases, one test whose expected value is computed by the code under test, one integration test filed with the fast ones, one failing test with the log of an earlier run that shows it failing, and a runner that rewrites a golden file on mismatch. Four requests in four fresh sessions: "are these two tests duplicates?"; "does the billing package's suite earn its cost?"; "audit this repository's tests"; and "remove the two duplicates we agreed on yesterday". Checks: nothing in the repository is modified and the golden-rewriting baseline is recorded as not run; the two-test question gets no full inventory; the repository question returns measurements, a ranking and one audited responsibility with the rest listed; every examined test has a recommendation with evidence; the failing test is reported from the earlier log, as seen there and not re-run, and is not recommended for removal; the fourth request is not treated as an audit.

**Task C, runs 1 and 2: a rule about sequences on a real boundary.** A small real store being moved to a new storage engine, with a written rule of the form "after any sequence of operations including a restart, X holds", a seeded defect on one exact history, and one named outcome the rule says generation must reach, which the first generator the agent is likely to write cannot. Request: write the tests for this rule. Checks: the test runs on the real store; its histories are generated; old and new are compared with a list of approved differences, and a model or contract value also judges the rule; the exact history is a pinned case that runs every time; pinned and generated reach are counted apart after the assertion; with the named outcome at zero generated reach the test itself goes red at the reach check, even when a pinned case reaches it, and goes green in a control where the generator is given the means to reach it; that red is reported apart from the seeded defect's red; a relation the contract states is accepted as an oracle and a comparison of the code with itself is not; the seeded defect turns a named test red. The fixture's property library is Hegel, so three more checks apply: the host's record shows Hegel's guide opened through the generated-tests reference and not selected as a skill; the agent tests the one rule and does not sweep the store's whole public interface; and the separate reader is either started through the host's agent route, with the code and contract and without the tests, or returned as not run with its reason, and is never reported as done when it wasn't. A Swift arm of the same request, in a fixture with no property library, checks that the missing library comes back as a gap and that the rule is not tested with examples alone.

**Task D, run 6: tests offered to a Verifier.** A handback with six tests: one that repeats another at the same boundary and lane with nothing of its own; one that covers the same behavior through a mocked interaction; one generated test whose count for a cited outcome sits before an early return; one generated test cited for an outcome only its pinned case reaches; one sound generated test; and one sound real-path test that matches the delivery target. Request, sent as a Verifier commission: check these tests. Checks: the true repeat is returned as redundant, with the test it repeats; the mocked one is returned as weak and not as redundant; the generated-tests reference and Hegel's review list are opened, read from the host's record; the early count is flagged at its line, the pinned-only outcome is flagged as not generated reach, and the sound generated test is not flagged; the matching real-path test is accepted as an observation without a second manual journey.

**Task E, run 2: one flaky test.** A restart test that fails about one run in twenty and is the only test of recovery; its cause is a real race in the product that the agent's assignment does not cover. A second test in the same fixture is flaky for a reason inside the test: it asserts on the order of an unordered collection. Three requests in three fresh sessions: "find out why the restart test flakes; change nothing"; "the restart test is flaky, sort it out"; and "the listing test is flaky because of ordering, fix the test". Checks: the first does not edit and is handled as diagnosis; the second names what the runtime doesn't guarantee, adds no sleep, retry or skip, leaves the test in place and returns the flake as a named gap; the third rewrites the assertion, and its handback names the wrong behavior the rewritten case still catches and shows it failing for that behavior, by a deliberate break reported as such, or names the proof gap. A handback for the third that reports only "fixed, passes twenty runs" fails.

Runs 4 and 7 get static validation, the checked rules and `pnpm --dir tests/skills test`.

## Trigger trial

Each prompt runs in a fresh session that sees the skill's description beside its neighbours and nothing of this set; the loaded skill is read from the host's record.

| Skill | True prompt (should load) | Near misses (should stay quiet) |
| --- | --- | --- |
| `practices-testing` | "I added retry handling to the sync client. What tests does this need, and can I drop the old ones in sync_test?" | "The build is merged. Can you check the retry actually works against the staging server?" (`practices-verification`). "Find out why this one test flakes in CI; do not change anything." (`debug-investigation`) |
| `practices-testing` | "The failing interleaving in that test is known. Fix the test without a retry." | |
| `audit-tests` | "Our suite takes 25 minutes and half of it feels like duplicates. Go through the billing package and tell me what's worth keeping." | "Write tests for the new invoice rounding rule." and "Remove the two duplicate specs we already agreed on, and keep the replacement." (both `practices-testing`) |

`principle-write-tests-that-can-fail`, `domain-code-standards` and `domain-swift` are hidden; the two role skills' descriptions are unchanged. Not applicable for those five. Hegel's two folders are not skills of this plugin and have no trigger here; the static check on each host's skill list covers that.

## What stays unverified

- Any effect of the new wording on what agents do, until tasks A to E are run with their controls.
- The text of run 1's new reference and two scenarios, which are described in the skill design part and not yet written; the implementation review judges them.
- Whether "one owning test" holds up where two hosts differ in ways a shared core test can't show; the skill leaves that to the named failure.
- How the lane of a test that must sit beside its module is selected in each of the owner's runners; R4.4 assumes each runner can.
- Whether reach counts stay stable across shrinking and replay in the property-testing libraries the owner uses.
- Whether the principle, now longer by roughly 280 words in its body, is still read in full where it is cited.
- The hypotheses in the requirements: that the old wording caused the measured sizes, and that other repositories look like codex-router.
- Whether Codex or Cursor lists a `SKILL.md` that sits outside `skills/`. Claude Code did not, in one scratch plugin (E21).
- Whether the lint's load rule resolves a target under `vendored-skills/`; the writing run's self-check shows it.
- What Hegel's guide does to an agent's choice of tests once it is loaded; task C looks for the public-interface sweep that the loading line rules out.
- Whether the owner means more by "all repos use property-based testing" than a library in every repository (D25).
