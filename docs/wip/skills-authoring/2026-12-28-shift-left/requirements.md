# Requirements

## The change

Seven skills get short changes, so that the real programs run early, faults arrive as one list, repeated repair rounds stop for thought, and the Reviewer sees the product. Two roles also get a link to their repository document.

- **Class:** `behavior-changing`. Each change alters steps an agent follows, and two skills gain a branch or a call to read a file.
- **Operation:** `update`, seven skills, one run each. No trigger changes.

## The need

The owner ticked these changes on a review page on 28 December 2026. On planning they asked, typing fixed: "Does the planning skill now also reference the roles and properly explain how to use them? Where is planning defined as a skill?"

The answer today: `plan-implementation` is the planning skill, from now on `plan-delivery`. It says the Lead writes the plan and helpers return evidence, and it names the Implementer and the Verifier in passing. It never says who does what for a step, and it names neither the Reviewer nor an Operator.

**Success:**

- A plan's first step runs the real path, and each step says who does what.
- A Verifier hands over one list.
- A second round with new faults makes the Lead look for the shared cause.
- A Reviewer has opened the product.
- A Verifier starts from `VERIFICATION.md`, and whoever releases starts from `RELEASE.md`. The owner agreed to both links on 28 December 2026.

## Evidence

From the owner's review page of 28 December 2026, about one night's delivery; not checked again here:

- No step ran the whole app early. A real agent first ran in it about 17 hours after the pull request opened.
- There were 21 repair orders, one after another. About 10 of 17 faults had one cause, and each round failed a different check, so the rule about "the same check" never applied.
- A change passed acceptance, review and merge with its real run written down as "not run".

Checked at `bc5b904d`: no file in `sunstack-workflow-v2`, `sunstack-dev` or `skill-authoring` names `VERIFICATION.md` or `RELEASE.md`.

**Basis:** `user-directed intent`.

**Who reaches it:** the Lead when planning and when reading a Verifier's report, the Verifier during an observation, the Reviewer before a verdict, and whoever runs a release.

## Non-goals

- Forms, models and commissioning rules; `practices-manage-agents` keeps them.
- A fixed limit on repair or review rounds.
- The repository documents themselves. They come later, by running `setup-repo`.
