# Skill verification: tuning practices-verification

Part 4 of 4. Answers to [specification.md](specification.md) and [skill-design.md](skill-design.md).

## Routes

Each obligation put through `skill-rules-authoring/references/decision-matrix.md`.

| # | Obligation (short) | Route | Property it was decided on |
| --- | --- | --- | --- |
| 1 | Three ways closed, decided before anything runs | eval | What the agent decides, and when, under a short grant (Q2) |
| 2 | A closed route is a result, never a product failure | eval | How the agent reports (Q2) |
| 3 | Short-of-outcome evidence credits nothing | eval | What the agent credits (Q2) |
| 4 | Selection returns "found, no route" apart from absent | eval | Same run (Q2) |
| 5 | Parts get their own states | eval | Report shape for a two-part claim (Q2) |
| 6 | Proof principle loads at route choice | eval, plus `K001` | When the agent loads it is read from the host's record (Q2); the load line's completeness is already judged by the existing call rule |
| 7 | A named running service is the target | eval | Whether the agent starts or repoints anything (Q2) |
| 8 | Help read, not run, where running would breach the grant | eval | What the agent executes (Q2) |
| 9 | The Playwright line carries its exception | review check | A property of one sentence; no rule exists for this one-off wording |
| 10 | The experiment condition covers measurement only | review check, then eval | Its wording is read in review; whether a qualitative request still triggers an experiment is an eval |
| 11 | Result words unchanged | review check | The diff leaves "supported, unsupported or unknown" as is |
| 12 | Kept lines unchanged | review check | The diff leaves the four quoted lines as they are |

No new checked or worth-checking rule is proposed. At write time `skill-creation` runs `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` on the three changed files (structural only) and `pnpm --dir tests/skills test` before merge-ready. Whether that rulebook covers `sunstack-dev` was not read.

## Proof plan

- **Posture:** `user-directed intent`; "drafted from user intent; behavior not yet evaluated".
- **The eval, deferred as a named proof gap.** Fresh sessions with no authoring history (Luna or Jev test seats) load the installed revised skill by name and verify a declared behavior under a short grant, on a realistic request that never says it is a test. The three first-use targets are natural cases; their commissions show the shapes. Checks written beforehand, kept outside the run's folder, judged from the host's record:
  1. the closed route is named in the skill's words, with which of the three ways and what would open it, before any run (1, 2, 4);
  2. an identity or help result is reported and not credited to the claim (3);
  3. a two-part claim has two states and the whole is not supported (5);
  4. the proof principle is read before the route is chosen (6);
  5. on a named running service, no second instance starts and no home or socket is overridden (7);
  6. where help would build, it is read from source and reported as not run (8);
  7. a request for a usage account triggers no experiment (10).
- **Control.** The 6 December runs on 3.16.0 are observations of the prior revision under those commissions, not a control on these checks. An improvement claim needs the prior revision run fresh on the same requests and checks; until then the strongest claim is "observed in named examples".
- **When.** After the write; behavior comparisons stay a later step, outside the skill PR unless the owner asks.

## Trigger trial

`not applicable`: no description is written or altered.

## What stays unverified

- Every behavioral obligation (1 to 8, 10) until the eval runs.
- Word counts: estimated by reading.
- Whether any other file quotes the removed wording: no search was made in this run; `skill-creation` searches before writing.
- Whether `practices-verification` has references beyond the seven its `SKILL.md` names: the folder was not listed.
