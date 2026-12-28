# Requirements

## The change

Two names change in v2, together. The role 🐒 Implementer becomes ⚒️ Builder, and the skill `plan-implementation` becomes `plan-delivery`. Duties, rules, models, grants and steps stay as they are.

- **Class:** `behavior-changing`. It alters a trigger (the skill's name and description), the `role` value in the live call, the paths of four callees with their call sites, a second skill name, and prose in thirteen skills. It isn't `scoped`, which allows one home and no trigger or call-site change. It isn't `mechanical`, because an edit to `SKILL.md` prose never is.
- **Operation:** `update`, thirteen skills, one run each. No new skill: `role-implementer` and `plan-implementation` keep their content under new names.
- **Reusable behavior:** a Lead starts the agent that makes the change with `role: builder`, and that agent finds and follows `role-builder`.

## The need, in the owner's words

28 December 2026, typing fixed:

- "Builder is a great word if that is in the skill with update and properly integrated. It is more generic, works as roles too ⚒️"
- "everywhere, all my v2 workflow skills, my_agents in devfiles"
- "can be a separate ticket to update everywhere"
- On the planning skill: "v2 plugin, plan-*, can we get a better name for it?", and then the choice: "plan-delivery"

**Success:** a fresh Lead starts a Builder with `role: builder`; a fresh session given that call opens `role-builder`; a Lead with a reviewed deliverable opens `plan-delivery`; and a search of the live skills finds the old names only where `specification.md` says they stay.

## Who reaches it

- An agent commissioned with `{ "role": "builder", "files": [...] }`, through the host's skill list.
- A Lead or Initiative Lead commissioning, pairing or accepting, through `practices-manage-agents` and `role-lead`.
- A Verifier or Reviewer whose own skill names its counterpart.

## Evidence

Counted by occurrence at `bc5b904d`, ignoring case, with `git grep -oi`:

| Place | Files | Words | Change | Stay |
| --- | --- | --- | --- | --- |
| `plugins/sunstack-workflow-v2` | 34 | 173, plus three 🐒 | 164 and three 🐒, in 25 files | 9, in 9 files |
| `plugins/sunstack-dev/skills` | 7 | 18 | 11, in 3 files | 7, one of them with a gloss |
| Repository `AGENTS.md` | 1 | 2 | 2 | 0 |
| `plan-implementation`, live files once v1 is gone | 5 | 8 | 8 | 0 |
| Router and terminal app verify skills | 12 | 14 | 14 | 0 |
| `my_agents.md`, its checker, two agent-context templates | 4 | 8 words on 7 lines, plus three 🐒 | all | 0 |

**Basis:** `user-directed intent`. No failure is being fixed, so nothing is reproduced.

## Non-goals

- What the role does, who may take it, its models or its lineage rule.
- The stored word `implementer` in the Router, Central and typed design records.
- `retired-skills`, old changelogs, old design sets, recorded test cases, and the test that reads `plan-implementation` from an old commit.
- Any other wording in the files this touches.
