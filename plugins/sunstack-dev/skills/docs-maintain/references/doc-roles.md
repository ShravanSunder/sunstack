# Doc Roles

Use this to decide where content belongs.

## Role Map

| File or folder | Primary audience | Job |
| --- | --- | --- |
| `AGENTS.md` | agents | Durable operating rules, repo boundaries, command policy, source-of-truth pointers |
| `README.md` | humans | What this is, why it exists, quick start, major capabilities |
| `REVIEW.md` | whoever judges or opens a change | What blocks a merge here; `practices-review-maintenance` owns its shape |
| `VERIFICATION.md` | whoever checks a change | Which checks a change owes, by what it touches |
| `RELEASE.md` | whoever deploys or releases | The steps from a merged commit to the running product, and the way back |
| `AUTOMATIONS.md` | whoever reads a red check or edits CI | What each automated check proves, and what it leaves open |
| `docs/architecture/` | agents and humans | Current system model, ownership boundaries, source-of-truth design |
| `docs/specs/` or `docs/superpowers/specs/` | agents | Temporary or current design artifacts for planned work |
| `docs/plans/` or `docs/superpowers/plans/` | agents | Executable plans with tasks, files, and validation gates |
| `docs/wip/` | agents | Temporary investigation, debugging, communications, handoff artifacts |
| `docs/changelog/` | agents and future maintainers | Narrative of important meta-workflow or docs/instruction changes |
| `docs/changelog/references/` | agents | Evidence excerpts and retrieval pointers for the changelog |
| handoff artifacts | agents | Continuation packet with canonical plan, constraints, first reads, validation anchors |

## Verification, Release And Automations

Each of these is an index an agent opens in the middle of a task. It answers one question for this repository and links to the recipe. In an unknown repository, take the facts from its CI, deploy configuration, tests and verify skill; an approval or rollback rule nobody wrote down is left open for the owner, never guessed.

- **`VERIFICATION.md`: what must be tried for this change?** A table from what the change touches to the checks it owes, each linked to its recipe, in the verify skill where the repository has one. Then what the receipt must name, and what CI does not cover. How a check is driven stays in the recipe; what blocks a merge stays in `REVIEW.md`.
- **`RELEASE.md`: what comes next, and may I?** What needs the owner's approval and what does not. Then the steps in order, each with the result that lets the next one start, the way back when one fails, and what to record. A step shared with another repository stands in one of them, and the other links to it.
- **`AUTOMATIONS.md`: this check is red, what does that mean?** One row for each job: when it runs, what it proves, what it leaves open, how a failure shows and where its repair starts. It names the checks a merge requires, or says that the host enforces none.

Good: "A migration, or how a stored row is read -> upgrade check, after the test on a filled store", with a link. Bad: the same row followed by the commands of the upgrade check, which then change in two places.

## Placement Rules

- Put stable instructions in `AGENTS.md`, not one-off session narrative.
- Put product/project pitch and onboarding in `README.md`.
- Put architecture rationale in docs, not ticket descriptions.
- Put large workflow history in `docs/changelog`, not `AGENTS.md`.
- Put session excerpts in `docs/changelog/references`, not the main changelog entry.
- If a doc is mostly for another agent to continue work, prefer `docs/wip` or a handoff skill.
- In repos that use generated manuals, treat repo docs as maintainer truth and generated manuals as concise agent operating contracts.

## Source-Of-Truth Priority

Default priority:

1. current code/config/tests/release artifacts
2. accepted architecture docs/specs
3. executable plan currently in scope
4. tickets and PR descriptions
5. old plans/specs/session notes

Override only when the user explicitly says docs should drive a code correction.
