# Skill design

## Runs

| Run | Skill | Surface |
| --- | --- | --- |
| 1 | `practices-manage-agents` | main path: the catalog's first paragraph, three tables, two brackets |
| 2 | `role-lead` | main path: the named return of one call |
| 3 | `role-initiative-lead` | main path: the named return of one call |

## Surfaces

- **Trigger:** none changes.
- **Calls:** same targets and conditions. Two returns say "which roles run only as separate Sidekick sessions" in place of "the Sidekick-only rule", because the loaded file no longer uses that name.
- **Sensitive surfaces:** none.
- **Topics applied:** `change-classes`, `generalization`, `steering` (a sentence that changes nothing goes), `proof-claims`.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | "First row is the default" instead of a separate line-up table | One home. A second table would have to follow every later choice. |
| D2 | Astra high leaves the Builder table | The owner named medium. For one task they can still set another effort. |
| D3 | No new rule on showing an interface to the owner | Two wordings were tried and neither changed what a Lead did. |

## Open, for the owner

Nothing in the skills makes a Lead show the owner what users will meet that the owner never asked for. The old sentence only says that the Lead settles it. In the trials a design marked "settled" was passed on without that question. If a rule is wanted, its place is probably earlier, where a design becomes "settled", and it needs its own trial first.

## Coordination

- **Base:** `main` at `7298f63f`. `sunstack-workflow-v2` goes to 0.28.1.
- **Tests:** a separate reader audited them. The result, checked case by case, is the last commit. Its new structure check found one skill call without its plugin name in `practices-delegation`; that is fixed, and `sunstack-dev` goes to 3.22.1.

## Run status

All three runs: `implemented`.

## Review record

The order for this version asked for the files and the design together, so no separate design review ran. Two independent reviewers follow.
