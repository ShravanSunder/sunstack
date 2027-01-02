# Skill design

Words used here: *v2* is the plugin `sunstack-workflow-v2`, *dev* is `sunstack-dev`. A *hold* stops work that somebody could do. *On top* means a branch that starts from another unfinished branch, a stacked pull request where the repository uses them.

## Runs, in this order, as one pull request

Each run names one skill. The new shared page comes first, because most runs call it.

| Run | Skill | What changes | Surface | Status |
| --- | --- | --- | --- | --- |
| 1 | `practices-wrapup` (dev) | The new shared page `shared-references/work-order.md`, and `publish-pr.md` section 4: a pull request that builds on an open one is stacked now, without asking. `canonical-implementation-plan.md` says the same where it speaks of dependent work | depth, shared pages | reviewed |
| 2 | `design-specification` (v2) | The later-milestone hold goes out of step 1, the `deferred` line and the self-review page. What stays: a project that has only `later` deliverables keeps to its needs until one becomes `core` or the owner asks for its design, because that is scope, not order. `design-documents.md` gets O11: milestones and numbers are priority, `blockedBy` holds acceptance, and `work-order.md` decides what begins; "current milestone" and "active project" go out | main path, shared page | reviewed |
| 3 | `plan-delivery` (v2) | Step 1's sentence about the status, step 4 and the completion blocker: real use instead of milestone order | main path | reviewed |
| 4 | `design-review` (v2) | The dependency check looks for a missing or a false dependency, not for milestone order; "held by its number" in step 2 goes out | main path | reviewed |
| 5 | `practices-decisions` (dev) | One new section, `What the owner's words cover` (W1 to W3); in section 1, an Advisor may speak to the owner directly (D21) | main path | reviewed |
| 6 | `role-initiative-coordinator` (v2) | Replaces `role-initiative-lead`: name, trigger, a much shorter main path, two references and a shared page | all | reviewed |
| 7 | `role-initiative-advisor` (v2) | New, one file | all | reviewed |
| 8 | `role-lead` (v2) | Any commissioner; orders its own work; one condition for a Coordinator, whose page is renamed to `working-with-coordinator.md`; the milestone wait and the third-correction rule go out. `initiative status` is read for what exists and what blocks acceptance, not for what may begin. In its page about Reviewers, the map review and the changelog case go out | trigger, main path, depth | reviewed |
| 9 | `practices-manage-agents` (v2) | Role table with both optional roles; a Lead is started with a normal message, and `recipient-startup.md` is only for helpers; the map review goes out. `One job, one Lead` stays the one home of when a Lead ends, and says it as C4 does. The model section, its ask-first part included, is not touched | main path, `recipient-startup.md` | reviewed |
| 10 | `role-reviewer` (v2) | The map review goes out. Admission asks for a `core` deliverable with brief and plan, not for the current milestone. It names no Coordinator | trigger, main path, `working-with-lead.md` | reviewed |
| 11 | `role-builder` (v2) | It no longer refuses work outside the current milestone, and names no Coordinator | main path | reviewed |
| 12 | `role-operator` (v2) | It names no Coordinator | main path, one sentence | reviewed |
| 13 | `practices-preflight` (dev) | In `unattended-readiness.md`, pieces that write in the same place are no collision: who changes the shared part is agreed before the owner leaves. In `SKILL.md`, a missing key or a stand-in holds the gate and not the building (O13), and the worked example loses the names of our products | main path, depth | implemented |
| 14 | `practices-collaboration` (dev) | Seat table and the paragraph under it: a Lead's own root, under a Coordinator's where there is one; the Advisor's seat names the Coordinator's or the Lead's thread | main path | reviewed |
| 15 | `discuss-clarify-mental-models` (dev) | The route "rotate to a fresh session" goes out | main path, one line | reviewed |
| 17 | `practices-delegation` (dev) | Two jobs that change the same files both go on, each on its branch; only what is shared while it runs needs its own copy or an order | main path, one sentence | implemented |
| 16 | `setup-repo` (v2) | The reader of `RELEASE.md` is whoever lands or releases | main path, one word | reviewed |

Beside the skills: the plugin's `AGENTS.md` (the role list, and the sentence that every work direction holds only role and files, which no longer covers Leads), the manifests and marketplaces, and `AGENTS.md`, `README.md` and `docs/architecture/skill-system.md` of this repository where they count or name the roles.

**G1, per run.** Each run reads its files for sentences that only answer one past incident. Found so far: the changelog case in `role-lead/references/working-with-reviewer.md`, and the quoted excuses in `role-lead` and the old Initiative Lead that retell one event. Others found while writing are listed in the report.

## The shared page `work-order.md`

**Job.** What comes next, what may wait, what goes on top of what, and when a hold ends. O1 to O10 and O12.

