# Requirements

## The change

Revision 8, 5 December evening, after design review round 11 and the owner's second message of the evening. The owner asked for additions from an article he pasted: how to shape what a generator draws, mutation runs, and faults placed at an exact moment. Nine runs, each on one skill. Runs 8 and 9 and the additions to runs 2 and 3 are proposed and not written; runs 8 and 9 are held for his answer on which tools his standards name. The rest is as revision 4, written after design review round 5, has it. Runs 1 to 7 give automated testing a skill of its own, add a skill that audits a test suite, remove the wording that tells agents to write many unit tests, and bring Hegel's two published skills into the plugin as pinned reading that `practices-testing` loads for the mechanics of a property test.

| Run | Skill | Kind | Class and claim |
| --- | --- | --- | --- |
| 1 | `sunstack-dev:principle-write-tests-that-can-fail` | update | Behavior-changing. Rewrites the "cheapest honest layer" paragraph, adds a third hard call and one conditional reference, adds two signs, rewords one scenario. Alters the main path and the allocation of references. |
| 2 | `sunstack-dev:practices-testing` | create | Behavior-changing. A new model-invocable skill: trigger, main path, two references. It also syncs Hegel's two skills, unchanged, into `plugins/sunstack-dev/vendored-skills/`, and its generated-tests reference loads them. |
| 3 | `sunstack-dev:audit-tests` | create | Behavior-changing. A new model-invocable skill: trigger, main path, one reference. |
| 4 | `sunstack-dev:domain-code-standards` | update | Behavior-changing. Replaces the ratio standard with a principle load, and adds a lane standard (D22) and a property-library standard (D25). Alters stated standards and adds a call site. |
| 5 | `sunstack-workflow-v2:role-implementer` | update | Behavior-changing. Replaces the direct principle load with a load of `practices-testing`. Alters a call site. |
| 6 | `sunstack-workflow-v2:role-verifier` | update | Behavior-changing. Extends the test check with one sentence and one conditional load. Alters the main path and a call site. |
| 7 | `sunstack-dev:domain-swift` | update | Behavior-changing. Three sentences in "Tests": which base standards apply to Swift, the layer list made advisory, and where a Swift test that isn't a unit test lives. Alters stated standards. |
| 8 | `sunstack-dev:domain-rust` | update | Behavior-changing. Two paragraphs in "Tests": the deterministic simulation and the mutation tool the owner's Rust standards name, with the options that keep a run repeatable and the checkout unchanged. Adds stated standards. |
| 9 | `sunstack-dev:domain-typescript` | update | Behavior-changing. One paragraph in "Tests": the mutation tool the owner's TypeScript standards name. Adds a stated standard. |

The additions also propose, for run 2, one section and one review check in its generated-tests reference, one item in its choosing-the-test reference, a new reference `mutation-runs.md` and one conditional load in step 7; for run 3, one sentence in step 2 and one conditional load in step 4; and one new shared reference of the plugin, `mutation-result-reading.md`, which both skills load.

Reusable behavior, one sentence each:

1. This principle helps an agent reliably decide which cases a test runs and where its expected answer comes from, when a claim rests on tests that are generated, stateful or cross a boundary.
2. This skill helps an agent reliably give each failure worth guarding one owning test, design it by three separate choices, and remove the tests it makes redundant, when a change adds, alters or removes behavior or an existing test needs repair.
3. This skill helps an agent reliably show which tests in a suite protect a behavior nothing else protects, when someone asks whether a suite earns its cost.
4. This skill helps an agent reliably choose a test by what it must catch and run it in the lane its cost belongs to, when it writes code under the owner's standards.
5. This skill helps an Implementer reliably treat tests as part of the design's proof and not as a count, when it builds an assigned slice.
6. This skill helps a Verifier reliably send back a redundant or weak generated test, when it checks the tests offered as proof.
7. This skill helps an agent reliably apply the owner's current test standards to Swift code, when it writes or reviews Swift tests under the owner's standards.
8. This skill helps an agent reliably use the simulation and the mutation tool the owner's Rust standards name, with the options that keep a run repeatable and the checkout unchanged, when it writes or reviews Rust tests under the owner's standards.
9. This skill helps an agent reliably use the mutation tool the owner's TypeScript standards name, without changing the checkout or gating on a score, when it writes or reviews TypeScript tests under the owner's standards.

