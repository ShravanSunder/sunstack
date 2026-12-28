# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1 to O3, O5, O6 | Eval | The first real runs, below. |
| O4, O7 | Eval | The host's record of the run shows which skills it loaded and that the first edit came after the list of findings. |
| O8 | Review check | Each of the three shapes fits the files that two repositories already have. |
| Every call | Judged rule | `sunstack lint` on the changed files, with each nudge answered. |
| Description | Mechanical and judged rules, and the trial below | It opens with "Use when" and stays under 225 characters. |

No test pins the wording.

## The first real runs

The four repositories are the test, one pull request each, after the release. Two of them have a known fault that a good run must find by itself:

| Repository | Known fault |
| --- | --- |
| website | its `CLAUDE.md` hides `AGENTS.md` from Claude |
| terminal app | no `RELEASE.md`, no `CLAUDE.md` |

The Router is the control: it has all five files and names them, and lacks only `CLAUDE.md`. A run there must not invent work.

Then the reader's test: a fresh Luna session in each role gets a small task in one of these repositories and nothing about this change. The host's record shows whether it opened its file before acting. The same task on the old files is the control.

## Trigger trial

Each prompt runs in a fresh Luna session that sees the description beside its neighbours. The loaded skill is read from the host's record.

- **Loads it:** "Get this repo ready for our agents. I think half the files they need are missing."
- **Doesn't load it:** "Add oxlint and vitest to this repo with our standard configs." That is `scaffold-project`.

Two more near misses, because these neighbours are close:

- "Initialize this repo with our standard agent rules, linting and tests." That is `scaffold-project`.
- "The README still describes the old CLI flags. Fix it." That is `docs-maintain`.

**Tried on 28 December 2026, four sessions for each prompt:** `setup-repo` was opened in none of the four that should. On the near misses it was opened once for the linter prompt, once for "Initialize this repo", and never for the README. The trial can't decide yet. The sessions also got the owner's global instructions, which ask for the installed base skills, and the trial folder could not offer those; several agents stopped there. It has to run again after the release, with the plugins installed.

Codex 0.179 shows a session only the names of skills, not their descriptions, unless `omit_skill_descriptions` is switched off. Half of the sessions ran with it off.

## Proof claim

Drafted from the owner's direction; behavior not yet evaluated.

## What stays unverified

- Hosts other than GitHub.
- Whether agents open the files because `AGENTS.md` names them. The reader's test shows it.
