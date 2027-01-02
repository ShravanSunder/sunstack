# Skill design

Words used here: *v2* is the plugin `sunstack-workflow-v2`, *dev* is `sunstack-dev`. A *hold* stops work that somebody could do. *On top* means a branch that starts from another unfinished branch, a stacked pull request where the repository uses them.

## Runs, in this order, as one pull request

Each run names one skill. The new shared page comes first, because most runs call it.

| Run | Skill | What changes | Surface | Status |
| --- | --- | --- | --- | --- |
| 1 | `practices-wrapup` (dev) | The new shared page `shared-references/work-order.md`, and `publish-pr.md` section 4: a pull request that builds on an open one is stacked now, without asking. `canonical-implementation-plan.md` says the same where it speaks of dependent work | depth, shared pages | proposed |
| 2 | `design-specification` (v2) | The later-milestone hold goes out of step 1, the `deferred` line and the self-review page. `design-documents.md`, which every design phase reads, says what milestones are and no longer says that they hold work | main path, shared page | proposed |
| 3 | `plan-delivery` (v2) | Step 4 checks real use instead of milestone order | main path | proposed |
| 4 | `design-review` (v2) | The dependency check looks for a missing or a false dependency, not for milestone order | main path | proposed |
| 5 | `practices-decisions` (dev) | One new section, `What the owner's words cover` (W1 to W3) | main path | proposed |
| 6 | `role-initiative-coordinator` (v2) | Replaces `role-initiative-lead`: name, trigger, a much shorter main path, three references | all | proposed |
| 7 | `role-initiative-advisor` (v2) | New, one file | all | proposed |
| 8 | `role-lead` (v2) | Any commissioner; orders its own work; one condition for a Coordinator, whose page is renamed to `working-with-coordinator.md`; the milestone wait and the third-correction rule go out; the map review goes out of its page about Reviewers | trigger, main path, depth | proposed |
| 9 | `practices-manage-agents` (v2) | Role table with both optional roles; a Lead is started with a normal message; the map review goes out. The model table is not touched | main path, `recipient-startup.md` | proposed |
| 10 | `role-reviewer` (v2) | The map review goes out | trigger, main path, `working-with-lead.md` | proposed |
| 11 | `role-builder` (v2) | It no longer refuses work outside the current milestone, and names no Coordinator | main path | proposed |
| 12 | `role-operator` (v2) | It names no Coordinator | main path, one sentence | proposed |

Name only: `practices-collaboration` (seat table), `setup-repo` (who reads `RELEASE.md`), the plugin's `AGENTS.md` and manifests, the marketplaces, `AGENTS.md`, `README.md` and `docs/architecture/skill-system.md` of this repository where they count or name the roles.

## The shared page `work-order.md`

**Job.** What comes next, what may wait, what goes on top of what, and when a hold ends. O1 to O10.

**Why a shared page and not a skill.** Its readers arrive from a role, a plan or a pull request and know they have this question. A skill would add one more description to every session.

**From the caller:** the pieces known to it. **Returned:** the order with the reason for each place; for each piece not begun, the one thing it waits for; for each piece on top of another, its base; each hold with its cause and who takes it back. **Complete when** every piece has one of these, and nothing waits for a reason outside O3.

