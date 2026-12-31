# Requirements

## The change

A Lead gets a new default line-up of models, and OpenAI Astra takes no new work until the owner says otherwise.

- **Class:** `behavior-changing`. It changes which model a Lead picks first and which rows may be used, in the main path of `practices-manage-agents`. It also touches one example in a reference and a file outside the skill, so it is not `scoped`. No trigger, call target, model family rule or form changes.
- **Operation:** `update`, one skill, one run.
- **Owner of the behavior:** the `Model catalog` section of `practices-manage-agents`. No other active skill names a model for a role.
- **Reusable behavior:** the catalog helps a Lead pick the owner's current model for each role, and skip a model the owner has paused, without asking.

## The need, in the owner's words

31 December 2026, typing fixed:

- "We are running out of Astra tokens. Let's do Neon Lead, Neon Implementer, Claude Verifier and Claude Reviewer for now."
- "Any future, till I change this. We good? Claude Opus 5.5 medium Verifier, Opus high Reviewer."
- "Helium, not Hydrogen." This is about the Gemini Operator.

"Implementer" is the role now called Builder. The words name no exception for browser checks, so the Verifier they name does those too.

**Success:** a Lead that opens the catalog picks this line-up without asking, gives Astra no new work, and finds no sentence that says otherwise. Ending the pause is a small edit.

**Who reaches it:** a Lead or Initiative Lead when choosing a model, and a Reviewer or design author who opens only the `Independent review` section.

**Basis:** `user-directed intent`.

## Evidence

| Signal | Source, 31 December 2026 |
| --- | --- |
| The catalog's first rows are Neon, Astra medium, Neon, Opus high, and Luna for the Operator | `practices-manage-agents/SKILL.md` on `main` at `2ffb13ac` |
| The same file says that no Opus verification row is selected, prefers Astra or Terra for browser checks and names Hydrogen three times; its example on browser checks sends the reader to a browser row | the same file, and `references/delegation-examples.md` |
| Hydrogen and Helium appear in no other active file of either plugin, `practices-delegation` included | text search over both plugins |
| The plugin's `AGENTS.md` says not to wake Claude agents while a token restriction is in force; the line dates from 10 November 2026 | the file and its history |
| Gemini Helium is offered at high effort | `agy models` |

## Non-goals

- Removing Astra, Luna or Terra for good.
- Making a session that already runs switch models.
- The rules on model families, spans, forms and waivers.
- Any new limit on tokens or on the number of agents.