Existing owners of the behavior (searched in `plugins/sunstack-dev/skills`, `plugins/sunstack-workflow-v2/skills`, `plugins/skill-authoring/skills`):

- Choosing one check: `principle-write-tests-that-can-fail/SKILL.md`. It also carries the distribution ("Many focused tests ... Fewer integration tests ... A small number of end-to-end journeys") at its "cheapest honest layer" paragraph.
- A ratio between kinds: `domain-code-standards/SKILL.md:45`.
- Suite-level choices (which behaviors get a test, when not to add one, when to merge or delete, flaky tests, lanes): no skill. `grep -rli hegel` and a search for property-based, generator, proptest and fast-check over the two plugins' skills returns no teaching.
- Auditing an existing suite: no skill.
- The Implementer's tests: `role-implementer/SKILL.md`, the paragraph that loads the test principle.
- The Verifier's test check: `role-verifier/SKILL.md:28`.
- Which base test standards apply to Swift: `domain-swift/SKILL.md:53`, which names a "test-mix" standard.
- Third-party skills carried in the plugin: none. `plugin-sources.json` pins three skills, all from the owner's own repositories, each under a `skills/` folder.
- Shaping what a generator draws, mutation runs and a seeded simulation: no teaching. Searched on 5 December for mutat, turmoil, simulat, collision, small pool and filter in the test principle, `practices-testing`, `audit-tests`, `practices-verification`, `practices-verification-maintenance`, `domain-code-standards`, `domain-typescript` and `domain-rust`. The principle's reference drives one history with controlled time and a seam that holds a message, and gives one bad example of a generator whose sizes stop below a queue's capacity. `domain-rust/SKILL.md` and `domain-typescript/SKILL.md` name no test tool beyond the runner.

Baseline: `ai-tools` `main` at `2da8b50f`; `sunstack-dev` 3.14.1, `sunstack-workflow-v2` 0.17.0. Runs 1 and 4 start from the parked set `docs/wip/skills-authoring/2026-12-04-oracle-first-tests-and-trusted-rubric/` (its runs 3 and 2), which was never reviewed; that set's run 1 (`role-reviewer`) is not part of this one.

## The need, and the success definition in the owner's words

Owner statements, typed by him in this session (typos fixed, meaning kept).

4 December 2026:

- "I think I need to make skills to improve verification design and the testing pyramid."
- "not using unit tests as much, flipping the pyramid, and focusing on property-based testing. I use Hegel a lot and think it's way better."
- "property tests, which test in integration fashion and unit fashion when appropriate, but integration tests are where it makes sense. Verification scripts are different from formalized unit tests."
- "I don't want formal verification but want to get as close as possible."
- "You need enough research to make verification help boost us, not weigh us down."

5 December 2026:

- "There's two big things. 1. Are we building tests well; what is the new pyramid for verification. 2. How to improve verification skills and repo skills for testing and verification."
- "What should we do for best practices; I don't have time for an experimental approach."
- "1. We need to have skills on how automated testing or verification happen. 2. We need to audit repos' skills for verification and review methodology (1 or 2 skills). 3. What is verification vs automated test. 4. When to use what test, and want to curb the insanity of unit tests."
- On another agent's analysis of codex-router's suite: "Don't take this agent's word but look at this."
- "Yes, we need to change and adapt to the new world of agents ... I think the ideas from the verification Claude document I sent and other things I posted are very important."
- "I think this makes sense, let's make a worktree and start writing this. You write, then another Opus and Sol review with the review skills ... They need to have full context."
- On Hegel's skills, after the design review held them: "I think I want all repos to use property-based testing, so maybe we can vendor and our skill calls them in the plugin."
- On staging the audit of verification and review method as the next set: "Yes. You know the main repo is the agent-collaboration repo?"
- On the lane rule: "Yes, but I need more explained; it seems to make sense. What is contentious to decide here?"
- After round 5 of the review, before stepping away: "You can get this done, and follow the same process for a separate PR for reviews and a separate stacked worktree?" and "Keep wakes as long as you have work; I'll be back later."
- On an article about testing with coding agents, pasted on the evening of 5 December: "Check and validate if we're following this for our guidance, or we can learn from it." After the Lead named four things to learn from it (how to build a generator that reaches the case, mutation testing as a tool, deterministic simulation for network and crash faults, and random exploration of a web interface): "OK, let's integrate them into the existing PRs."
- At 21:13 EST on 5 December: "Also we need to have a skill or reference file that explains how to use Hegel for implicit or explicit state machines." With it he pasted a text on Hegel's state-machine testing; it is an assistant's synthesis that says its example was not executed.
- In the same message, on the fourth thing: "Take a look at Bombadil again. Don't drop it. Make it a follow-up here because it was very useful. And I don't care if it's experimental, a lot of things are, but I want to make sure that it's properly evaluated. Spin up a Sol to do that."

