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
- **Loads it:** "Check that this repo's agent documents still fit together and that a red check really blocks a merge."
- **Doesn't load it:** "Add oxlint and vitest to this repo with our standard configs." That is `scaffold-project`.
- **Doesn't load it:** "Initialize this repo with our standard linting, tests and hooks." That is `scaffold-project`.

**Result on 28 December 2026,** one session for each prompt, with the final description of `setup-repo` shown and the base plugins installed:

- Both scaffolding prompts opened `scaffold-project`, and `setup-repo` stayed quiet. The sessions were offered `scaffold-project` twice, as installed and with a changed description that has since been taken out; one opened the installed copy, the other the changed one.
- `setup-repo` opened on neither of its own prompts. Both sessions looked for the files its description lists and then worked without it. Until that is solved, ask for `setup-repo` by name.

An earlier trial with other descriptions could not decide, because its folder lacked the base plugins. Codex 0.179 shows a session only the names of skills, not their descriptions, unless `omit_skill_descriptions` is switched off, as it was here.

## Proof claim

Drafted from the owner's direction; behavior not yet evaluated.

## What stays unverified

- Hosts other than GitHub.
- Whether agents open the files because `AGENTS.md` names them. The reader's test shows it.
