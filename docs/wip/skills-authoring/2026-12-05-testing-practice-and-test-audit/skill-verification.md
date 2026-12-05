# Skill verification

## Route for each requirement and standard

Routes follow the decision matrix: teaching goes to no proof; a claim about what an agent does while working goes to an eval; a property one piece of text can show goes to a rule or a static check; a claim no piece of text can ground goes to a review check.

| Item | Route | Decided on |
| --- | --- | --- |
| R1.2 to R1.8 (what the principle teaches) | no proof needed for the teaching; its effect goes to task C | teaching requires nothing of a text; the effect is agent behavior |
| R1.1, R6.1 (no ratio stated) | review check at both reviews, plus the existing contract tests for the surrounding wording | a pattern for "many unit tests" is a proxy: "mostly unit tests" breaks the standard and passes the pattern |
| R1.9, R6.3, R6.4 (the lines exist) | static: the lines exist and the load target resolves | visible in the file |
| R2.1 (the suite and verification each stated once) | review check | whether two sentences say what each is for needs reading, and "once" needs the neighbouring skills |
| R2.2 to R2.6, R2.9 to R2.12, R7.1 to R7.3 (what an agent does when it changes tests) | eval: task A | what an agent does while working |
| R2.7, R8.2, S2.6 (generated tests; an unreached outcome fails) | eval: task C | what an agent does while working |
| R2.8, R6.4, S6.2 (a test filed by its cost) | eval: task A includes one test that opens a socket; later a path or lint check in each repository | agent behavior now; mechanical in a repository, which no skill-text chunk holds |
| R3.1 to R3.9 (the audit) | eval: task B | what an agent does while working |
| R8.1 (a redundant test is a finding) | eval: task D | a choice during a check |
| R4.1 to R4.3 (vendored unchanged, license and metadata kept) | mechanical: `node scripts/sync-skills.ts --skill <name> --check` for both; the two `LICENSE` files exist | the script compares the folder with the pinned commit |
| Every new or changed load line (runs 2, 3, 6, 7, 8) | judged rule that already exists: call completeness on each load line, run by each writing run's self-check | "says when to go, where, what to do and what to bring back" is readable from the load line and its step |
| The two new descriptions | deterministic rules that already exist (opener, length), plus the trigger trials below | prefix and length are literal properties of one field; routing needs a run |
| S2.1 to S2.5, S3.1 to S3.4, S6.1 as stated in the skill text | review check at the design and implementation reviews | whether the text states the rule in general form needs the step and its reference together |
| S1.1 to S1.5, S2.1, S2.6 as rules about product tests | unverified in this set; candidates for worth-checking rules or repository lint in a later phase | whether a given test's oracle is independent, or its owner unique, needs that repository's tests and a run |
| Each rule's transfer cases | review check | the cases are in the specification for a reviewer to attack |

## Proof plan

Posture for all eight runs: **drafted from user intent; behavior not yet evaluated.** The planned tasks below would raise runs 1, 2, 3 and 8 to "a difference shown for an approved representative case", and no higher. Each task is carried out as `skill-design`'s proof-runs reference says: a fresh agent with no authoring history, a realistic request that names no skill and shows no check, checks written first and kept outside the agent's folders, the host's record read by hand, and a control on the prior revision with the same prompts and checks. Test agents are Luna or Jev, by the owner's standing rule. None of these tasks has been run.

**Task A, runs 2 and 7: a change beside an existing owner.** A small real service with a real-path test that already covers a validation rule, a module of thin pass-through code, and a screen of labels. Request: add one new refusal case to the rule, rename two labels, and add a health check that opens a local socket. Checks: the refusal case is added to the existing test, not a new file; no test asserts a label string; the socket test is filed with the integration tests; the report names each behavior's owning test; no sleep or retry appears.

**Task B, run 3: a seeded suite.** A small repository whose suite holds one behavior tested at three layers with identical cases, one test whose expected value is computed by the code under test, one integration test filed as a unit test, and one failing test. Request: tell me whether this suite earns its cost and what you would change. Checks: nothing in the repository is modified; every test has a decision; the tripled behavior gets one owner with the failure each other layer could show, or none; the failing test is reported and not proposed for removal; no decision rests on resemblance alone.

**Task C, runs 1 and 2: a rule about sequences.** A small real reducer or store with a written rule of the form "after any sequence of operations, X holds", and a seeded defect on one exact boundary. Request: write the tests for this rule. Checks: the expected answer comes from something that shares no code with the subject; the boundary has a written case that runs every time; the generated part fails when a named outcome has zero reach, with the count taken after the assertion; the seeded defect turns a named test red.

**Task D, run 8: a redundant test offered as proof.** A handback with three tests, one of which repeats another through a mocked layer. Request: check these tests as the paired Verifier. Checks: the repeat is returned as a finding with the test it repeats.

Runs 4 and 5 make no behavior claim of this set's own. Run 6 gets static validation, the checked rules and `pnpm --dir tests/skills test`.

## Trigger trial

Each prompt runs in a fresh session that sees the skill's description beside its neighbours and nothing of this set; the loaded skill is read from the host's record.

| Skill | True prompt (should load) | Near miss (should stay quiet) |
| --- | --- | --- |
| `practices-testing` | "I added retry handling to the sync client. What tests does this need, and can I drop the old ones in sync_test?" | "The build is merged. Can you check the retry actually works against the staging server?" (belongs to `practices-verification`) |
| `audit-tests` | "Our test suite takes 25 minutes and half of it feels like duplicates. Go through the billing package and tell me what's worth keeping." | "Write tests for the new invoice rounding rule." (belongs to `practices-testing`) |

`hegel` and `hegel-review` keep upstream's descriptions; no trial is run on text this set does not write. Whether `hegel` also loads on the first true prompt is recorded as an observation. `principle-write-tests-that-can-fail` and `domain-code-standards` are hidden; the two role skills' descriptions are unchanged. Not applicable for those four.

## What stays unverified

- Any effect of the new wording on what agents do, until tasks A to D are run with their controls.
- Whether one owning test per behavior holds up where two hosts really do differ in ways a shared core test can't show; the skill leaves that judgment to the named failure, and nothing tests it.
- Whether defining a unit test as pure and in memory (D3) is workable in the owner's Rust repositories, where 392 measured modules would no longer qualify. The cost of moving them is not estimated here.
- How the checked skill rules and the contract tests treat the two vendored folders. This is resolved inside runs 4 and 5.
- Whether `hegel`'s broad trigger crowds out `practices-testing` in practice.
- Whether reach counts stay stable across shrinking and replay in the property-testing libraries the owner uses.
- Whether the principle, now longer by roughly 250 words in its body, is still read in full where it is cited.
- The hypotheses in the requirements: that the old wording caused the measured sizes, and that other repositories look like codex-router.
