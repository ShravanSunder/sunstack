# Skill design

## Runs

Third commit of the shared pull request.

| Run | Skill | Surface |
| --- | --- | --- |
| 1 | `docs-maintain` (`sunstack-dev`) | main path: its inventory; depth: `references/doc-roles.md` |
| 2 | `setup-repo` (`sunstack-workflow-v2`) | trigger, main path, `agents/openai.yaml` |

## Trigger

Model- and user-invocable: the owner asks for it by its job, not by its name. The description:

> Use when setting up or checking a repo's agent documents and merge checks: AGENTS.md, CLAUDE.md, REVIEW.md, VERIFICATION.md, RELEASE.md, AUTOMATIONS.md. Not for linters, tests, hooks or project scaffolding (scaffold-project).

## Main path

- **The lens:** `AGENTS.md` is the only file every agent always reads. The rest follows from it: name each file, check both directions, one home for each rule.
- **The set:** one table with file, reader and moment, and writer. Its first two columns are what `AGENTS.md` gets.
- **The route:** name the repository and the grant; check without changing; fix through each file's writer; read it as a newcomer and check again.
- **One route, not two.** The two neighbours separate creating from maintaining. Here a missing file and a stale file are found by the same check, so two routes would say everything twice.
- **The end:** in step, changed or blocked, with the old and new text of every changed rule.

## Where it sits

- **Family:** a phase, like `plan-delivery`. It does one step and writes one result. It takes no responsibility, so it is no role.
- **Who may call it:** the owner, a Lead, an Initiative Lead, or another phase. No practice calls it.
- **It may name roles,** because it lives in the workflow plugin. The base file `doc-roles.md` names none.
- **What stays elsewhere:**

| Subject | Owner |
| --- | --- |
| shape and writing of `REVIEW.md` and the review skill | `practices-review-maintenance` |
| the verify skill | `practices-verification-maintenance` |
| shape of the three files nobody taught | `docs-maintain`, in `doc-roles.md` |
| who reads which file, and the merge rule | `setup-repo` |

The three shapes are in the base because `docs-maintain` is also used alone, and a base skill can't read upwards into the workflow plugin.

## Calls

| Form | Target | Returns |
| --- | --- | --- |
| `MUST load` | `sunstack-dev:docs-maintain/references/doc-roles.md` | for each file, what it lacks and what belongs elsewhere |
| `IF` a finding is in one of the other four files or `CLAUDE.md`, load | `sunstack-dev:docs-maintain` | each change with its source |
| `IF` it is in the review file or skill, load | `sunstack-dev:practices-review-maintenance` | outcome, files, gaps |
| `IF` it is in a verify skill, load | `sunstack-dev:practices-verification-maintenance` | outcome, files, gaps |
| `IF` a rule stands twice, `MUST load` | `sunstack-dev:principle-one-owner-per-truth` | its one home, and the copies to cut |
| `IF` a file or section is added beyond the set, `MUST load` | `sunstack-dev:principle-justify-the-complexity` | what goes wrong without it, or left out |
| `MUST load` | `sunstack-dev:principle-write-for-the-reader` | the way from `AGENTS.md` to each reader's first action |

Base skills are found through `sunstack-dev:presentation-html`, as in every v2 skill.

## Sensitive surfaces

| Surface | Decision |
| --- | --- |
| Reading a repository's merge rule with `gh api` | allowed; read only, with the login the agent already has |
| Changing the merge rule | allowed only when the request covers it; otherwise the exact setting is returned |

Third-party source, scripts, credentials: none.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | No reference file | Every run needs the whole text. |
| D2 | The five root files in every repository, short where there is little to say | The owner wants all repositories on the same page. One set is easier to check than exceptions. |
| D3 | The merge rule belongs to this skill | No other skill owns it, and it decides whether a red check means anything. |
| D4 | A host that can't enforce a merge rule is written down in `AUTOMATIONS.md` | That is where whoever merges looks at checks. |
| D5 | `scaffold-project` stays as it is; only `setup-repo` names the border | The owner, 28 December 2026, typing fixed: "Scaffold changes are not required." |

## Coordination

- **Base:** `main` at `bc5b904d`, after the deletion of v1 and the rename. The text says Builder.
- **`practices-review-maintenance`** asks for a cold use by someone else before a new review file counts as ready. A run can end with that gap named.
- **Skill counts:** `sunstack-dev` keeps its 54 skills.

## Run status

Both runs: `implemented`.

## Review record

Reviewed on 28 December 2026 by two reviewers from different model families. Accepted: the two conditional skills, a simpler rule for `CLAUDE.md` with `docs-maintain` as its writer, both places of the merge rule, more distance to `scaffold-project`, where the facts come from, one sentence cut. Not taken up: checking every way Claude can load instructions, and the finer points of how a host enforces a rule.
