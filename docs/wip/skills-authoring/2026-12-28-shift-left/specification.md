# Specification

One principle holds for the whole set: a skill says how a role works in every repository, a document says what counts in one repository, and no rule stands in both.

## What each skill must do

- **O1, `plan-delivery`:** when a deliverable builds or changes a path that a person or an agent uses, its first step runs that whole path thinly with the real programs, and the Verifier observes it before the next step starts.
- **O2, `plan-delivery`:** the plan says who builds, who observes and when, what an Operator takes, and that the Reviewer comes last; a step names only its batch boundary or Operator run.
- **O3, `role-verifier` and `practices-verification`:** the Verifier hands over one list after the whole walk, except a fault that stops it.
- **O4, `role-lead` and `role-builder`:** a second round with new faults triggers the same search for a shared cause as a second failed correction, and the Builder repairs nothing before the Lead has named it, or that there is none.
- **O5, `role-reviewer`:** the Reviewer uses the change before a verdict on anything a person or an agent uses. Waits for the preview command.
- **O6, `role-verifier`:** the Verifier reads the repository's `VERIFICATION.md`, if there was one at the commit before the change, as it stood there, for the checks the change owes.
- **O7, `role-initiative-lead`:** whoever runs a release reads the repository's `RELEASE.md`, where there is one, and follows it.

These links are a second way in. The first is the table in `AGENTS.md`, which `setup-repo` looks after.

## The rules in two other cases

| Rule | Where it should hold | A bad choice it never names | Verdict |
| --- | --- | --- | --- |
| O1 | A library with a public call: the first step makes one real call from a caller's project. | A plan that builds all storage first and joins it to the interface in the last step. Refused. | Passes |
| O3 | A mobile app with twelve journeys: eleven run after the first fails. | A message for every finding "to save the Builder time". Refused. | Passes |
| O4 | A data pipeline: round two breaks another table; both come from one wrong key. | A third round of separate patches because "each one is a different bug". Refused. | Passes |
| O5 | A command-line tool: the Reviewer runs the changed command. | A verdict from screenshots in the report, with a preview at hand. Refused. | Passes |

## The text

Old text is as it reads after the Builder rename.

### 1. `plan-delivery/references/steps-and-proof.md`, "Match Proof to Each Step"

Old:

> Place a batch boundary only where the plan schedules a required independent observation before dependent work starts:

New:

> When a deliverable builds or changes a path that a person or an agent uses, its first step runs that whole path thinly with the real programs, and the Verifier observes it before the next step starts. Place a batch boundary there, and elsewhere only where the plan schedules a required independent observation before dependent work starts:

In the paragraph above it, old:

> A check whose journey is `needed:` gets a build step before the step that observes through it.

New:

> A check whose journey is `needed:` is built inside the first step when that step uses it, otherwise in a build step before the step that observes through it.

New paragraph, before "For each step, name:":

> The Builder builds and proves a step, the Verifier observes at each batch boundary, an Operator takes a prescribed run or collection, and the Reviewer comes last, after the Lead accepts the whole. `practices-manage-agents` owns their forms, models and commissions.

New line in the block under "For each step, name:", after "write surfaces":

> batch boundary or Operator run, when there is one

### 2. `role-verifier/references/working-with-builder.md`, "What you send"

Old:

> Send each with its target, the action you drove

New:

> Send one list after the whole walk, one entry for each fault. Only a fault that stops the walk goes at once. Give each entry its target, the action you drove

The list that follows still says what each entry carries.

`practices-verification/SKILL.md`, "Return", said one hand-back for each failure.

Old:

> For each failure you observed, whoever made the run and whether or not a pair exists, return one hand-back that carries:

New:

> Return the failures in one hand-back. Each failure you observed, whoever made the run and whether or not a pair exists, is one entry that carries:

### 3. `role-lead/references/working-with-verifier.md`, the paragraph that starts "When a second correction"

Old:

> When a second correction fails the same check, write down the one premise every failed correction shared, and change that premise or take the result to the owner as a named gap before another round.

New:

> When a second correction fails the same check, or a second round finds new faults, write down the one premise they share, and change that premise or take the result to the owner as a named gap before another round. If the new faults share none, tell the Builder so.

`role-builder/references/working-with-verifier.md`, end of "Act on what comes back", new:

> When a second round finds new faults, send them to the Lead and start no repair before the Lead has named their shared cause, or that there is none.

### 4. `role-reviewer/SKILL.md`, "Discover and reconstruct", after the first paragraph. Lands when the preview command works.

New:

> For a change that a person or an agent uses, use it yourself in the preview or an isolated build before you give a verdict.

### 5. `role-verifier/SKILL.md`, "Methods", before the line on the `verification-skill` work mode

New:

> - IF the commit before the change's own commits has a root `VERIFICATION.md`, read it there and return the checks this change owes, each with its recipe, or the missing row.

### 6. `role-initiative-lead/SKILL.md`, "Methods", after the release check

New:

> - IF you are about to deploy or release and the repository has a root `RELEASE.md`, read it at the commit you release and return the last gate passed, or the one that stopped you.
