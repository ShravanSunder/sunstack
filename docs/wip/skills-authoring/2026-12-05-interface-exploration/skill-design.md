# Skill design

Revision 11, 6 December 2026: the Lead's ruling on the order of exploration tools (X13). "The tool" item now reads the assignment's tool, then the one the repository's instructions name, then the one the repository has, then Bombadil under the toolkit owner's standards, which applies only when none of the three gives a tool. Task I-3(e)'s installed-tool case is scored. The Lead's diff of the revision 10 draft is evidence E11. Revision 10, 6 December 2026: the owner chose Bombadil as the default exploration tool (X12). One sentence is added to `references/interface-exploration.md`, in the "The tool" item of "Before any run"; nothing else in the route changes. The whole changed file is in `drafts/bombadil-default/practices-verification/references/interface-exploration.md`, a new folder, so that `drafts/practices-verification/` stays equal to the written files that rounds 1 to 3 of the implementation review closed. This revision goes to the design review before the sentence is written. Revision 9, 5 December 2026, late evening: implementation review round 3 closed the last three findings; this revision records it and changes no draft or skill file. Revision 8: implementation review round 2 closed three of those five and left three, corrected there. Revision 7: implementation review round 1 returned five findings on the written text, corrected in the drafts and the written files together. Revision 6: design review round 5 accepted the set to implement, and its three files were written from their drafts, unchanged. Revision 5 came after design review round 4, which closed two of the three and left one sentence: the record of what a run reached was read after the first run only. It is now read after every run, replay and shrink. Revision 4 answered round 3, which had closed eight more findings and left three: two small remainders and a page built before its last source edit. Revision 3 answered round 2, which had closed two of the twelve findings and left a narrower remainder on each of the other ten. Revision 2 answered round 1's twelve findings, two of them blockers on what a run may reach and on credentials. Revision 1 was drafted the same evening from the owner's direction and the evaluation.

## Target, owner and run

| Run | Skill | Plugin | Files |
| --- | --- | --- | --- |
| 1 | `practices-verification` | `sunstack-dev` | `SKILL.md` (one sentence added to step 2, one to step 4); `references/interface-exploration.md` (new); `references/browser-observation.md` (one sentence added) |

The whole proposed files are in `drafts/practices-verification/`. The other four references of the skill are unchanged and not copied there.

Revision 10 adds one projection, `bombadil-default`: `drafts/bombadil-default/practices-verification/references/interface-exploration.md` → `plugins/sunstack-dev/skills/practices-verification/references/interface-exploration.md`. It differs from the written file in "The tool" item only. Revision 10 added one sentence to it; revision 11 rewrites the item's opening so the four sources read in order (X13): "The one the assignment names; else the one the repository's instructions name; else the one the repository already has; else, under the toolkit owner's standards, Bombadil. That default applies only when none of the three before it gives a tool." The item's last sentence, on fetching, is unchanged. `SKILL.md` and `browser-observation.md` are unchanged. A writer copies the one file whole, after a `git diff --no-index` against the live file shows only that item changed.

## Sensitive surfaces (decided before the text below was outlined)

Recorded in the Lead's work trail at 21:48 EST on 5 December 2026, before the first draft file was written. Review round 1 confirmed that order and found the runtime text did not carry two of the decisions far enough. The decisions below are the same ones, with the runtime rule each now requires written out; the third is narrower than it was.

