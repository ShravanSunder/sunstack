# Requirements

## The change

New Leads get the owner's default line-up of models, and the catalog says it in plain words.

- **Class:** `behavior-changing`. It changes which model a new Lead picks first, and wording in three `SKILL.md` files. No trigger, call target or rule on families changes.
- **Operation:** `update`, three skills, one run each.

## The need, in the owner's words

Typing fixed:

- 28 December 2026: "The lead system will be Neon Lead, Astra medium Implementer, Neon Verifier, Claude Reviewer for new Leads going forward."
- On the catalog's first paragraph: "Clean this up. The Astra version note should be a > quote in a separate line after. Also, what is 'never the Sidekick rule'? It's confusing, right?"

**Success:** a new Lead that commissions a Builder, a Verifier and a Reviewer picks that line-up without asking, and a reader understands the catalog's rules in one pass.

**Who reaches it:** a Lead or Initiative Lead, when choosing a model.

**Basis:** `user-directed intent`.

## Looked at, and left out

The owner opened a finished app and met commands and screen text nobody had shown them. They want to meet such things before they are built, and don't want small repairs to stop at them.

An earlier version of this change asked for a table of all commands before every interface build. It is gone: it stopped small repairs and missed everything that is not a command. Whether another rule should take its place was tested; see `skill-verification.md`. None does.

## Non-goals

- Whether OpenAI Astra stays in the Verifier and Reviewer tables. That is an open question to the owner, so the rows stay.
- The rule on model families, the span rules, and who may be a subagent.