Success, as observable behavior:

1. No shared skill tells an agent to keep many unit tests, or states a ratio between kinds of test.
2. An agent that changes behavior names, for each behavior, the test that owns it, where that test runs, where its cases come from and what it is compared with; extends an existing owner instead of adding a neighbour, and shows the added case can fail; and writes no test for what a type already guarantees or for wording and layout.
3. An agent that adds a test looks for the tests it makes redundant and merges them, keeps a fast guard beside a slow owner, and removes a test only as redundant, with its owner shown to catch the same failure, or as retired, with the decision that ended its behavior.
4. An agent asked to test a rule over every input or every sequence, at whatever boundary keeps it real, takes the expected answer from the contract, a small model or a relation the contract states, pins the cases the claim depends on, and makes the test fail when a named outcome was never reached.
5. An agent that meets a flaky test fixes what the runtime doesn't guarantee, adds no sleep, retry or skip, and returns an unexplained flake as a named gap with the test still in place.
6. An agent asked to audit a suite fixes the scope to what was asked, returns a map of behaviors to their owning tests with a recommendation and its evidence for each test examined, and changes nothing.
7. A skill reader can say what the suite is for and what verification is for, and knows that a matching test from the suite can be the verification observation.
8. An agent that writes a generated test in a repository whose property library is Hegel reads Hegel's own guide, unchanged, through `practices-testing`, and still takes the expected behavior, the scope, the lane and the budget from the contract and that skill; and on each supported host Hegel's two skills are not offered as skills of this plugin.
9. Under the owner's standards a claim that needs generated cases uses the repository's own property library, or Hegel by default where it has none and the language is supported; a missing library comes back as a gap when such a claim needs it; and a test's lane follows what it keeps real.
10. An agent that writes a generated test shapes what the library draws so that the rule's hard cases come up (the same key twice for a rule about duplicates, a valid input broken in one place for a refusal, sizes that cross the limit), and repairs the draw, not the requirement, when a needed generated count is zero.
11. An agent that tests a fault at one moment, such as a lost acknowledgement or a crash between a write and its acknowledgement, places the fault with something the test controls and never with a sleep, keeps real whatever owns the failure, and cites a simulated run only for what its fault model can express.
12. An agent makes a mutation run on a change only where the repository's instructions call for one or its assignment asks for one. It settles first where the tool works and writes, declares the run's scope, gives each mutant no test caught one class from reading it, and never treats the share caught as a target or a gate. An audit uses a mutation result as evidence only once it has settled what the result is about, makes a run only when asked, and writes nothing.
13. Under the owner's standards, the Rust standards name a simulation and a mutation tool. This one is held: which tools his standards name, and as what, is his answer to give (D31).
14. An agent asked to test a rule over any sequence of operations builds a state-machine test whose model comes from the contract, whether or not the code has a state machine of its own; makes the calls the product must refuse and asserts the refusals; lets the library choose and shrink the sequence; counts the transitions the claim names; and, where the library is Hegel, uses Hegel's own state-machine calls.

Success 8 and the library half of success 9 rest on D24 and D25, which the owner has not answered. They are held: the first pull request delivers 1 to 7 and the lane half of 9. The skill design part's "Write-now profile" binds that scope.

Success 10 to 13 rest on neither decision. They are a separate, proposed scope, and none of it is written. 10 and 11 need no decision of his. All of 12 waits on his answer about when a mutation run is owed (D30), its reading half included, because the shared reference is written together with both of its consumers. 13 waits on D31.

