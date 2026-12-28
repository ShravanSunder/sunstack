# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1, O5, O6 | Existing structural tests | Every skill folder in v2 matches its `name`; every load call of the Lead resolves; all four renamed references exist; the startup load resolves. |
| O2 | Search and review | The two lists of accepted values name `builder`. |
| O3, O4 | Search | The two commands below return exactly the lines listed. |
| O7 | Review check | The reviewer reads the diff with renames followed. Any change beyond the swap must be in the table in `specification.md`. |
| The two new names | Two-prompt trial | Below. |
| A Lead and a Builder using the new word | Live check after the refresh | Below. |

No test pins the new wording.

## Search

Old names. Expected: two lines, the quoted audit and its caption in `record-entries.md`.

```sh
git grep -n -e 'Implementer' -e '🐒' -e 'role-implementer' -e 'plan-implementation' -- plugins/sunstack-workflow-v2 plugins/sunstack-dev/skills plugins/sunstack-dev/shared-references AGENTS.md docs/architecture README.md
```

Lower-case word. Expected: 16. Nine are the design tests. The others are the seat, the typed record, the Lead's field note, the older `who:` tag, `demistify-explainer` (two) and `principle-hold-the-scope`.

```sh
git grep -o 'implementer' -- plugins/sunstack-workflow-v2 plugins/sunstack-dev/skills plugins/sunstack-dev/shared-references AGENTS.md
```

## Repository checks

- `pnpm --dir tests/skills typecheck`, then `pnpm --dir tests/skills test`. With all four commits, 276 pass and one fails. The failure is `milestone-initiative-lead-contract`, which `main` already has. Both searches returned what is listed above.
- `sunstack lint` on the changed skill files, with each nudge answered.
- `claude plugin validate .`, the Codex marketplace listing, and equal versions in all manifests.
- devfiles: `bun shared/check-my-agents.ts` and `bun test shared/check-my-agents.test.ts`.

## Trigger trial

Each prompt runs in a fresh Luna session that sees the changed description beside its neighbours and nothing about this change. The loaded skill is read from the host's record.

- **Loads `role-builder`:** "You're the Builder for the upload retry slice. Make the approved change, write its product tests and hand back the proof."
- **Doesn't load it:** "The query builder drops the last filter and the build is red on main. Find out why." This is the new risk: "builder" and "build" are commoner words than "Implementer".
- **Loads `plan-delivery`:** "The design for the export project is reviewed. Write the plan for its first deliverable."
- **Doesn't load it:** "Work out which components the export project needs and who owns the queue." That is `design-program`.

**Tried on 28 December 2026, four sessions for each prompt:** `role-builder` was opened in 3 of 4, and never on its near miss. `plan-delivery` was opened in none, and never on its near miss. The trial can't decide yet. The sessions also got the owner's global instructions, which ask for the installed base skills, and the trial folder could not offer those; several agents stopped there. It has to run again after the release, with the plugins installed.

## Live check after the refresh

1. A fresh session receives `{ "role": "builder", "files": [...] }` for a small real slice. The host's record shows it opened `role-builder/SKILL.md`.
2. A fresh Lead is asked to start that slice. Its call carries `role: builder`. The deliverable's assignment names the Builder under the word `implementer`; the Lead keeps its own seat.

## Proof claim

Drafted from the owner's direction; behavior not yet evaluated.

## What stays unverified

- What a refreshed helper does with an old `role: implementer` call. Nothing is promised.
- Whether the owner's other Macs keep old plugin versions as this one does. Only one was inspected.