**Parts, broad first:** the idea (order, don't stop); look first; the five questions; start, wait or go on top, as one table; pieces that touch; landing; holds; a small worked case, a web shop with two people.

**Callers and their forms**

| Caller | Call |
| --- | --- |
| `role-lead`, `role-initiative-coordinator` | IF you are deciding what comes next, something has landed, or a piece seems to have to wait, load it and return the order, each wait with its cause, and what starts now |
| `plan-delivery` step 4 | IF the deliverable uses another that isn't finished, load it and return whether this one starts on top, waits, and for what |
| `design-review` step 5 | IF a deliverable names a dependency or uses another's result, load it and return each dependency that is missing or names nothing used |
| `publish-pr.md` section 4 | IF the change builds on one that has not landed, load it and return its base, or why it is not stacked |

`design-documents.md` and `canonical-implementation-plan.md` point at it in the sentence that relies on it.

## The Coordinator (run 6)

**Trigger.** "Use when coordinating several projects or Leads at once: ordering their work, starting and ending Leads, milestones, landing and releasing, or the owner going offline. Not for leading one project or writing product code."

**The idea.** Flow: what is ready moves, and what others need moves first. The Coordinator orders, places and lands; it builds nothing.

**The loop.** 1 look at what is real (C1, C5). 2 order, by the shared page. 3 name the kind of work (C2, as a table of six kinds with who and when it is finished). 4 give it to a Lead or a helper, in the right place (C3, C4, C7). 5 clear what blocks it, and answer the approvals of sessions it started. 6 land and release (C6, C8). 7 start what that made possible, and go to 1. Each step ends with what must be true.

**References**

| File | Holds | Call |
| --- | --- | --- |
| `leads.md` | New Lead, existing Lead or none; the starting message; taking over; compaction; when a Lead has ended | IF starting, moving or ending a Lead |
| `landing-and-releasing.md` | Looking at the change and the real thing; the permission; who built and checked it; the repository's release page; order across repositories | IF something is about to land, be deployed or be released |
| `initiative-files.md` | Setting up, milestones, the one list of decisions, gaps, recording what is finished | IF creating or changing the initiative's files |

Kept calls: `practices-manage-agents`, `practices-collaboration`, `practices-show-me-your-work`, `practices-preflight`, `practices-research`, `practices-decisions`, `practices-wrapup`, `practices-cleanup`, `principle-verify-before-accepting`, `demistify-explainer`, `design-documents.md`.

**Not finished while** something ready stands still without a cause from the shared page; a hold has no cause or outlived it; a Lead was told and has not answered; something landed without permission or without anybody having looked at the real thing; or an owner decision isn't in front of them.

**Where today's duties go**

| Today | Then |
| --- | --- |
| Setting up, overview and decision pages, the check; milestones and their changes by the owner; status notes without asking; one list of decisions; every repository, running work and `core` deliverable has a home, a missing one is listed | `initiative-files.md` |
| A change to a contract others use goes through the Coordinator, and to the owner when it can't be undone | main path, step 2 |
| Builds nothing, starts no Builder, Verifier or delivery Reviewer, writes no plan and no record of a Lead | main path, what it never does |
| A Lead is its own session and starts its own helpers; messages checked both ways; a file named when a message fails | `leads.md` |
| Whether Leads really move; approvals; empty timers | main path, step 5 |
| Checks before landing, releasing and recording | `landing-and-releasing.md`; recording in `initiative-files.md` |
| Map review, writer locks, third correction | out, see the specification |

## The Advisor (run 7)

**Trigger.** "Use when advising on a project or initiative: checking whether plans, running work or deliveries match what the owner meant, or why the same failure repeats. Not for leading the work or reviewing one change."

**The idea.** Shift left: a wrong turn costs least before anybody has built on it. So the question is always how early this could have been seen.

**The route,** four moments, in any order: before building, compare; while it is built, compare again when the order or the design changes; at delivery, use the real thing as the owner would; when a failure repeats, find its cause. Then how to give advice, and when it ends (A2, A4, A6, A7). One small case inline.

**Calls.** IF something delivered has to be tried, `practices-verification`. IF a failure repeats, `practices-retrospective`. IF the owner's words are used beyond their situation or a finding needs the owner, `practices-decisions`. IF messages or a seat are needed, `practices-collaboration`.

**Shape.** One file. Every run needs the comparison, so it stays on the main path; the methods for trying and looking back already have their homes.

**Its neighbours.** The Verifier asks whether the thing does what was agreed, the Reviewer whether the change is well made, the Advisor whether what was agreed is what the owner meant.

## The Lead (run 8)

- **Trigger:** "Use when you are the owner's engineering Lead for a project or milestone, owning design, plans, build pair, integration and acceptance. Not for coordinating several projects or a bounded helper role."
- **Assignment:** one job; two sentences instead of two delivery shapes. IF somebody other than the owner started you, say the job back from the owner's words, the design and what exists, and return the gaps before dependent work.
- **The one condition:** IF a 🦁 Initiative Coordinator leads the work your job belongs to, load `references/working-with-coordinator.md` and return what you send up, what you decide yourself and how you hand back.
- **Order:** the shared page, and its own work continues when something lands.
- **Contracts others use:** tell those who use it before you change it; the owner decides when it can't be undone.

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
| D9 | The design tool's warning about project numbers stays visible and holds nothing | The tool still prints it; changing the tool is not part of this |
| D10 | `role-verifier` keeps one mention of the old role name | The order leaves that skill out; the report says so |
| D11 | The old skill name goes everywhere at once, without an alias | One name per role |
| D12 | Splitting one deliverable into several pull requests stays the owner's decision | That is a different question from building one deliverable on another |

## Coordination

- **Base:** `7411fc97` on main. Branch `skills/coordinator-advisor`, one pull request.
- **Versions:** v2 0.30.0, dev 3.23.0, in every manifest and marketplace. One changelog entry, 2 January 2027.
- **After merge:** both plugins are refreshed together. Running sessions keep the old text until they start fresh.
- **Open beside this:** pull request #280 edits some of the same lines and is overtaken in its milestone part.

## Review record

Design review: pending.