## Who reaches each skill, and when

- `principle-write-tests-that-can-fail`: hidden; loaded by the skills that cite it, including `practices-testing` after this change.
- `practices-testing`: an agent unprompted when it is about to add, change, repair or remove tests; `role-implementer` by load; `role-verifier` for its generated-tests reference; a person by name.
- `audit-tests`: a person who asks for a suite audit; an agent unprompted on such a request; `practices-testing` names it as the route for redundancy beyond one change.
- `domain-code-standards`: any agent, loaded from a repository's instructions before code work under the owner's standards.
- `role-implementer`, `role-verifier`: Sidekicks commissioned in those roles.
- `domain-rust`, `domain-typescript`: hidden; loaded from a repository's instructions, with `domain-code-standards`, before work in that language.

## Evidence

Paths are under `/Users/shravansunder/dev/ai-tools/tmp/practices-research/2026-12-04-verification-review-design/` unless absolute. "Read" means the Lead opened the source; "measured" means the Lead ran the count.

| # | Signal | Date | Source |
| --- | --- | --- | --- |
| E1 | codex-router `main` (`293bba907`): 752,511 lines of test and support code against 539,787 of product code; 10,442 test functions | measured 5 Dec | `scratchpad-kept/count_tests.py`; `published-testing-skills/ledger.md` |
| E2 | In the same tree, 392 of 1,365 test modules filed beside their source use temp dirs, child processes, sockets or sleeps | measured 5 Dec | same |
| E3 | Three terminal-UI crates hold 930 tests | measured 5 Dec | same |
| E4 | 105 test files share a relative path between the Tokio and Cloudflare host crates, with 183 same-named test functions. Not checked: whether they are thin wrappers over the shared conformance crate | measured 5 Dec | same |
| E5 | `.config/nextest.toml` has three one- or two-thread groups and 15 overrides that take every thread | read 5 Dec | codex-router `main` |
| E6 | The owner's code standards say "Keep many unit tests, fewer integration tests and fewer still end-to-end smoke tests"; the test principle says "Many focused tests take the detailed cases" | read 5 Dec | `plugins/sunstack-dev/skills/domain-code-standards/SKILL.md:45`; `principle-write-tests-that-can-fail/SKILL.md` |
| E7 | Anthropic: "If you have to focus on one test type, pick end-to-end"; "While unit tests are faster and less flaky, it's possible to pass them and still break the feature"; flaky tests are fixed at the root or deleted with a reason; "Test suites, verification steps and .md files only grow if you let them, so we tidy them up on a routine" | post dated 16 Nov 2026, read 5 Dec | `https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/` |
| E8 | dzhng `write-tests`: "Default to end-to-end or system-level tests for regression coverage; use a unit test only for specific, complex business logic"; nothing the compiler guarantees; not presentation | read 5 Dec at `c363ed3` | `~/code/opensource/agent-skills/ai-dev-skills/dzhng-skills/skills/implement/write-tests/SKILL.md` |
| E9 | dzhng `audit-tests`: "what bug would escape if this test disappeared?"; a map of contracts to surviving tests; keep, repair, combine or remove with evidence; "Fewer tests is not the objective" | read 5 Dec at `c363ed3` | `.../dzhng-skills/skills/review/audit-tests/SKILL.md` |
| E10 | pstack: keep a test that catches a broken behavior and survives a change of internals; "Prefer no new test over a bad test" | read 5 Dec at `a19705b9` | `.../cursor-plugins/pstack/skills/principle-test-behavior-not-implementation/SKILL.md`, `.../pstack/skills/tdd/SKILL.md` |
| E11 | Matt Pocock `tdd`: "Test only at pre-agreed seams" | read 5 Dec at `f72828b` | `.../mattpocock-skills/skills/engineering/tdd/SKILL.md` |
| E12 | Hegel's skill: surfaces listed from the public index and never dropped by ranking; accept and reject properties; pin the value; full input domain; two-verdict triage; a reviewer who sees the code and contract but not the tests; twelve review checks | read in full 5 Dec at `88dc42e` | `sources/published-testing-skills/hegel-skill/` |
| E13 | Antithesis: reach claims on the precondition; one planted bug per property with a marker at the divergence | read by section 5 Dec at `acd775d` | `sources/published-testing-skills/antithesis-skills/` |
| E14 | On switchboard's OAuth store, a copy of its generated test completed 1,320 histories and then failed a reach check naming three outcomes with no recorded run; one misplaced mark later counted 2,834 calls that never reached the assertion | run 5 Dec | `poc-evidence/switchboard-reach/report.md` |
| E15 | With six faults planted in that store, pinned cases caught 5, generated cases 4, both 5; the miss needed a case at the exact limit | run 4 Dec | `~/code/projects/switchboard-public.poc-verification-proposals-2026-12-04/tmp/poc/report.md` |
| E16 | Three real changes whose miss was an unchanged dependent: the existing suites caught all three once they ran; a written "list what the change touches" step showed no gain in two plan-scoring pilots | 4 to 5 Dec | `omission-race/`; `docs/wip/2026-12-04-verification-and-review-pages/new-pyramid.html#second-race` |
| E17 | The owner's pasted research: end to end, property and differential tests as three mechanisms; a small reference model; synthetic, recorded and live modes; local, pull request and nightly stages. It is an assistant's synthesis, so its product claims are leads | pasted 5 Dec | `owner-pasted-research.md` |
| E18 | Two independent reviews of the first position on 4 Dec: "generated by default" is unsupported; pin and generate | 4 Dec | `challenge/sol-review-v1.md`, `challenge/sol-xhigh-review-v1.md` |
| E19 | Kent C. Dodds, as summarized in the owner's drop: agents prefer adding tests; prune with a recurring job instead of forbidding additions | pasted 4 Dec, not opened at source | `owner-research-drop.md` |
| E20 | The sync script accepts a destination outside `skills/`: both Hegel skills synced at the pinned commit into `plugins/sunstack-dev/vendored-skills/` of a scratch root, `--check` passed with a preserved `LICENSE`, and `--check` failed after one byte was added | run 5 Dec | `scripts/sync-skills.ts`; `tmp/skill-reviews/2026-12-05-testing-design-review-1/context/round-5/vendoring-and-host-probe.md` in the worktree |
| E21 | Claude Code's skill list for a scratch plugin holding one real skill, a `SKILL.md` nested under that skill's `references/`, and the two Hegel folders under `vendored-skills/`: only the real skill was registered. Codex and Cursor were not tried | run 5 Dec, host init record | the same file |
| E22 | This repository's contract test treats any `SKILL.md` under a plugin's `skills/` folder, at any depth, as a runtime entry point; its skill rules read `skills/*/SKILL.md` and `skills/*/references/**/*.md`; retired skills are kept outside `skills/` | read 5 Dec | `tests/skills/lib/contracts/retired-skill-discovery-contract.test.ts`; `skill-rules.config.json` |
| E23 | Hegel's writer skill names libraries for Rust, Go, C++, TypeScript, Java and OCaml, and none for Swift; the repository's license is MIT | read 5 Dec at `88dc42e` | `hegel-skill/skills/hegel/SKILL.md`, `LICENSE` |
| E24 | `domain-swift/SKILL.md:53` says the base's "test-mix standards" apply to Swift | read 5 Dec | that file |
| E25 | The owner's pasted article, "Testing software in the agentic AI era": properties from a contract; "testing message deduplication with randomly generated UUIDs is practically useless if every UUID is different"; mutation testing with Stryker and cargo-mutants; Turmoil for injected faults; Bombadil for unexpected interaction sequences. It is an assistant's synthesis, and its author says the samples were not run, so its claims are leads | pasted 5 Dec | the owner's message in this session |
| E26 | The owner's main repository already adopts these, in its own files only. `AGENTS.md:52`: "Property-based testing is the norm. Use fuzz testing with Hegel and with Turmoil as well." Its review reference requires that generated campaigns reach each claimed rule, because "generators can starve rare transitions"; requires Turmoil and an injected clock with "zero wall-clock sleeps"; and separates "static / stored-literal checks" from "behavioral mutants". `docs/testing/rust-reliability-tools.md` runs cargo-mutants on "scratch copies rather than modifying the checkout", calls a timeout or surviving mutant "a finding to inspect, not proof that a test is missing", and says "No blanket score gate is imposed". `turmoil = "=0.7.2"` and `hegeltest = "=0.52.6"` are dev-dependencies | read 5 Dec at `4bada3459` | codex-router `origin/main`: those two files; `.agents/skills/review-codex-router/references/verification-and-hygiene.md:17-36`; `crates/acp-client-runtime/Cargo.toml:48-50` |
| E27 | switchboard's review reference draws the same line between stored-literal checks and behavioral mutants, with worked mutants: removing an expiry check should turn a named test red; changing its `<` to `<=` moves only a boundary no test sits on, and "A green result there shows whether some suite covers the exact boundary; it is not proof that the window works" | read 5 Dec at `3600024a` | switchboard `origin/main`: `.agents/skills/review-switchboard/references/verification-and-hygiene.md:52-64` |
| E28 | cargo-mutants tests each mutant in a copy of the tree unless given `--in-place`; its outcomes are caught, missed, unviable and timeout; a run is limited with `--in-diff`, `--file` or `--package` and its report moved with `--output`; `mutants.out` holds `missed.txt` and `timeout.txt`; it exits 2 when a mutant was missed and 3 on a timeout; `#[mutants::skip]` leaves a function out | read 5 Dec, not run by the Lead | DeepWiki's answer over `sourcefrog/cargo-mutants` |
| E29 | StrykerJS mutates a sandbox copy unless `inPlace` is set; `mutate` limits the files; `--incremental` reuses earlier results; `thresholds.break` is null by default, and a number there fails the run below it; `// Stryker disable` takes a reason after a colon. Its Vitest runner is `@stryker-mutator/vitest-runner`, enabled with `"testRunner": "vitest"`, and "Browser Mode is not supported". No repository of the owner's uses it: searched the two above | read 5 Dec, not run | DeepWiki's answer over `stryker-mutator/stryker-js`; `https://stryker-mutator.io/docs/stryker-js/vitest-runner/` |
| E30 | Turmoil 0.7.2: `Sim::host` takes a factory and `Sim::client` a future; `partition`, `repair`, `hold` and `release` act on links; `crash` stops a host and `bounce` restarts it; `Builder::rng_seed` seeds the run, and the seed is random by default; `turmoil::net` mirrors `tokio::net`; every host runs on one thread. Not found: whether a failing run prints its seed | read 5 Dec, not run | DeepWiki's answer over `tokio-rs/turmoil`; `https://docs.rs/turmoil/latest/turmoil/struct.Builder.html` |
| E31 | Bombadil drives a web page in Chromium and checks temporal properties written in TypeScript. Its README calls it "new and experimental". No seed option and no replay of a failing run was found. **Superseded the same evening by E35: this second-hand reading was stale** | read 5 Dec | DeepWiki's answer over `antithesishq/bombadil` |
| E32 | Hegel's Rust crate has built-in state machines: `#[hegel::state_machine]`, `#[rule]`, `#[invariant]` and `#[invariant(always_run)]`, `hegel::stateful::machine(model).steps(n).run(tc)`, 50 steps by default, `pool`, and `#[hegel::concurrent_state_machine]` with `run_concurrent`. A rule that fails `tc.assume` is dropped and not undone. An ordinary invariant runs on the first and last state and is sampled in between. Rules are synchronous. A failure can be rerun with `#[hegel::reproduce_failure("...")]` | read 5 Dec by a Sol helper with file and line for each, and spot-checked by the Lead | `hegeltest-0.52.6` and `hegeltest-macros-0.52.6` in the local Cargo registry; ledger at `tmp/practices-research/2026-12-05-hegel-state-machines/ledger.md` in the main checkout |
| E33 | Hegel's TypeScript package has the same: `hegel.stateful.StateMachine<S>` with `rules` and `invariants`, `run` and `runAsync` with `{ stepCount }` (50 by default), `{ check, alwaysCheck: true }`, `Pool`, and `tc.assume` dropping a step without undoing it. Its documentation says each test case enables a random subset of the rules. `tc.draw` takes one argument, so the pasted example's label argument is wrong; its stateful module has no concurrent runner | read 5 Dec by the Lead | `@hegeldev/hegel@0.4.10`, `dist/stateful.d.ts`, `dist/testCase.d.ts:109`, fetched from the npm registry |
| E34 | The owner's two repositories already write such tests, and their patterns are the ones worth teaching: a model kept apart from the code; identifiers drawn from pools or small ranges; refused calls made and asserted; counters for rare transitions that fail the run at zero; a model for a transport with no explicit state machine; one machine run against an in-process authority and a real worker. Hegel's own published skill does not teach state-machine tests | read 5 Dec by the same helper | switchboard at `3600024a` and codex-router at `4bada3459`; the ledger's sections R9, T9 and "Published Hegel agent skill" |
| E35 | A state-machine test of a four-method session manager ran with `@hegeldev/hegel@0.4.10`, counting each pair of operation and state only after its answer and resulting status were checked, and failing if any of the 20 pairs was never counted. On correct code, 200 cases of at most 30 steps passed with all 20 counted, the rarest 7 times and the commonest 1,209. With a completed session made startable it failed in four steps (create, start, finish, start). With cancel accepted on a running session that then stayed running it failed in three (create, start, cancel). With 2 cases the property held and the test failed on reach, six pairs uncounted. Raw output: `tmp/skill-reviews/2026-12-05-testing-design-review-1/context/round-13/poc-runs.txt` in the worktree. Bombadil 0.8.1 (released 4 December 2026, with a manual and a terminal driver) caught a deliberate violation on a local page, replayed it from its trace and shrank it | run 5 Dec by the Lead | scratch project, not kept in the repository; `tmp/practices-research/2026-12-05-bombadil-evaluation/work/logs/lead-*.log` in the main checkout |

