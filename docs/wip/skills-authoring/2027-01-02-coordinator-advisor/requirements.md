# Requirements

## The change

Work that can start, starts, on top of unfinished work if need be. Milestones stop holding work. The Initiative Lead becomes the Initiative Coordinator, a small Initiative Advisor is added, and a project with the owner and one Lead is complete without either.

- **Class:** `behavior-changing`. It adds a skill, renames one, and changes triggers, main paths, calls and a shared contract.
- **Operation:** one `create` (`role-initiative-advisor`), one rename with rewrite (`role-initiative-lead` to `role-initiative-coordinator`), and updates, listed in the skill design.
- **Reusable behavior:** these skills help whoever orders work, one Lead or a Coordinator of many, keep everything moving that can move, and find a wrong turn before others build on it.
- **Baseline:** commit `7411fc97`, `sunstack-workflow-v2` 0.29.0 and `sunstack-dev` 3.22.2.

## The need, in the owner's words

Typing fixed.

- 2 January 2027: "Prioritizing and sequencing and keeping properly sequenced work, this is a serious shift left issue." "It's a sequencing issue, not stopping work. Why would you not stack PRs?" "Yes, start now and stack."
- 2 January: "The Initiative Coordinator and Advisor are optional, some projects don't need it as context."
- 2 January: "We are going to need to shift left in a generalized way in all of this." To the Advisor, who had set a limit on builds: "Your job is shift left: help them think clearly and how to set up scripts."
- 30 December 2026: "The way forward is best practices, not rotation."
- 29 December: "The Advisor's job is pretty simple, shift left." "No rules unless it's approved by me. What I say is situational until I say it's a rule." "Look for ways where agents make things into laws, where it's not laws."
- 27 December: "Imagine yourself as a discrepancy hunter on my behalf." "Find out [that] delivery happens as I intended, and double check work."
- 22 December: "Leads are meant to specialize on a project or a series of milestones."
- 7 December: "The entire planning of a milestone lead is for me to discuss design and one-way doors and intricate stuff with separate leads."

**Success:** the next piece starts when the last one lands or earlier, and waits only when it cannot be begun. A hold ends with its cause. A Lead without a Coordinator has everything it needs and reads nothing about one. The Advisor finds a difference between what was meant and what is being built while it is still cheap, and holds nobody.

## Who reaches the skills

- The Coordinator's and the Advisor's own sessions, unprompted or by name.
- A Lead, at the moment it decides what comes next or something seems to have to wait.
- Planning, design and review skills, when they judge what a deliverable depends on.
- Whoever opens a pull request that builds on another one.

## Evidence

| Signal | Source |
| --- | --- |
| 1,646 moments from five weeks of Coordinator conversations; the most frequent fault was ready work standing still, on about 25 different days. Sorted by helpers, so the counts are rough | the Coordinator study of 30 December, seen and its order of work confirmed by the owner |
| A whole milestone stood still for almost three hours with all its code present; only an optional try-out was open | the same study |
| Two finished changes waited behind an unfinished one for a version number, with no file in common | the Advisor's record of 2 January |
| A hold for lack of disk space outlived the shortage by a night, because nobody looked again | the same record |
| A plan put one change after another one that it shared nothing with, and missed 33 files it shared with a third | the same record |
| Advice was read as a limit on how much may run | the Advisor's record of 29 December |
| The single order rule, the writer locks and the review of the milestone map each tell an agent to hold work | `design-documents.md`, `role-initiative-lead`, `role-lead`, `plan-delivery`, `design-review`, `design-specification`, `role-builder` and `role-reviewer` at the baseline |
| `role-lead` makes every Lead somebody started confirm that the Initiative Lead directed it | `role-lead/SKILL.md` line 17 at the baseline |

**Authoring basis:** the owner's direction, `user-directed intent`. The signals show what went wrong; none was reproduced before this design. The trials in the verification part compare old and new text on representative cases.

## Earlier work on the same subject

- The first design for both roles (29 December) and the Coordinator page (30 December): sources of this set. Where the notes of 30 December to 2 January differ, they hold.
- Pull request #280 (12 December, open) let a later milestone start once the earlier code is merged. This change goes further, so #280 no longer needs its milestone part. Its parts about staging and unattended runs are not judged here.
- The designs of 31 December 2026 and 1 January 2027 for the Verifier are separate.

## Not part of this

- The Verifier skill, cleanup, the work log skill, the model table.
- Folders, worktrees and who writes the work log.
- Tool commands and the tool's limits; they belong to the tool's manual.
- The owner's own instruction file.