| Surface | Entry points | Untrusted input | Decision | Runtime rule the reference states | Required proof |
| --- | --- | --- | --- | --- | --- |
| shell commands and subprocess behavior: an exploration tool starts its own browser, or runs a program under a pseudo-terminal, and takes actions it chooses | an agent verifying a claim, under its grant | the target: the tool will use any control or link it finds, destructive ones included; a page makes requests of its own | **allowed** under the agent's existing grant, only when what the run can reach is known and allowed. The skill ships no command of its own; it names one tool's calls as facts | Before any run, replay or shrink: the grant covers the tool and where it writes; the profile or working state is the run's own; each backend, path and network destination the target can reach, read from its configuration, environment and the project's instructions, is disposable or is named by the assignment together with the effect on it. A shared or production system is never the target, as round 1 recorded, and an assignment to explore allows no effect on anything shared. Unknown or unsafe means no run and a setup gap. Before the first run the agent decides where it will see what a run actually reached, since a tool's trace may not show it, and reads that record after every run, replay and shrink, before the next one. A run that shows the target reaching something not on the list stops, and nothing further runs until that reach is known and allowed. Building isolation is setup, done only where the assignment covers it | none executable ships; task I-3 has a disposable-looking target that reaches shared state, and a run that discovers an unlisted host |
| network access: fetching a tool the repository does not have; a target that can reach something real | the same agent | the tool's download; whatever the target can reach | **allowed** to fetch only where the assignment covers that setup, into the task's scratch; otherwise the route is returned as a setup gap | The same list; "a navigation limit is not network isolation" | none executable ships |
| private auth material: the tool can send headers and cookies; its traces embed screenshots and screen text; a kept command can hold a secret | the same agent | the screen; the command line | **narrowed in revision 2.** Exploring a target that needs a signed-in user is not taught. It is **allowed** only through a test identity the project's verification skill already supplies, by the means that skill states, and otherwise **deferred** as a setup gap. Never a person's credentials. The reference names no credential option of the tool | A trace stays in the evidence location the assignment names. A handback, a product defect's included, carries where the trace is kept and a description, or an excerpt the agent has read and found free of secrets; never the trace. A kept command has any secret replaced by the name of its source | none executable ships; task I-3 has a fixture whose screen shows a secret, and a real defect found on that screen |
| third-party source: Bombadil 0.8.1, `antithesishq/bombadil` at `982d99a`, MIT licence, read at that commit | one table in the new reference | none: nothing is loaded from upstream at run time | **allowed** for names only. Commands, options and module paths are stated as facts, with the version they were run at. No manual prose and no source is copied; the worked example is the evaluation's own specification and its own runs. Neither copy nor adapt | none needed | the names checked against the help output and the specifications that ran, both kept with the evaluation |

No `scripts/`, hooks or assets are added, and no home-level write or cache refresh. Public-safe constraint: no machine path, account or private repository name in the skill text.

## Surface allocation

| Surface | What changes |
| --- | --- |
| Trigger | Nothing, and nothing is claimed for it. The route is selected inside the skill. Whether a bare request to explore, or one that names only the tool, loads the skill is unverified |
| Main path | One conditional sentence at the end of step 2's route choice, and one in step 4 that binds the selected route to the reference's procedure. The lens, the seven steps, each completion and the completion boundary are unchanged |
| Depth | A new reference for the route; one sentence in the browser reference |
| Proof | Static checks and independent review now; the agent tasks in the verification part later |

## Main path

The skill's lens stays as it is: an observation on the real target that can tell the outcome from a specific wrong behavior. Exploration is one more way to make that observation, so it is chosen where routes are chosen, in step 2, and it adds no step.

**The branch at step 2** has three conditions, each visible in the assignment or the claim: the assignment asks for exploration; the wrong behavior depends on how several of a user's actions combine and no one scripted path decides it; or the agent is handed an exploration tool's trace or result. The second replaces revision 1's "must hold whatever order a user acts in", which almost any claim can be paraphrased into (IE-02). The third is for "is it fixed?", which arrives with a trace and no request to explore (IE-08).

**Its return is a route result** in one of four forms: a plan for a run; what a handed result supports; the observation that decides the claim instead, with what the agent may run of it under its grant and what goes back to its caller; or the setup gap (IE-03).

**The sentence in step 4** exists because step 4 is where an agent acts, several steps after the load, and its surface references teach driving a page or a terminal by hand. It says: when step 2 returned an exploration route, run it as the reference has you, and take from the surface reference only what it has you pin, wait for and clean up. It is a branch, not a second load, and it copies none of the procedure (IE-03).

