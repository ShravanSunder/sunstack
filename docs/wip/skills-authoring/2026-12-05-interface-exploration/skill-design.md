# Skill design

Revision 1, 5 December 2026, evening. One run. Drafted from the owner's direction and the evaluation in the requirements part; not yet reviewed.

## Target, owner and run

| Run | Skill | Plugin | Files |
| --- | --- | --- | --- |
| 1 | `practices-verification` | `sunstack-dev` | `SKILL.md` (one sentence added to step 2); `references/interface-exploration.md` (new); `references/browser-observation.md` (one sentence added) |

The whole proposed files are in `drafts/practices-verification/`. The other four references of the skill are unchanged and not copied there.

## Sensitive surfaces (decided before the text below was outlined)

Recorded in the Lead's work trail at 21:48 EST on 5 December 2026, before the first draft file was written.

| Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- |
| shell commands and subprocess behavior: an exploration tool starts its own browser, or runs a program under a pseudo-terminal, and takes actions it chooses | an agent verifying a claim, under its grant | the target: the tool will use any control or link it finds, destructive ones included | **allowed** under the agent's existing grant, only against a disposable instance the agent started or the assignment names, never a shared or production target and never a person's browser profile or session. The skill ships no command of its own; it names one tool's calls as facts | none executable ships |
| network access: fetching a tool the repository does not have; a target that can reach something real | the same agent | the tool's download; whatever the target can reach | **allowed** to fetch only where the assignment covers that setup, into the task's scratch; otherwise the route is returned as a setup gap. The reference says a navigation limit is not network isolation | none executable ships |
| private auth material: the tool can send headers and cookies; its traces embed screenshots and screen text | the same agent | the screen | **allowed** with a test credential the assignment supplies, never a person's. A trace is treated as holding whatever was on screen: it stays in the evidence location, and only excerpts go into a report | none executable ships |
| third-party source: Bombadil 0.8.1, `antithesishq/bombadil` at `982d99a`, MIT licence, read at that commit | one table in the new reference | none: nothing is loaded from upstream at run time | **allowed** for names only. Commands, options and module paths are stated as facts, with the version they were read and run at. No manual prose and no source is copied; the worked example is the evaluation's own specification and its own runs. Neither copy nor adapt | the names checked against the help output and the specifications that ran, both kept with the evaluation |

No `scripts/`, hooks or assets are added, and no home-level write or cache refresh. Public-safe constraint: no machine path, account or private repository name in the skill text.

## Surface allocation

| Surface | What changes |
| --- | --- |
| Trigger | Nothing. The description, "Use when checking a declared behavior on its target, challenging proposed proof, or building or maintaining an assigned verification driver", already covers a request to explore a target, and the route is selected inside the skill |
| Main path | One conditional sentence at the end of step 2's route choice. The lens, the seven steps, each completion and the completion boundary are unchanged |
| Depth | A new reference for the route; one sentence in the browser reference |
| Proof | Static checks and independent review now; the agent tasks in the verification part later |

## Main path

The skill's lens stays as it is: an observation on the real target that can tell the outcome from a specific wrong behavior. Exploration is one more way to make that observation, so it is chosen where routes are chosen, in step 2, and it adds no step.

The branch: "IF the assignment asks you to explore a browser page or a terminal program, or the claim is something that must hold whatever order a user acts in". Both halves can be seen in the assignment or the claim, and the work changes when either holds: the agent writes a property and a witness instead of driving one path. Its return is a route decision the next steps use: the property and its source, the actions offered, the witness, the pinned target and budget, and what a green run will and won't establish; or the route that owns the claim instead; or the setup gap.

Steps 4 to 7 need no new sentence. Step 4 already has the agent drive the action and see the consequence where a user would, and keep a probe in scratch. Step 5 already asks for a known-good and a known-bad case; the reference's red run is that, made a condition of counting a green one. Step 6 already keeps evidence and names the kind of gap. Step 7 already narrows each claim to what was shown. The reference says, in its Return, that its later sections apply as those steps are reached.

## Call sites

| Where | Form | Target | Returns |
| --- | --- | --- | --- |
| `SKILL.md`, step 2 | `IF <the condition above>, load` with a content cue | `references/interface-exploration.md` | the property and its source, the actions offered, the witness, the pinned target and budget, and what a green run will and won't establish; or the route that owns the claim; or the setup gap |

The sentence added to `browser-observation.md` is not a call. It tells an agent who reached that reference by step 4's own browser branch that an exploration tool is a different route from the two ways of driving a page it has just read, so the Playwright line there is not read as forbidding it, and that the same things are pinned. It names no file to open.

## The reference

