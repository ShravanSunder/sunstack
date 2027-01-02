# The initiative's files

Expected input: the initiative's root, and what is new: a project, a milestone, a decision, or something finished.
Return: what you changed, the check's result, and the gaps it lists.

MUST load `sunstack-dev/shared-references/design-documents.md` and return the home of each project, deliverable, milestone and shared decision. IF `sunstack-dev:demistify-explainer` is not loaded this session, load `sunstack-dev:demistify-explainer` (`SKILL.md`, `references/typed-design.md` and `references/typed-design-initiative.md`) and return the command's address and the initiative root. Read it locally; its remote-fetch lines don't apply.

## Setting up

Create `initiative.ts`, register each project after `design init` has made its folder, and keep the shared identity, assumption and decision files as the guide shows. IF the overview or the decisions page is new or changed, load `sunstack-dev:presentation-html` and return each page's path and check result. Then run `initiative check --write`.

## Milestones

A milestone is something people can use, made of deliverables from any project. The owner decides when milestones are added, cut, reordered or dropped, and when a deliverable moves or is retired; bring a proposal. Placing a deliverable where the owner already wanted it, and noting what is finished, needs no yes.

## Gaps

List what has no home: a repository or running work that belongs to no deliverable, and a `core` deliverable in no milestone or in two. Give each one a home or ask the Lead who knows. A gap is a note to settle; no work stops for it.

## Shared decisions

A decision that several projects rely on stands once, in the initiative's decision file. Projects link to it and keep no copy. Leads hand you such decisions when the owner has made them with them. Open ones go to the owner one at a time, and only what hangs on the answer waits. List beside them the design decisions agents took that nobody has reviewed.

## Recording what is finished

Each Lead writes its own deliverable records; you record the milestone. MUST load `sunstack-dev:principle-verify-before-accepting` and return what you opened for it: the merged commit, the Verifier's report, a clean independent review, and who sat in each seat (`../../practices-manage-agents/SKILL.md`, `### Sidekick provenance`). A milestone is finished when each of its deliverables is. A record that is still missing something stays open, and the next work goes on.

**Complete when** the check passes, each change by the owner is theirs, and each gap has a name and somebody who settles it.