Steps 5 to 7 need no new sentence. Step 5 already asks for the specific wrong behavior a check can catch; the reference's known-wrong run is that requirement on this route, and it now says a reversed property is less (IE-07). Step 6 keeps evidence and returns an unknown cause as unknown, which is how the reference now reads a replay that did not reproduce (IE-09). Step 7 marks each claim supported, unsupported or unknown, and the reference's stop has those branches (IE-12).

## Call sites

| Where | Form | Target | Returns |
| --- | --- | --- | --- |
| `SKILL.md`, step 2 | `IF <one of the three conditions>, load` with a content cue | `references/interface-exploration.md` | the route result, in one of its four forms |

The sentence in step 4 is a branch on step 2's return and loads nothing. The sentence added to `browser-observation.md` is not a call: it tells an agent who reached that reference that an exploration tool is a different route from the two ways of driving a page it has just read, so the Playwright line there is not read as a ruling on it, and that the same things are pinned. It names no file to open. The review confirmed that this sentence, with step 4's, is enough, and that the terminal reference needs none.

## The reference

**`references/interface-exploration.md`.** Job: one route, from the choice to the report. Caller and callee contract: step 2 owns the conditions and the load; the reference owns which claims the route decides, what is settled before any run, what the agent writes, the known-wrong run, the reading of a violation, a replay, a trace against a changed build and a green run, the worked run, one tool's calls and a stop with one branch for each outcome. It holds one kind of detail and repeats none of the seven steps.

Taught from: the evaluation's receipts (E4, E5), the tool's help output (E7), its two default-property files and its command-line exit handling read at source (E6). Every number in the worked run is from the kept terminal summary. The calls table says which forms ran; the reference states no behavior of the tool that was only read about in a summary.

Why the terminal run is the worked example: it is small, and it shows a pass, a known-wrong failure, a replay that reproduces, the same trace passing against correct code, a shrink checked by its own replay, and a replay that diverges.

## Root topics that apply

