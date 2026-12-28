# Skill design

## Runs

First commit of the shared pull request.

| Run | Skill | Surface |
| --- | --- | --- |
| 1 | `presentation-html` | main path: one branch; depth: one reference deleted, two edited |
| 2 | `discuss-pathfinding` | main path: two examples; depth: three sentences |
| 3 | `docs-maintain` | main path: one rule |
| 4 | `practices-show-me-your-work` | main path and depth: six exceptions |
| 5 | `plan-implementation` | main path: one sentence, with the plan reference it loads |

Beside the runs: the plugin folder, three marketplaces, v2's three manifests, `README.md` and `AGENTS.md`, the repository's `AGENTS.md` and `README.md`, two architecture pages, the shared references, and the tests above.

## Surfaces

- **Trigger:** none changes.
- **Sensitive surfaces:** the installed copies. Removing them is a home-level write, deferred to the release.
- **Topics applied:** `change-classes`, `calls-and-placement` (one home, no forwarding file), `steering` (deletion test), `platform`, `security`.

## Installed copies

- **Claude Code and Codex** hold version 1.1.0, switched off. At the release: uninstall it in each client on each Mac.
- **Antigravity** has no copy.
- **devfiles** switches it off in three lines of the Codex template. Those lines can go with the next change to that template; they do no harm meanwhile.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | The phase map goes instead of being rebuilt for v2 | It was generated text about v1. `AGENTS.md` and the skills say how v2 fits together. |
| D2 | `originating planner` goes | One planner is left. Old plans keep the line; no program reads it. |
| D3 | The base's plan reference stays where it is | Only the planning skill still loads it, so it could move there. That is a move, not part of this deletion. |
| D4 | The scenario loader's three old skill names become today's | They decide which scenarios must bring an evaluator. With the old names, today's design skills escaped that. |

**For the owner:** `plugins/sunstack-dev/retired-skills/` is the same kind of archive: 76 files, 5,629 lines, installed with the base on every Mac and read by nobody. Recommended: delete it, with the test that guards it. That is prepared as a commit of its own. Without an answer it stays.

## Coordination

- **Base:** `main` at `bc5b904d`. Versions are taken fresh against `main` when the pull request opens: a minor step for `sunstack-dev` and for `sunstack-workflow-v2`, once for all four commits.
- **Pull request #280** and the unfinished design of 23 December edit neighbouring lines in v2. Neither is adopted or changed here.

## Run status

All five runs: `implemented`.

## Review record

Reviewed on 28 December 2026 by two reviewers from different model families. Accepted: the scenario loader's names and the unreachable plan homes. No finding was rejected.
