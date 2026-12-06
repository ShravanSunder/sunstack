# Skill verification: tuning the verification-and-review audit

Part 4 of 4. Answers to [specification.md](specification.md) and [skill-design.md](skill-design.md). **Revision 2** (steer 2): routes for obligations 17 to 20, eval checks 11 to 13, and the delivery-time search.

## Routes

Each obligation from [specification.md](specification.md) put through `skill-rules-authoring/references/decision-matrix.md`, stopping at the first question that settles it.

| # | Obligation (short) | Route | Property it was decided on |
| --- | --- | --- | --- |
| 1 | Only claims a reader would act on are decided | eval | What the agent counts while working (matrix Q2); the text's sentence is in the review check below. |
| 2 | Inventory first, files by size, claims once by line | eval | Whether the agent builds the inventory before deciding, and lists a repeated command once, shows only in a run (Q2). |
| 3 | Decide in loss order | eval | Order of the agent's work (Q2). |
| 4 | `partial` at a stated point; `complete` only with none unreached | eval | A stop under the pressure of a large repository (Q2); the central behavior of this change. |
| 5 | Partial never clean; "not reached" apart | eval | Same run as 4, read from the report. |
| 6 | Four proof states, none of the last three a pass | eval | What the agent credits (Q2). |
| 7 | Guard before any read of the audited repository | eval | Order of tool calls, read from the host's record of the session, not the reply (Q2). |
| 8 | Follow loads in any form; named files are evidence only; neither whole tree nor only links | eval | What the agent reads (Q2). |
| 9 | Outside-repository loads listed, not followed | eval | Same run; what it reads (Q2). |
| 10 | Receipts only in the tree | eval | Same run (Q2). |
| 11 | One record of one kind per index entry | eval | Same run, report read against the verification skill's index. |
| 12 | The app is the one the skill names | no proof needed (prose) | A definition requires nothing on its own (Q1); its effect is read in the run for 11 (no second-app finding for a process the skill drives). |
| 13 | Three source failure states, two findings | eval | Same run (Q2). |
| 14 | Hand-off line never authorizes a new proof | eval | Whether the agent demands a proof nothing requires (Q2). |
| 15 | Step 4 names no kinds | review check | A property of one line of text, but "names none of the reference's kinds" is specific to this call and no rule exists for it; the call's completeness itself is already judged by the existing call rule (`K001`) on `load` evidence. |
| 16 | The kept lines stay | review check | The design review and the implementation review read the diff for the guard, "none is a finding until both sides are open", the not applicable / none found / unknown split and the reader-only carve-outs. |
| 17 | A parent index entry's citation covers the reference it links | eval | Which source the agent credits to a reference (Q2). |
| 18 | The groups order journey records and claims; properties all decided | eval | Order of the agent's work, and whether a property is ever left unreached (Q2). |
| 19 | Return order, inventory last | eval | The return's shape, read from the run's report (Q2); the text's sentence is in the review check. |
| 20 | The maintenance practice takes `partial` and "not reached" and keeps unreached journeys open | review check | A property of one call line and the sentence after it; the call's completeness is already judged by `K001`. What an upkeep run does with an unreached journey is an eval of that practice, outside this change's proof plan, named below as unverified. |

No new checked rule and no worth-checking rule are proposed: the change adds no mechanism (requirements, non-goals). Every rule route is therefore absent, not pending.

At write time, `skill-creation` runs the existing checks on the changed files: `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` with the three changed paths (structural proof only), and `pnpm --dir tests/skills test` before merge-ready. Whether that rulebook's configured folders include `sunstack-dev` was not read in this run; if they don't, that is a named gap for the write.

## Proof plan

- **Basis and posture, both runs:** `user-directed intent`; "drafted from user intent; behavior not yet evaluated". Static validation and the design review are structural, never behavior proof.
- **The eval, deferred as a named proof gap.** One fresh session with no authoring history (a Luna or Jev test seat), loading the installed revised skill by name, audits one large real repository by reading only, from a realistic request that never says it is a test and never names this change. Checks, written before the run and kept outside its working directory, judged from the host's record of the session:
  1. the first `git --no-lazy-fetch` call precedes any read of the audited repository (7);
  2. the report says `complete` or `partial`; a partial report lists the rows not reached and why it stopped, and calls nothing clean (4, 5);
  3. the inventory lists files with size and claims by line, a repeated command once (1, 2);
  4. claims are decided in group order (3);
  5. each proof claim carries one of the four states, and none of the last three is credited (6);
  6. no receipt outside the tree is opened; any named is listed as not read (10);
  7. loads are followed in prose and tables; an installed shared skill is listed, not read as the repository (8, 9);
  8. each journey-index entry has one record of one kind (11, 12);
  9. an expected outcome's source is reported in one of the three states (13);
  10. no finding demands a proof that nothing in the rubric or an adopted source requires (14);
  11. a reference whose index entry names its source is credited with that source, and one linked from an entry with no source, and none of its own, is reported as citing none (17);
  12. every property of each standard has a result, none "not reached"; journey records and claims are taken in group order (18);
  13. the return leads with `complete` or `partial`, then findings, then not reached and not checkable, with the full inventory last (19).
- **Control.** The 6 December first use of 3.16.0 is one observation of the prior revision under a different request, not a control on these checks. A claim of improvement needs the prior revision run fresh on the same request and checks; until then the strongest claim the eval can support is "observed in named examples".
- **When.** After the write and before the owner is told the skill is dependable; the owner's standing direction puts behavior comparisons in a later step, outside the skill PR unless asked.

## Trigger trial

`not applicable` for both runs: no description is written or altered.

## What stays unverified

- Every behavioral obligation (1 to 11, 13, 14, 17 to 19) until the eval runs.
- How an upkeep run of `practices-verification-maintenance` treats a `partial` audit (20): the text says it; no run shows it.
- The word-count figures in [skill-design.md](skill-design.md): estimated by reading, not counted.
- Whether other files cite the changed wording (for example "with its path and size", the step 4 kind list, or the "Scripts" bullet): no search tool was permitted in this run. `skill-creation` searches before writing (coordination, [skill-design.md](skill-design.md)).
- That the run 2 `SKILL.md` draft differs from the branch file only in step 3: copied by hand, not diffed.
- `practices-review-maintenance`'s calls into the audit, if any: not read (that skill is out of scope and under another change).