Hypotheses, not findings: that the wording in E6 caused the sizes in E1 to E4; and that the same shape holds in the owner's other repositories. Only codex-router was measured.

## Authoring basis

`user-directed intent` for all nine runs. The measurements say why the intent is credible. None of them is a reproduced failure of an agent following the current skill text, and no reproduction was attempted. Proof posture: **drafted from user intent; behavior not yet evaluated**.

## Non-goals

- A skill that audits a repository's verification and review method: its review file, its review skill and its verify skill. The owner asked for it ("audit repos' skills for verification and review methodology"), so that ask stays **open**, not delivered. The owner agreed on 5 December to stage it as the next design set (D21). The Lead owns it; it starts once the owner has settled the review design on `docs/wip/2026-12-04-verification-and-review-pages/review.html`, and it takes the agent-collaboration repository first, the one measured here under its local name, codex-router.
- Offering Hegel's skills for selection on their own, or editing their text. They are reached only through `practices-testing`, and a pin moves only after the new text has been read in full.
- Setting up Hegel, or any property library, in a repository, and making every repository have one today. The standard says which library a claim uses and returns a missing one as a gap; adding it is that repository's work, under its own assignment.
- A placement rule for Swift tests that aren't unit tests. The standards name a place only for Swift's unit tests; run 7 leaves the rest to the repository's convention, and a rule is the owner's to add.
- `role-reviewer` and a trusted review rubric (run 1 of the parked set).
- `practices-verification`, `practices-verification-maintenance` and `design-verification`. Verification already has its skills; this set adds the contrast with testing in one place only.
- Any repository's five-tier text, its lanes, or its tests. Removing the per-change accounting of every tier and running the audit on codex-router are follow-up work in those repositories.
- A script that counts tests. The first audit states its commands; a script is earned when a second audit repeats them.
- Lint or sunstack rules for the new standards. A later phase.
- Skill text about Bombadil, in this revision. The owner decided on 5 December that it is not dropped: it is a follow-up in this work, to be properly evaluated first (D32). A Sol helper's evaluation is in progress, and what the skills should teach about it is designed after that evaluation is read.
- Installing a mutation tool or a simulation in any repository, and a mutation score as a merge gate anywhere. A repository without the tool owes no run.
- A simulation library for TypeScript. None is named; the practice's item about a controlled network and clock applies in any language.
- Changing the test principle for these additions. What a mutation result shows is taught once, in a shared reference that `practices-testing` and `audit-tests` both load.
- Any change to frozen `sunstack-workflow-v1`.