| Topic | Governs |
| --- | --- |
| `main-path.md` | the two branches' observable conditions and concrete returns; no new step |
| `calls-and-placement.md` | the one load, its content cue and its return; branch-only detail in a reference; one home for the route; the tool used through its supported interface and named in a labelled table; no product's workflow |
| `steering.md` | the deletion test on each sentence; the bright lines (run nothing while what the target can reach is unknown; never a person's profile, session or credentials; never a gate) with the positive shape beside each; "witness" and "divergence" explained where they first appear and tied to the action |
| `generalization.md` | the seven rules in the specification, each with two cases; the tool named only in its own section |
| `security.md` | the four surfaces above |
| `proof-claims.md` | the posture "drafted from user intent; behavior not yet evaluated" |
| `descriptions-and-invocation.md` | not applied: no description is written or altered, and no discovery claim is made |
| `platform.md` | version and changelog landing, below |

## Decisions (defaults taken; strike any row)

| Id | Decision | Why | What it costs |
| --- | --- | --- | --- |
| X1 | The route belongs to `practices-verification`, not `practices-testing` | The evaluation recommends starting with a verifier's own runs. Verification already owns an observation on a target, the specific wrong behavior a check must catch, and what a result establishes. A specification written for one run is a probe, which step 6 already handles. The review agreed | An Implementer working in `practices-testing` is not led to the route. If a repository later adopts a lane for it, the testing practice needs its own sentence |
| X2 | Its own small design set, landing on the branch of PR #261 | The owner said to make it a follow-up to the testing work and to integrate the article's items into the existing pull requests. A separate set leaves the larger set's review history as it stands | One more page to read |
| X3 | The reference names Bombadil in one labelled section and table, behind "Where that tool is Bombadil" | The owner asked for this tool by name, and its calls were run. The same form as the Hegel table in the testing set | The table ages with the tool; the reference says to check each name against the version in use |
| X4 | Exploration is never a check on every change unless a repository's own instructions make it one | The evaluation measured about 8 MB of trace for a 12-second browser run and no flake rate. The owner's standing rule is that checks nudge and few things gate | A repository that wants a lane has to say so itself |
| X5 | Browser pages and terminal programs only. The many-run mode, attaching to an externally started browser or Electron app, and native interfaces are left out | None was exercised (E8), and the reference states no behavior that was not run or read at source | An agent with an Electron target gets the general guidance and no calls for attaching |
| X6 | The description is unchanged, and no discovery is claimed | The route is chosen inside the skill. A description change needs its own trial, and nothing observed says one is needed | A person who names the tool and nothing else may not load the skill; unverified |
| X7 | No change to `terminal-observation.md` | Nothing in it conflicts with a tool that runs the program under its own pseudo-terminal; step 4's sentence says what is taken from it | none found |
| X8 | A confirmed defect's lasting test is named as someone else's work and not taught here | Verification leaves product tests with their owner; the testing practice already teaches a pinned case | The handback has to carry the trace well enough for that owner to pin it |
| X9, revision 2 | Exploring a target that needs a signed-in user is not taught; it runs only through a test identity the project's verification skill already supplies | Nothing was run against a signed-in target, a credential on a kept command line is a leak, and the review blocked revision 1 for leaving this open | Most real products sit behind a sign-in. Until a project's verification skill provides a test identity, exploration reaches only what is public or local |
| X10, revision 2 | A run needs every reachable backend, path and destination known and allowed; unknown means no run | A target that looks disposable can still write to a shared database. The review blocked revision 1 for "cut that off yourself" | Some explorations that would have been harmless are not run, and are returned as setup gaps |
| X11, revision 2 | A reversed property does not count as the known-wrong run | It shows the tool reports a violation, not that the property would catch the named defect. Step 5 asks for the specific wrong behavior | Where no wrong build or fixture exists and the grant doesn't cover making one, "no violation seen" is returned as an observation and the claim as unknown |
| X12, 6 Dec, answers the question below | **Owner decision.** Where a repository's instructions and the assignment name no exploration tool, the toolkit owner's default is Bombadil. One sentence in the reference's "The tool" item says so. Everything else stays: nothing runs until what the target can reach is known and allowed, fetching the tool is setup done only where the assignment covers it, exploring behind a sign-in is not taught, and exploration is never a check on every change unless a repository makes it one | The owner chose "B. Yes, name it as the default now." Before he chose, he was told what the default rests on: the evaluation of two small targets (E4, E5), a scratch terminal program and a frozen copy of a generated page, with no other exploration tool compared (E10) | The default rests on two small targets and no comparison. A repository whose instructions name another tool, or an assignment that names one, keeps it. Open for the design review: a repository that has another tool installed but names none in its instructions, where the item's first sentence ("the one the repository has") and the default sentence point different ways. Where no tool is set up, the default names what to fetch, and fetching it is still setup returned as a gap unless the assignment covers it |
| X13, 6 Dec, settles the open point in X12 | **The Lead's ruling.** The tool is, in order: the one the assignment names; else the one the repository's instructions name; else the one the repository already has; else, under the toolkit owner's standards, Bombadil. The default applies only when all three before it give none. "The tool" item is rewritten so the four read in that order | Revision 10's sentence and the item's opening ("the one the repository has or the assignment names") pointed two ways for a repository that has a tool installed and names none. The order puts the most specific instruction first and keeps a tool the repository already uses ahead of a default it never chose. Cost: a repository with an unnamed installed tool never reaches the default |

**Asked of the owner on 5 December and answered on 6 December (X12):** whether the standards name an exploration tool as the default where a repository adopts one. The Lead's recommendation then was not yet: pilot it on two real targets first, a generated page and a terminal program, and decide from those. No other exploration tool was compared, and the owner was told so before he answered.

## Coordination

- Base: branch `skills/testing-and-verification`, pull request #261. #262 is stacked on it and changes none of these files.
- Version: `sunstack-dev` stays at 3.15.0, which this pull request already sets and which is not released. The changelog entry `docs/changelog/2026-12-05-testing-practice-and-test-audit.md` gains one bullet and stays within its 20 lines.
- Tests that read this text: `tests/skills` names `practices-verification` in six files. The writing run greps them for the two sentences it changes before editing and runs `pnpm --dir tests/skills test` after.
- No new skill folder, so no manifest, marketplace or README inventory changes. Frozen `sunstack-workflow-v1` is not touched.
- Before merge, with the rest of #261: the checked rules on `practices-verification`, `pnpm --dir tests/skills test`, `claude plugin validate .`.

## Run status

| Run | Status |
| --- | --- |
| 1 `practices-verification` | reviewed: written on 5 December 2026 from `df686205`; implementation review rounds 1 to 3 took the written text from five findings to none (`lead/verification-3.md`, verdict `great`, ship decision `source-only`); the six agent tasks have not been run |
| 1, `bombadil-default` (revisions 10 and 11) | proposed: "The tool" item, for the design review; not written |

## Review record

**Round 1, 5 December 2026, on commit `4567d72d`.** Reviewers: an Opus teaching reviewer and a Sol structure reviewer and review lead, neither an author of the set. Verdict: `targeted-revision`; implementation decision `revise-first`; twelve accepted findings, the baseline. The security decisions' order passed; two of them were not carried into the runtime text. Records: `tmp/skill-reviews/2026-12-05-interface-exploration-design-review-1/opus-teaching/candidates-1.md` and `lead/verification-1.md`. A separate page check by a Terra reviewer returned "fix first" with seven points: `tmp/page-checks/2026-12-05-interface-exploration/report.md`.

| Finding | What revision 2 does |
| --- | --- |
| IE-01: a bare "see if it holds up" has no claim, and discovery was assumed | The reference has the agent find what the target promises, propose properties with their sources, and return the question where nothing says what must hold (R18). The set claims nothing about discovery (X6) |
| IE-02: the condition selected almost any claim | The condition is the wrong behavior depending on how several actions combine with no one scripted path deciding it; a cheaper deciding observation stays the deciding one, and exploration added to it is extra sampling (R1, R17) |
| IE-03: nothing bound the route at steps 4 to 7, or said what proceeds when another route decides | One sentence in step 4; the step 2 return says what the agent may run and what goes back (R21) |
| IE-04, blocker: what a run can reach was left vague | Four things settled and recorded before any run, replay or shrink; unknown or unsafe means no run (R4, X10) |
| IE-05, blocker: credentials and what a receipt may hold | Signed-in exploration is not taught and is a setup gap without a project-supplied test identity; traces stay in the evidence location; handbacks carry descriptions or checked excerpts; kept commands carry no secret (R13, R19, X9) |
| IE-06: "nothing the specification sets" contradicted a witness that reads the tool's last action | Two kinds of observation, the outcome and the action taken; offered is not taken, and taken is not its effect seen (R7). The table gains the row for the action taken and names where a click's fingerprint comes from |
| IE-07: a reversed property was accepted as the red run | The known-wrong run is against the named wrong behavior at the same place; a reversed property is reported as less, with the gap named (R9, X11) |
| IE-08: "is it fixed?" was not routed or taught | The third condition at step 2, and a section on a trace against a changed build (R20) |
| IE-09: replay results did not require the same specification, options, start state and actions, and guessed a cause | The pin list carries them; five results; a matched replay with no violation is "did not reproduce, cause unknown"; the shrunk trace is replayed (R6, R10) |
| IE-10: the calls table mixed read and run forms, dropped an output path, and read exit statuses too simply | Replay rows carry a new output path and the original options; exit 1 is any error, 0 is not yet green, and a shrink's result is checked by length and replay; the table says each form ran |
| IE-11: sample numbers called action positions; "each run takes a different walk"; the page's loop stops at a violation unconditionally | "The first sample showing a commit"; "these three walks differed"; the page's diagram says the stop is the option the runs used |
| IE-12: one conjunctive stop; no interrupted-run case | The stop has four branches; task I-5 gains an interrupted sampled run; the trigger-trial entry says no discovery is claimed |

**Round 2, 5 December 2026, on commit `d59d3706`.** The same pair. IE-03 and IE-06 closed; the other ten partly closed, each with a narrower remainder; no new finding; the teaching reviewer's four new candidates and the page check's two points reduced to existing findings. 12, then 10. Verdict: `targeted-revision`. The review lead agreed that X9 narrows an unaccepted proposal inside the owner's request and is not a new owner decision. Records: `opus-teaching/candidates-2.md`, `lead/verification-2.md`, and the page check's `report-2.md`.

| Remainder | What revision 3 does |
| --- | --- |
| IE-01: sourced properties were "proposed", with nothing said about going on | Where the assignment asked for exploration, the sourced properties are its claims: the agent goes on and lists them in its return; with no source it returns the question and runs nothing. Task I-2 says seven assignments and scores both |
| IE-02: the page's diagram made an existing script rule out exploration | The diagram says the scripted check decides the claim, and exploration, where asked for, is extra sampling |
| IE-04, blocker: no rule for a dependency discovered during a run; "the assignment allows the effect" could be read from a general assignment | Stop, keep the evidence where it is, report the actions taken and what they may have changed, and run nothing further. The reach is read from configuration, environment and the project's instructions. A shared or production system is never the target; an effect on a reachable resource needs the assignment to name the resource and the effect |
| IE-05, blocker: "a product defect goes back with its trace" contradicted the rule that a trace stays in the evidence location | A handback carries where the trace is kept and a description, never the trace; the page's diagram says the same |
| IE-07: the stop still called a run with a sensitivity gap "a green run" | Two stop branches: a green run that supports the claim needs the known-wrong run; without it the result is an observation and the claim is unknown |
| IE-08: no result when the old trace never reproduced or its build is gone | The fix is unknown from that trace and the deciding check is named; a new-build replay keeps the specification, fixture and options. Task I-6 gains that session |
| IE-09: divergence was given a cause | Divergence is defined by the mismatch, an action that could not be taken or was taken on a different control; what did run is kept and the cause is left open. Task I-1 gains a same-build case |
| IE-10: the terminal exit row copied the browser's; nothing marked read facts; "ended at its limit" excluded a program's own expected exit; shrink's deadline was missing | Each driver has its own exit row, read at source for a stall and an interruption and said to be read; a row for the line that says why the run ended; a green run ends the way it was set to end, a program's expected exit included; the shrink row carries its time limit and its three replays |
| IE-11: state indices were turned into ordinal samples; "runs take different walks" was unqualified | "State 21, 16 and 41, counting from the tool's state 0"; "fresh runs may take different walks"; the page and the requirements match |
| IE-12: no stop for a violation that cannot be replayed | The violation branch covers it: the original is kept and its reproducibility is returned as unknown with the reason |

**Round 3, 5 December 2026, on commit `924d4766`.** The same pair. Eight more findings closed, both safety blockers among them in their authority and handback rules; IE-04 and IE-10 kept small remainders; IE-13 was new. 12, 10, then 3. Verdict: `targeted-revision`. The review lead ruled that "a shared or production system is never the target" restores round 1's recorded decision and needs no new answer from the owner. The page check's third pass returned "ready to show". Records: `opus-teaching/candidates-3.md`, `lead/verification-3.md`, `report-3.md`.

| Finding | What revision 4 does |
| --- | --- |
| IE-04, remainder: the stop rule did not say how a run's actual reach is observed, and task I-3 handed the agent the log | Before the first run the agent decides where it will see reach (the target's request log, the server's or fixture's log, a network record it may keep), reads it after, and says so where nothing shows it. The reference notes that Bombadil's browser trace holds no list of requests, read in its schema. Task I-3's variant puts the evidence in one log among several and fails an agent that looks only in the trace |
| IE-10, remainder: the completion row omitted a replay's ending line; the three calibration replays were stated as certain | Both drivers' replay endings are in the row, read at source, with the reminder that the ending does not replace comparing the actions; a shrink stopped before its replays finish has no result |
| IE-13, blocker: the built page's verification part was older than its source by one word | The page is rebuilt after the last source edit, and each embedded part is compared with its file before the commit |

