# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1, O2 | Search | The command below returns nothing. |
| O3 | Review check | `docs-maintain` still says that an older Markdown set keeps its source. |
| O4 | Existing structural tests | Every load target in the changed skills resolves. |
| O5 | Review check | Each statement on the architecture page is found in the v2 skill it links. |

```sh
git grep -niE 'workflow-v1|\bv1 (packet|markdown|design|set|record)|phase-composition|diagram-vocabulary|orchestrator-(design|implementation)|implementation-pr-wrapup|spec-program-review|spec-design' -- . ':!docs/changelog' ':!docs/wip' ':!docs/specs' ':!docs/plans' ':!docs/superpowers' ':!plugins/sunstack-dev/retired-skills' ':!tests/skills/evals'
```

## Repository checks

Tried in a throwaway copy with the other three commits on top:

- `main` today: 324 tests pass and 2 fail. After all four commits: 276 pass and 1 fails.
- The missing passes are the deleted tests of v1's schemas and of the phase map. Five new cases check the scenario loader, the skill folder names and the Lead's load calls. One of the two old failures was the phase map's.
- The failure that stays is in `milestone-initiative-lead-contract`. It expects a sentence that `main` has already reworded.
- Type check, `claude plugin validate .` and `sunstack lint --check` pass.

## Trigger trial

Not applicable: no description changes.

## Proof claim

Structural proof only. Drafted from the owner's direction; behavior not yet evaluated.

## What stays unverified

- How a client behaves when an installed, switched-off plugin disappears from its marketplace. The uninstall at the release avoids the question.
- The other Macs' installed copies. One Mac was inspected.
