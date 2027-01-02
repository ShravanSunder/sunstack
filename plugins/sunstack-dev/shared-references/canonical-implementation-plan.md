# One Implementation Plan

This reference owns the one active implementation-plan contract shared by plan producers, carriers, executors, and reviewers. A completed plan is immutable path-addressed intended work, not a lifecycle ledger. Return its record unchanged to every consumer.

## Inspect the Current Sources

Before producing or validating a completed plan, inspect governing authority, current branch/HEAD, repository instructions, owners, paths, interfaces, tests, commands, proof obligations, security boundaries, and any existing completed plan.

The planner admits one current reviewed project: its page, its record ids and its current review result.

## Canonical Result

A ready plan returns:

```text
plan path: <sole document identity: the plan's page>
supersedes: none | <plan path>
planning result: ready
governing planning basis:
  kind: reviewed-four-document-design
  project page path and its record ids
  current review/remediation result identity
  current applicability anchors
delivery context:
  requested terminal: plan-only | pr-ready-unmerged
  delivery grouping: single:<name> | selected:<option-name>
  PR topology: not-applicable | one-pr | separate-prs
  repositories: <each repository the plan touches>
```

The plan file records the same governing basis and delivery context. These values are immutable plan meaning, not progress. A meaning change creates a new plan path. A superseding plan carries a "Changed from" section: each change, with what it invalidates. That section records meaning lineage only. Never compute a plan hash or digest or add approval chronology, progress, reviewer status, PR state, or tracker state.

Unsettled planning returns no fabricated ready record:

```text
planning result: revision-requested | blocked
plan identity: none | <already-existing canonical ready record, unchanged>
result payload:
  revision-requested: exact correction and semantic or planning owner
  blocked: exact blocker evidence and unblock owner
```

## Delivery Intent and Grouping

The caller supplies the requested terminal. Direct planning uses an explicit terminal or asks once at entry when ambiguous.

Planning chooses technical strategy and the one coherent vertical grouping when only one exists. When materially different grouping options exist inside one PR shape, it picks one, records the choice as a decision entry citing its alternatives and reason through `practices-show-me-your-work`, states the chosen grouping in the plan with that entry's id, and returns `ready`. One deliverable defaults to one PR. A deliverable that builds on another one's open PR starts on top of it, as `work-order.md` says; that is no split. A split into several PRs is proposed at plan review with its reason and decided by the owner before implementation starts, for every kind of work; `separate-prs` and its stack layout record that decision, a decision entry in the work's record. The delivery context names each repository the plan touches. Do not ask about ordinary file, sequence, code, or proof mechanics.

Optional tracking remains outside this record. At planning entry, preserve an existing tracking selection or offer once between no tracking and one available named `ops-*` owner. No tracking continues immediately. A named selection is returned as separate current call context for the goal or direct-planning caller to invoke; tracker state never gates delivery.

## Plan Home

A plan lives with its project, tracked, as a page in its `plans/` folder: `<project>/plans/<yyyy-mm-dd>-<slug>.html`, composed with `presentation-html`, linked from the project page and linking back to it.

A superseding plan sits beside the plan it replaces, in the same form. A `plans/` folder holds plan files only: progress, tracking, status, ledger and scratch files live in the trace or in `tmp/`.

Every plan includes its result, governing basis, delivery context, planned-at branch/HEAD, goal, scope/non-goals, current evidence, write surfaces, proof-bearing slices, necessary dependency edges (in a design-bearing plan, the deliverables' `blockedBy` records are their only home: the plan names the deliverables it depends on and never restates the edges), obligation-to-proof mapping, integration gates, risks, and stop/replan conditions. In a design-bearing plan, the mapping names the slice and command that earn each planned check the plan admits: every check of its `core` deliverables, unless the plan is scoped to one deliverable, when it admits that deliverable's checks only, names the checks of the deliverables it depends on as prerequisites earned there, and lists the checks it leaves for later deliverables.

## Preserve and Admit

Producers verify every field before returning. Carriers preserve the record unchanged and never repair a mismatch. A missing path, later meaning change, stale governing basis, incomplete delivery context, or missing required field is a blocking discrepancy. A correction to an existing ready plan returns `plan-defect`, whatever the plan's origin. A genuine gap in Requirements, Specification, Program Design or Verification Design returns its gap token from `phase-return-tokens.md` first, then `plan-defect`.

An executor returns exactly one:

- `admit`: result is `ready`; terminal is `pr-ready-unmerged`; the plan resolves; opened plan, governing basis, and delivery context agree; authority and repository source remain current; and no real design, proof, authority, or environment blocker is open.
- `route`: result is `revision-requested`. Return the exact correction without execution depth. When it identifies a design gap, return the corresponding gap token first. For a correction to an existing ready plan, return `plan-defect` once any design gap is resolved. For other corrections, return the correction and its owning planning action to the caller.
- `blocked`: result is `blocked`, terminal is `plan-only`, plan identity is absent, or any record/basis/context/current-source check fails; return the exact discrepancy and owner.

Validation, handoff, tickets, tracker state, or plan completion never upgrade the requested terminal or repair the canonical record.

Good signals: one immutable plan path, current governing authority, complete delivery context, proof attached to obligations, only meaningful edges, explicit design-gap routes, and no redundant approval stop.

Bad signals: tickets as another plan, `Status: approved`, approval evidence, mutable progress, validation changing the result, document hashes, placeholder grouping/topology, inferred implementation authority, a plan that re-chooses a planned check's observation or passing condition, or a carrier silently repairing the plan.