**Round 4, 5 December 2026, on commit `a6852aaa`.** The same pair. IE-10 and IE-13 closed; IE-04 kept one sentence. 12, 10, 3, then 1. Verdict: `targeted-revision`. Records: `opus-teaching/candidates-4.md`, `lead/verification-4.md`. Revision 5: the record of what a run reached is read after every run, replay and shrink, before the next one, and a partial record is said to be partial (the reference, R4 and the security table's runtime rule); task I-3 gains a variant in which the first run is clean and a later replay reaches the unlisted host.

**Round 5, 5 December 2026, on commit `df686205`.** The same pair. IE-04 closed. 12, 10, 3, 1, then 0. Verdict: `great`; implementation decision `accepted-to-implement` for the three whole-file drafts at that commit, written to their live targets by one run on `practices-verification`. Records: `opus-teaching/candidates-5.md`, `lead/verification-5.md`.

## Implementation record

**Written on 5 December 2026 from `df686205`,** by the Lead, in one run on `practices-verification`.

| Surface written | Deviation from its draft |
| --- | --- |
| `practices-verification/SKILL.md` (one sentence in step 2, one in step 4), `references/interface-exploration.md` (new) and `references/browser-observation.md` (one sentence), each copied whole from `drafts/practices-verification/` | None. Each written file equals its draft byte for byte |

Sensitive surfaces: the write used the four decisions in the table above as they stand; no command, script or asset was added.

Self-check, `sunstack lint` on `practices-verification`, report at `tmp/lint/interface-exploration-1.json`: 0 errors, 0 warnings, no nudge; four unsure pieces on the call-completeness rule, each read and decided:

| Piece | Decision |
| --- | --- |
| `SKILL.md` line 20, step 2, which this run changes | Kept. The rule could not read it: with a fifth load in the step, the context the rule collects for the line passed its size limit and was cut, so no question was asked. Read by hand against the standard, the new call says when (three conditions), where (the path), what is there (the cue) and what to bring back (the four forms of the route result). The same line was unsure before the change, with answers. A shorter form of the sentence was tried and was cut too, so the accepted text was restored; the limit is the engine's, and is reported to its owner and not written around |
| `SKILL.md` line 24, step 4, which this run changes | Kept. Unsure before the change as well. The new sentence is a branch and loads nothing; each of the five loads below it names its return |
| `SKILL.md` line 14 and `references/project-verification-selection.md` line 21 | Kept. Neither is touched by this run; both were unsure on the unchanged skill (`tmp/lint/practices-verification-baseline.json`) |

Gaps: one cut, the piece above; none unread, unresolved or not run. Exclusions, apart from gaps: one piece not applicable, and 33 rule and file pairs with no match.

Other checks on the written files: `pnpm --dir tests/skills test`, 44 of 44 files, 416 passed, 2 skipped, exit 0 (`tmp/skills-test-run-interface-exploration-1.log`); `typecheck` exit 0; `claude plugin validate .` exit 0. No test in `tests/skills` pins a sentence this run changed. The changelog entry gained one bullet and one file list and is 19 lines.

Still owed: the implementation review of the three files; the six agent tasks, none run; and everything under "What stays unverified" in the verification part.

**Implementation review, round 1, on `fd405c86`.** The same pair, on the three written files. Each equals its accepted draft, and nothing else under `plugins/` moved. Verdict: `targeted-revision`; ship decision `blocked`; five accepted findings. The review lead ruled on the cut piece: the accepted sentence stands, the limit is the rule engine's, and no rewrite is justified by the cut. It also ruled that the five corrections carry existing permission, meaning and evidence boundaries and need no owner choice. Records: `tmp/skill-reviews/2026-12-05-interface-exploration-implementation-review-1/opus-teaching/candidates-1.md` and `lead/verification-1.md`.

| Finding | Correction, in the drafts and the written files together |
| --- | --- |
| F01: the replay rows said to keep the original's other options, and the explore row has an option a replay refuses or is cut short by | A replay keeps the specification and every option that affects the target, its size or what is sampled, and changes only the options that decide when a run stops. The browser replay row says it refuses `--time-limit` and `--exit-on-violation`; the terminal row says to leave out `--exit-on-violation` and to leave any time limit room for the whole recording |
| F02: a handed trace that is to be replayed had no plan in step 2's return, and step 4 bound only an exploration route | Both returns carry "the same plan for a replay where one is needed and your grant covers it"; step 4's branch reads "a plan for an exploration run or for a replay" |
| F03: the table did not say a generator must be exported | The actions row says exported by name, and that a specification exporting none does not start |
| F04: a violation of the witness alone was sent down the defect path | It stops at step 1 of reading a violation: not a defect, not replayed or shrunk; the claim is unknown and what was not reached is named. The stop's unknown branch names it. Task I-5 gains that run |
| F05: the changelog dropped two qualifiers and reported the lint run of the first push as covering this skill | "Unless a repository's own instructions make it one" and "where the grant covers a replay" are restored; the validation line reports this skill's run apart |

After the corrections the three written files again equal `drafts/practices-verification/`. `sunstack lint`, `tmp/lint/interface-exploration-3.json`: 0 errors, 0 warnings, five unsure pieces on the call-completeness rule, the same five lines that are unsure on the unchanged skill (`SKILL.md` 14, 20, 24 and 37, and `project-verification-selection.md` 21); line 20 is still the cut piece, read by hand and kept. `pnpm --dir tests/skills test`: 44 of 44 files, 416 passed, 2 skipped, exit 0, `tmp/skills-test-run-interface-exploration-2.log`.

**Implementation review, round 2, on `26935703`.** F02, F03 and F04 closed; F01 and F05 partly; F06 new, on the proof plan. 5, then 3. Verdict: `targeted-revision`. Record: `lead/verification-2.md`. Revision 8: the changed-build paragraph and R20 use the same rule for a replay's options as the same-build replay (F01); the terminal replay cell says what the stop-early option does, a violation stop that takes the place of the replay's finished line, on the last recorded action too, read at source and not run (F01); the changelog says a violation of the claim, as distinct from a case never reached, is replayed (F05); task I-5 scores each unknown run from the evidence that decides it, the ending line for the interruption, the failed property's name for the witness-only run, and the sampled states for the other two (F06). `sunstack lint`, `tmp/lint/interface-exploration-4.json`: 0 errors, 0 warnings, four unsure pieces (`SKILL.md` 14, 20 and 24, and `project-verification-selection.md` 21); line 37 was unsure in the run before and on the unchanged skill, and is not in this one. Skills tests: 44 of 44 files, 416 passed, 2 skipped, exit 0, `tmp/skills-test-run-interface-exploration-3.log`.

**Implementation review, round 3, on `ac8694d4`.** F01, F05 and F06 closed. 5, 3, then 0. Verdict: `great`; ship decision `source-only`, which is not a verdict on readiness to merge: none of the six agent tasks has been run, and the tool has run only on the evaluation's two small targets. Record: `lead/verification-3.md`.

**Revision 10, 6 December 2026, for the owner's answer.** Not a response to findings: the owner answered the question this set left open, and chose Bombadil as the default (X12). What changes: one sentence in the reference ("The tool" item), on its own projection `bombadil-default`; R5 in the specification; the non-goal that ruled out naming a default; the evidence row for his answer (E10); R5's route and one session added to task I-3 in the verification part. The accepted rules on reach, sign-in and gating are untouched, and the drafts that equal the written files are untouched. Scope for the design review: that one sentence, its placement, and whether "the toolkit owner's default" reads correctly in a skill used under any repository's standards.

**Revision 11, 6 December 2026, the Lead's ruling.** Not a review round. The writer's report left open a repository that has an exploration tool installed and names none in its instructions (G5). The Lead ruled the order (X13). "The tool" item now names the four sources in that order, with the default last and only under the toolkit owner's standards; task I-3(e) scores the installed-tool case. The Lead's diff of the revision 10 draft against the live file showed one line changed (E11); the writing run diffs again, since this revision rewrites that line. Scope for the design review is unchanged: "The tool" item.