**Why a shared page and not a skill.** Its readers arrive from a role, a plan or a pull request and know they have this question. A skill would add one more description to every session.

**From the caller:** the pieces known to it. **Returned:** the order with the reason for each place; for each piece not begun, what it waits for, or "next" when nobody is free yet; for each piece on top of another, its base; each hold with its cause and who set it. **Complete when** every piece has one of these, nothing waits for a reason outside O3, and nothing is "next" that somebody here could take and still really look at. That last part is a judgement and has no number.

**Parts, broad first:** the idea (order, don't stop); look first; the five questions; start, wait or go on top, as one table; pieces that touch; landing; holds; a small worked case, a web shop with two people.

**Callers and their forms**

| Caller | Call |
| --- | --- |
| `role-lead`, `role-initiative-coordinator` | IF you are deciding what comes next, something has landed, or a piece seems to have to wait, load it and return the order, each wait with its cause, and what starts now |
| `plan-delivery` step 4 | IF the deliverable uses another that isn't finished, load it and return whether this one starts on top, waits, and for what |
| `publish-pr.md` section 4 | IF the change builds on one that has not landed, load it and return its base, or why it is not stacked |

`design-documents.md` and `canonical-implementation-plan.md` point at it in the sentence that relies on it. `design-review` needs only what a dependency is, which stands in `design-documents.md`. `work-order.md` also says how to answer an Advisor, so a Lead alone has it.

## The Coordinator (run 6)

**Trigger.** "Use when coordinating several projects or Leads, or setting up an initiative: ordering work, starting and ending Leads, milestones, landing and releasing. Not for leading one project or writing product code."

**The idea.** Flow: everything that can move, moves, in the right order. The Coordinator orders, places and lands; it builds nothing.

**The loop.** 1 look at what is real (C1, C5). 2 order, by the shared page. 3 name the kind of work (C2, as a table of six kinds with who and when it is finished). 4 give it to a Lead or a helper, in the right place (C3, C4, C7). 5 clear what blocks it, and answer the approvals of sessions it started. 6 land and release (C6, C8). 7 start what that made possible, and go to 1. Each step ends with what must be true.

**Beside the loop, a short part about the owner** (C9, C10, W1 to W3): what they get and how; the branch for their absence; the list of work.

**References**

| File | Holds | Call and return |
| --- | --- | --- |
| `leads.md` | New Lead, domain Lead or none; the starting message; taking over; compaction; ending, with `One job, one Lead` as its home | IF starting, moving or ending a Lead: which one and why, and its answer in its own words, or what is open before it can end |
| `landing-and-releasing.md`, a shared page of this plugin, because a Lead that lands its own work uses it too | The permission; acceptance and clean review for this exact commit; every postponed item matched to an approved piece or an owner decision; the verdicts on the screens; who built, checked and reviewed it; the repository's release page; order across repositories | IF something is about to land, be deployed or be released: the permission that covers it, what was seen in the change and in the real thing, and the result or what is missing |
| `initiative-files.md` | Setting up, milestones, the one list of decisions, gaps, recording what is finished | IF creating or changing the initiative's files: what changed, the check's result and the gaps |

**Other calls**

| Skill | When | Return |
| --- | --- | --- |
| `practices-manage-agents` | a helper or Lead is started; a session it started is running at a check-in | the role, form, model and address; every waiting request with what was done |
| `practices-preflight` | the owner says or hints that they are leaving | first the few things only they can do, then what runs and what doesn't |
| `practices-decisions` | a choice is the owner's; or their words are applied beyond their situation | the brief; what the words cover |
| `practices-wrapup` | a pull request lands | fresh gate evidence, authorization, verified outcome |
| `principle-verify-before-accepting` | before landing or recording | each claim with what was opened |
| `practices-collaboration`, `practices-show-me-your-work` | the work spans sessions | the work thread or the gap; the trace and its last checkpoint |
| `practices-research` | a question from source changes the order | sources and gaps |
| `design-documents.md`, `demistify-explainer`, `presentation-html` | inside `initiative-files.md` | where things are kept; the command's address; each page's path and check |

**Not finished while** something ready stands still without a cause from the shared page; a hold has no cause or outlived it; a Lead was told and has not answered; something landed without permission or without anybody having looked at the real thing; or an owner decision isn't in front of them.

**Where today's duties go**

| Today | Then |
| --- | --- |
| Setting up, overview and decision pages, the check; milestones and their changes by the owner; status notes without asking; one list of decisions; every repository, running work and `core` deliverable has a home, a missing one is listed | `initiative-files.md` |
| A change to a contract others use goes through the Coordinator, and to the owner when it can't be undone | main path, step 2 |
| Builds nothing, starts no Builder, Verifier or delivery Reviewer, writes no plan and no record of a Lead | main path, what it never does |
| A Lead is its own session and starts its own helpers; messages checked both ways; a file named when a message fails | `leads.md` |
| Whether Leads really move; approvals; empty timers | main path, step 5 |
| The owner's absence | the part about the owner, through `practices-preflight` |
| Permission; acceptance and clean review for the exact commit; postponed items; screen verdicts; provenance; `RELEASE.md` | `landing-and-releasing.md`, to which `working-with-coordinator.md` points |
| Checks before recording | `initiative-files.md` |
| Map review, writer locks, third correction | out, see the specification |

## The Advisor (run 7)

**Trigger.** "Use when advising on a project or initiative: checking early whether plans, running work or deliveries match what the owner meant. Not for leading the work, reviewing one change or a retrospective."

**The idea.** Shift left: a wrong turn costs least before anybody has built on it. So the question is always how early this could have been seen.

**Form.** Its own session, opened by the owner or started by whoever orders the work, on a model the owner picks. `practices-manage-agents` says so in the role table; the model table gets no row. Its seat is `advisor`; run 14 makes that row of `practices-collaboration` say the same.

**The route,** four moments, in any order:

| Moment | What it does | Done when |
| --- | --- | --- |
| Before building | The comparison, below | Each difference has both places opened, or it can say what it compared and that it matches |
| While it is built | The comparison again, when the order, the design or the owner's words change | The same |
| At delivery | Uses the real thing as the owner would | It can say what it did and saw, and what it couldn't try |
| A failure repeats | Finds the condition behind it and the smallest change | The one who owns that part has the proposal, or there is none to make |

**The comparison, taught inline.** Three things side by side: the owner's own words, found in their messages and not in a summary; the design and its decisions; what the builder was told. Read them for an *addition* (a limit, step or refusal nobody asked for), a *gap* (something asked for that no later place carries) and a *change* (the same thing, now meaning something else). Go through the whole list of what was asked; the first difference is not the end.

Then how to give advice, and when it ends (A2, A4, A6, A7), with one small case.

**Not finished while** a difference rests on something it didn't open; a finding has neither a change in the work nor a reason against it; advice still stands whose reason is gone; or the owner doesn't know of something that goes against what they meant and isn't being repaired.

| Call | When | Return |
| --- | --- | --- |
| `practices-verification` | something delivered is tried | what was seen on which target, and what couldn't be tried |
| `practices-retrospective` | the same kind of failure comes again | the condition behind it and the smallest change |
| `practices-decisions` | the owner's words are applied beyond their situation, or a finding needs the owner | what the words cover, or the brief |
| `practices-collaboration` | a seat, a thread or a message is needed | the work thread, and the delivery it checked |

**Shape.** One file. Every run needs the comparison, so it stays on the main path; the methods for trying and looking back already have their homes.

**Its neighbours.** The Verifier asks whether the thing does what was agreed, the Reviewer whether the change is well made, the Advisor whether what was agreed is what the owner meant.

## The Lead (run 8)

- **Trigger:** "Use when you are the owner's engineering Lead for a project or milestone, owning design, plans, build pair, integration and acceptance. Not for coordinating several projects or a bounded helper role."
- **Assignment:** one job; two sentences instead of two delivery shapes. IF somebody other than the owner started you, say the job back from the owner's words, the design and what exists, and return the gaps before dependent work.
- **The one condition:** IF a 🦁 Initiative Coordinator leads the work your job belongs to, load `references/working-with-coordinator.md` and return what you send up, what you decide yourself and how you hand back.
- **Order:** the shared page, and its own work continues when something lands.
- **Contracts others use:** tell those who use it before you change it; the owner decides when it can't be undone.

## The Reviewer's trigger (run 10)

"Use when commissioned as an independent Reviewer (no authoring history) to review code, diffs, designs or skills and their corrections. Not for product edits, verification or acceptance."

## The owner's words (run 5)

A section of `practices-decisions`, called by the Coordinator, the Advisor and the Lead: IF you are about to apply the owner's words to another situation, ask again for something they allowed, or add a limit, load `sunstack-dev:practices-decisions` (`## What the owner's words cover`) and return what they cover.

## Root topics that apply

`main-path.md`, `descriptions-and-invocation.md`, `calls-and-placement.md`, `steering.md`, `generalization.md`, `proof-claims.md`, `change-classes.md`, and `platform.md` for calls into the other plugin, versions and metadata. The base lookup sentence stays in every `SKILL.md` that calls `sunstack-dev`.

## Sensitive surfaces

None. No script, network, secret, install or third-party text. The text about landing, releasing and deleting keeps the owner's permission as strict as today (O10).

## Decisions taken, each can be struck

| No. | Taken | Why |
| --- | --- | --- |
| D1 | The order of work is a shared page, not a new skill | Said above |
| D2 | The Coordinator page's row "B needs A, and A is far off: don't stack" goes out | The owner on 2 January: start now and stack. Only a part on hold or perhaps thrown away is no base |
| D3 | No reference `placing-and-stacking.md` | Stacking is in the shared page, so a Lead alone has it too. Placing is one short paragraph |
| D4 | The Advisor has no reference and no cases from December | One file is enough, and our incidents don't belong in a general skill |
| D5 | No todo with a maximum size in the Lead's skill | The first design had it. The later order does not ask for it, and the number belongs to one project |
| D6 | The two-field form `{ role, files }` stays for helpers and goes for Leads | The Coordinator page decides only about Leads |
| D7 | The words "Project Lead" and "Milestone Lead" go out | They split one role in two, and a Lead alone has no milestone to ask about |
| D8 | The stand-in file for milestones loses the fields for prerequisites and writers | Dependencies are kept per deliverable, in one place |
| D9 | The design tool's warning about project numbers, its guide's sentences about numbers and `blockedBy`, and its list of what is ready stay as they are; our text says what they mean for beginning work | The guide is carried unchanged from the tool; changing the tool is not part of this |
| D10 | `role-verifier` line 12 stays: it names the old skill twice and keeps the old order of projects and milestones | The order leaves that skill out; the report says so |
| D18 | Replaces D10: that one sentence of `role-verifier` loses the old names and the milestone order, and nothing else in the file changes | Asked for by the commissioner after the review, so that no dead name ships |
| D19 | Replaces D14: a missing credential is raised at once and holds its gate, not the building | The review of the other model family; decided by the commissioner. It is the same rule as O3 |
| D20 | Landing and releasing is one shared page of the workflow plugin; ending a job stays in `One job, one Lead`, which the Lead now loads | The same review: a Lead alone never reached either |
| D21 | An Advisor may speak to the owner directly at any time | The same review: `practices-decisions` forbade what the Advisor's skill asks for. What else the Advisor does is still a question to the owner |
| D22 | The old completion lists of the Initiative Lead don't come back | The same review named them as lost; the commissioner decided that the steps themselves are enough |
| D11 | The old skill name goes everywhere at once, without an alias | One name per role |
| D13 | A hold needs no yes from the owner; a standing limit does | The Coordinator page asks for a yes to both. The order of 2 January is newer and lets a hold stand while its cause does |
| D14 | The preflight rule stays that a missing credential for a required check holds the work that needs the check | It is a rule of its own about proof, and pull request #280 edits the same skill. The report names it |
| D15 | The Lead checks a landing, deploy or release itself when no Coordinator does, by one call in its methods | Found by the file review: without a Coordinator nobody checked a release |
| D16 | A step that can't be undone needs words of the owner that name it (W2) | Seen in the trials: "finish the checkout" was taken as the yes to a release |
| D17 | Trying a change on a test target stays under the owner's permission, as today | The Coordinator page lets it go without. The owner confirmed only its order of work and stacking, so that one is left open for them |
| D12 | Splitting one deliverable into several pull requests stays the owner's decision | That is a different question from building one deliverable on another |

## Coordination

- **Base:** `7411fc97` on main. Branch `skills/coordinator-advisor`, one pull request.
- **Versions:** v2 0.30.0, dev 3.23.0, in every manifest and marketplace. One changelog entry, 2 January 2027.
- **After merge:** both plugins are refreshed together. Running sessions keep the old text until they start fresh.
- **Open beside this:** pull request #280 edits some of the same lines and is overtaken in its milestone part.

## Review record

**Round 1,** `506f1040`: `targeted-revision`, `revise-first`; 23 findings accepted, five rejected, none needing the owner. Two fresh stage reviewers and a separate review lead, started with the host's own agent tool and from the author's model family, as the order for this work allows; no reviewer from another family had read it then. 

**Round 2,** `bf9e75fc`: all 23 closed, four new ones accepted (one blocker: an owner's hold without a reason must hold). It took the four fixes as worded.

**Round 3,** `ca20c56b`: `great`, `accepted-to-implement`; no open finding, all five checks complete.

**File review, round 1,** `01866e87`: `targeted-revision`; 29 findings accepted (8 important, 20 minor, 1 observation), all inside this design. All are corrected; D15 to D17 and the sentence in W2 came from it and from the retests.

**File review, round 2,** `1c855558`: all 29 closed, three minor new ones, `PR-ready candidate`. The three are corrected as worded; the release case was run again with the final text. The order allows two rounds, so these last three were not read again.

**Another model family,** `df278442`: "ready after small fixes", eight findings. All eight are corrected, the seventh in part (D22). A fresh agent then read these corrections (`f6c58d57`): all eight carried out, permission as strict as before, one important finding (two writers also need their own working folder) and four small ones, all corrected as worded.
