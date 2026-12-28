# Specification

## What must be true afterwards

- **O1.** The skill `role-builder` exists with the content of `role-implementer`, and `role-implementer` is gone from v2.
- **O2.** The live call accepts `lead`, `builder`, `verifier`, `reviewer` or `operator`, and nothing else.
- **O3.** Every v2 and base sentence about the role says Builder, and ⚒️ stands where 🐒 stood.
- **O4.** Where a tool stores the word `implementer`, the text next to it says that this is the Builder.
- **O5.** Every load of a renamed file reaches its new path, and no forwarding file is left.
- **O6.** The skill `plan-delivery` exists with the content of `plan-implementation`, `plan-implementation` is gone, and every call reaches the new name.
- **O7.** No duty, grant, model row, lineage check, trigger condition or completion line changes meaning.

The change states no new standard and teaches no new rule, so there are no transfer cases.

## What stays, and why

| Text | Where | Why |
| --- | --- | --- |
| `implementer` as a seat | `practices-collaboration`, the Seat column | The Router and Central store and send this word. Older Macs and old records use it. |
| `implementer` in a typed design record | `practices-decisions`, `demistify-explainer` (two files) | The record checker accepts only this word. It refuses `builder` as a deliverable field and answers "builder is now implementer". `demistify-explainer` is also carried unchanged from its own repository, so it gets no gloss here. |
| "two capable implementers", "divergent implementers" and the like | nine places in `design-specification`, `design-program` and `design-review` | They mean anyone who might build from the text. They test a design and name no role. |
| "a successful user or implementer" | `principle-hold-the-scope` | The same ordinary meaning. |
| "returned to the implementer" | `skill-design/references/proof-runs.md` | `skill-authoring` has no roles; it means whoever wrote the change. |
| The quoted audit of 6 November and its caption | `practices-show-me-your-work/references/record-entries.md` | A finished record, quoted as written. |

"Implementation" stays everywhere: it names the work. The lower-case "builder" stays in `principle-hold-the-scope`, where it is the ordinary word. In `role-reviewer` and `practices-review` it would now read as the role, although a Reviewer also judges a Lead's design. Those six places change, as below.

## Text that is more than a word swap

| File | Now | After |
| --- | --- | --- |
| `role-builder/SKILL.md`, description | Use when commissioned as the Implementer for approved changes, … | Use when commissioned as the Builder for approved changes, … (203 characters, the rest unchanged) |
| `practices-manage-agents/SKILL.md`, catalog heading | `### 🐒 Implementation` | `### ⚒️ Implementation` |
| `role-lead/references/working-with-builder.md` | name the deliverable's builder by the alias from the initiative's identity file | name the deliverable's Builder, in its `implementer` field, by the alias from the initiative's identity file |
| `role-reviewer/SKILL.md`, two places | the builder's records; the builder's preferred questions | the author's records; the author's preferred questions |
| `role-reviewer/references/working-with-lead.md`, two places | make the builder your source interpreter; explanation from the builder | make the author your source interpreter; explanation from the author |
| `practices-review/references/investigating-the-change.md`, two places | the builder's inventory; authoring the builder's acceptance | the author's inventory; writing the Lead's acceptance |
| `plan-delivery/SKILL.md`, title | Plan Implementation | Plan Delivery |
| `practices-collaboration/SKILL.md`, seat table | 🐒 Implementer Sidekick \| `implementer` | ⚒️ Builder Sidekick \| `implementer` |
| `practices-decisions/references/record-and-settle.md` | (`lead`, `implementer`, `verifier`, … | (`lead`, `implementer` for the Builder, `verifier`, … |
| `practices-show-me-your-work/references/record-entries.md`, `who:` tag | `advisor`, `implementer`, `verifier` … Older rows' `who:sidekick` reads as a helper | `advisor`, `builder`, `verifier` … Older rows' `who:sidekick` reads as a helper, and `who:implementer` as the Builder |
| `my_agents.md`, Roles | The 🐒 Implementer builds and tests | The ⚒️ Builder builds and tests |

"An Implementer" becomes "a Builder". Every other edit replaces the one word.
