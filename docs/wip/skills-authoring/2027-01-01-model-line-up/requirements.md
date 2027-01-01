# Requirements

## The change

The model catalog of `practices-manage-agents` becomes one table. A Lead reads off the model for each role, and knows when the next choice is allowed.

- **Class:** `behavior-changing`. It changes which model a Lead picks, when they may take another, and how the catalog is laid out, in the skill's main path. Two other skills point into the catalog by section name, so it is not `scoped`.
- **Operation:** `update`, one skill, one run.
- **Owner of the behavior:** the `Model catalog` section of `practices-manage-agents`. No other active skill names a model for a role.
- **Reusable behavior:** the catalog helps a Lead pick the owner's current model for a job, and move to the next one only when the first can't be used.

## The need, in the owner's words

1 January 2027, typing fixed, New York time:

- 13:44: "Neon is always Lead. Astra implementer for bucket 1 jobs." The commissioner reads bucket 1 as Cross-domain and Cross-system work in the product itself.
- 14:10: a table with Lead Neon / Opus 5.6, Verifier Opus 5.6 / Neon, Reviewer Opus 5.6 / Neon, Fixed steps Luna / Helium.
- 14:11: "We have 2 dimensions of complexity, so that's how you should split the build, or we can simplify it. I think what's in the skill is situational and depends on quota, so that needs to be specific."
- 14:12: "Effective for anything new now, no need to change running stuff."
- 14:13: "We need manage-agents updated, as complexity is based on manage-agents and its dimensions of complexity, not just hard or easy." "We have Astra room again."
- 14:15: "Can the verifier be Opus 5.6 medium? And Neon is usually high."
- 14:16: "For operators, high standardized is fine."

"Implementer" is the role now called Builder. These words end the pause of OpenAI Astra of 31 December 2026, which an earlier version of this design set carried.

**Success:** a Lead that opens the catalog names the right model for each role in one look. When an account is empty they know it from a command, not a guess, and take the next choice.

**Who reaches it:** a Lead or Initiative Lead choosing a model; a Builder or Verifier choosing one for a helper; a Reviewer or design author checking that a model is allowed.

**Basis:** `user-directed intent`.

## Evidence

| Signal | Source |
| --- | --- |
| `complete-design` work. Local: no difference between the models. Cross-domain and Cross-system work in the product itself: about 2 corrections a job for Astra, 3 for Opus, 5 for Neon. Website, tests and documents: no gain from Astra at any span | 212 finished jobs since 1 December 2026, reported by the commissioner; the records were not opened for this set |
| Opus 5.6 found clearly more than Opus 5.5 as Verifier and as Reviewer, at the same price | the same report |
| `codex-router quota --format plain` prints the next usable OpenAI and Claude account, or `none`, and each account's weekly limit, floor and sign-in, and ends. Without `--format plain` it stays open on a terminal | both run on a terminal on 1 January 2027, and the code that prints `none` |
| `agy usage` prints Google's weekly limit under `Gemini Models`, and ends | run on a terminal on 1 January 2027 |
| No table uses Workhorse, Daily driver or Frontier, and no other file in the repository uses them for a model. "Work level" in `practices-delegation` is another thing: project, milestone, task | text search over the repository |
| `role-reviewer` and `design-review` send their reader to `Independent review` and `Ask-first models` only | both files |

## Non-goals

- The meaning of the spans, and the rules on forms, waivers and ask-first models.
- Making a session that already runs switch models.
- Claude Haiku 5.5 as an Operator. The owner may still add it.
- Any percentage the owner did not set.
- `role-verifier`, which already asks for the real product.