**`references/interface-exploration.md`.** Job: one route, from the choice to the report. Caller and callee contract: step 2 owns the condition and the load; the reference owns when the route fits, what the agent writes, the red run, the reading of a violation, a replay and a green run, the worked run, one tool's calls and a stop. Expected inputs: the claim with its wrong behavior and allowed alternative, the grant, and the tool. It holds one kind of detail and repeats none of the seven steps.

Taught from: the evaluation's receipts (E4, E5), the tool's help output (E7) and its two default-property files read at source (E6). Every number in the worked run is from `terminal-evidence-summary.jsonl`. The reference states no behavior of the tool that was only read about in a summary.

Why the terminal run is the worked example: it is small and it shows all five results in one place, a pass, a failure, a replay that reproduces, the same trace passing against correct code, and a replay that diverges. The browser run shows the same thing with a larger setup.

## Root topics that apply

| Topic | Governs |
| --- | --- |
| `main-path.md` | the branch's observable condition and concrete return; no new step |
| `calls-and-placement.md` | the one load, its content cue and its return; branch-only detail in a reference; one home for the route; the tool used through its supported interface and named in a labelled table; no product's workflow |
| `steering.md` | the deletion test on each sentence; the two bright lines (never a shared target or a person's profile; never a gate) and the positive shapes beside them; "witness" explained where it first appears and tied to the action |
| `generalization.md` | the six rules in the specification, each with two cases; the tool named only in its own section |
| `security.md` | the four surfaces above |
| `proof-claims.md` | the posture "drafted from user intent; behavior not yet evaluated" |
| `descriptions-and-invocation.md` | not applied: no description is written or altered |
| `platform.md` | version and changelog landing, below |

## Decisions (defaults taken; strike any row)

| Id | Decision | Why | What it costs |
| --- | --- | --- | --- |
| X1 | The route belongs to `practices-verification`, not `practices-testing` | The evaluation recommends starting with a verifier's own runs. Verification already owns an observation on a target, the known-good and known-bad pair, and what a result establishes. A specification written for one run is a probe, which step 6 already handles | An Implementer working in `practices-testing` is not led to the route. If a repository later adopts a lane for it, the testing practice needs its own sentence |
| X2 | Its own small design set, landing on the branch of PR #261 | The owner said to make it a follow-up to the testing work and to integrate the article's items into the existing pull requests. A separate set leaves the larger set's review history as it stands | One more page to read |
| X3 | The reference names Bombadil in one labelled section and table, behind "Where that tool is Bombadil" | The owner asked for this tool by name, and its calls were read and run. The same form as the Hegel table in the testing set | The table ages with the tool; the reference says to check each name against the version in use |
| X4 | Exploration is never a check on every change unless a repository's own instructions make it one | The evaluation measured about 8 MB of trace for a 12-second browser run and no flake rate. The owner's standing rule is that checks nudge and few things gate | A repository that wants a lane has to say so itself |
| X5 | Browser pages and terminal programs only. The many-run mode, attaching to an externally started browser or Electron app, and native interfaces are left out | None was exercised (E8), and the reference states no behavior that was not run or read at source | An agent with an Electron target gets the general guidance and no calls for attaching |
| X6 | The description is unchanged | It already covers the request, and the route is chosen inside the skill | A person who names the tool and nothing else may not load the skill; unverified, see the verification part |
| X7 | No change to `terminal-observation.md` | Nothing in it conflicts with a tool that runs the program under its own pseudo-terminal; its rules on naming the binary and cleaning up apply as written | none found |
| X8 | A confirmed defect's lasting test is named as someone else's work and not taught here | Verification leaves product tests with their owner; the testing practice already teaches a pinned case | The handback has to carry the trace well enough for that owner to pin it |

**For the owner, not decided here:** whether the standards name an exploration tool as the default where a repository adopts one, as question four of the testing set asks for simulation and mutation tools. The Lead's recommendation is not yet: pilot it on two real targets first, a generated page and a terminal program, and decide from those. Nothing in this run waits on the answer.

## Coordination

- Base: branch `skills/testing-and-verification` at `6416e672`, pull request #261. #262 is stacked on it and changes none of these files.
- Version: `sunstack-dev` stays at 3.15.0, which this pull request already sets and which is not released. The changelog entry `docs/changelog/2026-12-05-testing-practice-and-test-audit.md` gains one bullet and stays within its 20 lines.
- Tests that read this text: `tests/skills` names `practices-verification` in six files. The writing run greps them for step 2's sentence before editing and runs `pnpm --dir tests/skills test` after.
- No new skill folder, so no manifest, marketplace or README inventory changes. Frozen `sunstack-workflow-v1` is not touched.
- Before merge, with the rest of #261: the checked rules on `practices-verification`, `pnpm --dir tests/skills test`, `claude plugin validate .`.

## Run status

| Run | Status |
| --- | --- |
| 1 `practices-verification` | proposed |

## Review record

None yet.
