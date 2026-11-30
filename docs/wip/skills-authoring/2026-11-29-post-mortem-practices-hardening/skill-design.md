# Skill Design: Post-Mortem Practices & Lead Hardening (Track B)

## Targets, Owner Plugins, and Run Sequence

| Run | Target Skill | Owner Plugin | Class | Surface Allocation (Trigger / Main Path / Depth / Proof) | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `practices-preflight` | `sunstack-dev` | `behavior-changing` | Trigger (`SKILL.md` description 217 chars; `agents/openai.yaml` unchanged) / Main path (Step 5 `IF` branch + `Completion:` + `## Return` + `## Completion`) / Depth (new `references/unattended-readiness.md`) / Proof (lint + fresh 2-prompt trigger trial + review; pressure proof owner-waived) | `reviewed` |
| 2 | `discuss-clarify-mental-models` | `sunstack-dev` | `behavior-changing` | Trigger (`SKILL.md` description 223 chars; `agents/openai.yaml` unchanged) / Main path (2 Drift Signals, Step 0 Hot-Turn Candid Reset + `Completion:`, map-point exemptions `L30,L34`, plain-words rotate-session route, Red Flag row, Completion Blocker updates `L149,L157,L159`) / Depth (unchanged) / Proof (lint + fresh 2-prompt trigger trial + review; pressure proof owner-waived) | `reviewed` |
| 3 | `practices-show-me-your-work` | `sunstack-dev` | `behavior-changing` | Trigger (unchanged) / Main path (`SKILL.md:8-10` compaction-diary boundary + `L41` typo-fixed quote wording) / Depth (`references/stop-treatments.md` scrub lines 26, 44, 60, 70) / Proof (lint + proxy grep + review; pressure proof owner-waived) | `reviewed` |
| 4 | `practices-delegation` | `sunstack-dev` | `scoped` | Trigger (unchanged) / Main path (one home: unconditional paragraph `SKILL.md:39`) / Depth (unchanged) / Proof (lint + review; pressure proof owner-waived) | `reviewed` |
| 5 | `practices-collaboration` | `sunstack-dev` | `scoped` | Trigger (unchanged) / Main path (unchanged) / Depth (one home: `references/waiting-and-listening.md` wake expiry/retirement + prompt-stall + Red Flag row) / Proof (lint + review; pressure proof owner-waived) | `reviewed` |
| 6 | `practices-cleanup` | `sunstack-dev` | `behavior-changing` | Trigger (`SKILL.md` description 193 chars; `agents/openai.yaml` unchanged) / Main path (`L8` scope, process/wake ownership checks, Allow List rows, `Never without asking` boundary, `When to run`, conditional Main Path step 5 + `Completion`) / Depth (unchanged) / Proof (lint + fresh 2-prompt trigger trial + review; pressure proof owner-waived) | `reviewed` |
| 7 | `practices-retrospective` | `sunstack-dev` | `scoped` | Trigger (unchanged) / Main path (one home: `SKILL.md` Boundaries + Move 5 self-reported attribution slot) / Depth (unchanged) / Proof (lint + review; pressure proof owner-waived) | `reviewed` |
| 8 | `role-lead` | `sunstack-workflow-v2` | `behavior-changing` | Trigger (unchanged) / Main path (`## Boundary` mechanical-work delegation + excuse blocked, `## Methods` `IF` unattended `practices-preflight` call, `## Completion` mirror) / Depth (unchanged) / Proof (lint + review; pressure proof owner-waived) | `reviewed` |

## Surface Designs

### Run 1: `sunstack-dev:practices-preflight`
- **Trigger (invocation & description):** Remains model-invocable + user-invocable (`agents/openai.yaml` unchanged). Updated description (**217 chars**, `<= 225`, preserves `"or choosing who takes a job"` neighbour boundary and searchable nouns):
  `Use when starting an orchestration, plan, commission, or unattended/overnight run: checking inputs, access, credentials, services, tools, agents, disk, prompt safety. Not for finished work or choosing who takes a job.`
- **Main path & call site:** Add Step 5 after Step 4:
  `5. Run the unattended gate when the owner is stepping away. IF the owner is stepping away or starting an overnight/AFK run, load \`references/unattended-readiness.md\` and return \`unattended-ready\` (with the read-back, collision pushback, prompt-risk audit, wake expiry, and helper finish-message check) or \`unattended-gaps\` (with each gap and parked lane).`
  `   Completion: when unattended, \`unattended-ready\` or \`unattended-gaps\` is returned with every gap resolved or parked under Waiting on owner; when not unattended, nothing was loaded.`
- **New reference (`references/unattended-readiness.md`):**
  - *this reference owns:* 4-step unattended/overnight departure check before autonomous work starts.
  - *expected inputs:* planned overnight work queue, active paths/commands, scheduled wakes, assigned helpers.
  - *local procedure:* (1) 5-line order & morning done-bar read-back; (2) explicit pushback naming any conflicting instructions; (3) zero prompt-risk command audit verifying paths sit inside allowed roots, no interactive auth (e.g., Touch ID or SSH passphrase) or out-of-directory copies can stall the turn (excuse blocked: *"the recurring wake will unstick it if it prompts"* — wakes cannot interrupt a waiting tool call), parking any prompt-risk lane under Waiting on owner; (4) bounded wake expiry + verification that every helper brief instructs an explicit finish message.
  - *return:* `unattended-ready` (read-back, collision pushback, prompt-risk audit, wake expiry, helper finish-message check) or `unattended-gaps` (each gap and parked lane).
  - *complete when:* all four checks have an observed result, zero prompt-risk commands remain in the active unattended queue, and `unattended-ready` or `unattended-gaps` is returned to `practices-preflight`.
- **`## Return` (`SKILL.md:47-49`) & `## Completion` (`SKILL.md:59`) update:** Wire `unattended-gaps` into the gap list that prevents returning `ready`, and add "or an unattended run started without `unattended-ready` (read-back, collision check, prompt-risk audit, wake expiry, and helper finish-message check) or with an `unattended-gaps` gap that is neither resolved nor parked under Waiting on owner" to `## Completion`.

### Run 2: `sunstack-dev:discuss-clarify-mental-models`
- **Trigger (invocation & description):** Remains model-invocable + user-invocable (`agents/openai.yaml` unchanged). Updated description (**223 chars**, `<= 225`):
  `Use when understanding drifted (repeated corrections, hollow agreement, owner frustration, agent reversals, ambiguous terms) or asked to reconverge, reflect back or re-anchor. Not for edits, review, research or pathfinding.`
- **Main path edits:**
  - *Drift Signals (`L20–29`):* Add two bullets (using "user" consistently with the skill body):
    - `the user expresses frustration or sharp pushback;`
    - `the agent reverses an earlier claim or starts defending past actions instead of citing opened files.`
  - *Map-point carve-out (`L30, L34, L62, L82`):* Update `L30`, `L34`, `L62`, and `L82` so that when Step 0 (Hot-turn candid reset) fires, Turn 1 delivers the candid 3-bullet reset with no fired view (`diagram-rendering-and-fallbacks.md` is not loaded on Turn 1), the first drawn map point starts at Step 1 only if a structural split remains, and when Step 0 closes with no structural split, its plain verdict and route are the close (no close map is drawn).
  - *Workflow Step 0 (before Step 1):*
    `0. Hot-turn candid reset (when any of the user frustration, sharp pushback, reversal, or defensiveness signals above triggered this skill). Stop edits immediately. Before loading layout references or drawing a map, reply in three plain bullets: (a) what you actually opened and read (with paths), (b) what you have not read yet, and (c) where you think the two pictures split. If no structural split (a disagreement about the model itself, not a fact that reading settles) remains once those facts are on the table, close with a plain verdict and route sentence (IF a trace is open, record a checkpoint through \`practices-show-me-your-work\` and return the checkpoint reference); otherwise proceed to step 1's drawn divergence or re-anchor map. Completion: edits are halted, the three plain bullets separate opened files from unread assumptions, and the turn either closes cleanly with verdict and route (no structural split) or hands off to step 1.`
  - *Route Targets (`L121–129`):* Keep `discuss-clarify-mental-models` strictly read-only. Add a plain-words entry matching `L128`'s style (zero new jargon token):
    `- rotate to a fresh session (through the caller or owning role): the same split has recurred a third time in a long or compacted session — stay read-only, state the confirmed picture and open questions in the close verdict (recording a trace checkpoint via \`practices-show-me-your-work\` if a trace is open), and route to the caller/owning role to write the handoff file and start a fresh session.`
  - *Red Flags (`L130–143`):* Add row: `| "Let me draw a quick diagram or explain why I did that first." | Under frustration or a reversal, start with opened vs unread files and the split in 3 plain bullets; justification hides gaps. |`
  - *Completion Blockers (`L155, L158, L163, L165`):* Exempt all four close/map blockers (`L155` drawn map, `L158` split origin/settling question, `L163` close-map falsifier/disposition, `L165` coverage-ledger carrier) when Step 0 (Hot-turn candid reset) closes with no remaining structural split (verdict + route still required). `L166` ("the response writes or edits artifacts") stays strictly enforced.

### Run 3: `sunstack-dev:practices-show-me-your-work`
- **Main path (`SKILL.md`):**
  - Opening (`L8–10`): add 1 sentence preserving `L10` ("The log never lives in a product repository"): durable work state lives in the work trail (with durable project artifacts in their repository homes), never in a growing local scratch or compaction diary re-read after every compaction.
  - Recording (`L41`): add 1 clause when quoting the owner's words — `(obvious typos fixed, meaning kept; profanity dropped)`.
- **Depth (`references/stop-treatments.md`):** Replace raw profane/typo-riddled owner quotes on lines **26 (E01), 44 (E03), 60 (E02), and 70 (E09)** with calm, typo-fixed summaries that preserve the exact owner intent and teaching lessons (leaving line 78 untouched for Track A's `practices-decisions` cutover).

### Run 4: `sunstack-dev:practices-delegation`
- **Main path (`SKILL.md` — one home, unconditional paragraph `L39`):** Place the two requirements in the unconditional paragraph at `L39` (so every brief — host-shaped or fallback — obeys them, never bypassed by `L31`'s `Otherwise` branch): every brief instructs the helper to send an explicit completion message as its final step (never stopping silently) and to write bulky logs, diffs, or full open-point lists to a linked file so inline report truncation never hides caveats.

### Run 5: `sunstack-dev:practices-collaboration`
- **Depth (`references/waiting-and-listening.md` — one home):**
  - Under *Choose the waiting path* (wake row, `L12`): add that every recurring wake carries an explicit expiry and session-owned obsolete wakes are cancelled on session retirement (preserving `L35`'s exception for owner-requested standing reminders).
  - Under *While waiting* (`L21`) + Red Flags table (`L25–29`): add that a wake cannot interrupt a tool call stalled on an interactive prompt, with Red Flag row: `| "the recurring wake will unstick it if a command prompts" | A wake cannot interrupt a waiting tool call; never rely on wakes to rescue a prompt-risk command. |`

### Run 6: `sunstack-dev:practices-cleanup`
- **Trigger (invocation & description):** Remains model-invocable + user-invocable (`agents/openai.yaml` unchanged). Updated description (**193 chars**, `<= 225`):
  `Use when a slice, milestone, PR, investigation or session ends, a merged worktree remains, or disk runs low, to clear task residue, wakes or preview servers. Not for archiving docs or PR state.`
- **Main path (`SKILL.md`):**
  - *Opening (`L8`):* Extend by one phrase: "The target is bulk (build output, large logs, task temp folders, finished worktrees) plus session-owned obsolete wakes and ephemeral preview servers or headless browsers when a session retires."
  - *Process/wake ownership checks (beside the 4 path checks):* Before stopping a session-owned ephemeral preview server/headless browser or cancelling a wake, verify four checks: (1) exact PID/port/command or wake ID traced to this session's own commands/trace; (2) confirmed unused by any other active session; (3) evidence/screenshots already saved; (4) never run as part of a worktree removal, and never cancel an owner-requested standing reminder.
  - *When to run (`L19–25`):* Add bullet: "When retiring a session or closing a lane, cancel session-owned obsolete wakes and stop ephemeral local preview servers or headless browsers this session started."
  - *The allow list (`L32–44`):* Add two bounded rows gated by the four process/wake ownership checks:
    - `kill <session_owned_pid>` (ephemeral local preview server or headless browser started by this session; exact PID/port verified from this session's trace/commands, unused by other sessions, evidence kept, never during worktree removal)
    - `agent-collaboration` wake cancellation for `<session_owned_wake_id>` (obsolete wake scheduled by this session; never an owner-requested standing reminder)
  - *Never without asking (`L53`):* Clarify: "killing unrelated builds or shared services, ending processes as part of a worktree removal, cancelling owner-requested standing reminders, or deleting a stale lock to force progress;"
  - *Main path (`L56–62`):* Add conditional Step 5: `5. IF retiring a session or closing a lane, list session-owned wakes and ephemeral preview servers/headless browsers from the trace/commands, verify the four process/wake ownership checks, cancel/stop each verified item via the allow list, confirm each is gone, and hold/report any shared or unverified process. Completion: each verified session-owned wake/preview process is confirmed stopped/cancelled or held with the check it failed; when not retiring a session/lane, skipped.`
  - *Completion (`L75`):* Add `or a verified session-owned wake or ephemeral preview process was left running at session/lane retirement.`

### Run 7: `sunstack-dev:practices-retrospective`
- **Main path (`SKILL.md` — one home):**
  - *Boundaries (`L10–15`):* Add 1 sentence: `When the writer is the same session that experienced the failure, label the account self-reported (non-independent) and recommend an independent check before adopting structural changes from it.`
  - *Move 5 Return the account (`L42–49`):* Add required output slot: `whether the account is independent or self-reported (non-independent, with independent check recommended before structural changes);`

### Run 8: `sunstack-workflow-v2:role-lead`
- **Main path (`SKILL.md`):**
  - *Single home — `## Boundary` (`L64`):* Add: `Delegate prescribed mechanical edits, file copies, version bumps, and routine PR mechanics to an Operator or bounded helper selected through \`practices-manage-agents\` (still naming a deliverable row first under the commission rule above for any product-changing procedure); reserve the Lead seat for decisive source reads, design, briefs, and acceptance. The excuse this blocks: "it's faster if I just copy the files and bump the version myself."`
  - *`## Methods` (`L39–55`):* Add: `- IF the owner is stepping away or starting an overnight/AFK run, load \`sunstack-dev:practices-preflight\` at its unattended gate and return \`unattended-ready\` (read-back, collision pushback, prompt-risk audit, wake expiry, and helper finish-message check) or \`unattended-gaps\` before continuing autonomous work.`
  - *`## Completion` (`L72`):* Add `an unattended or overnight run started without \`unattended-ready\` from \`sunstack-dev:practices-preflight\` or with an \`unattended-gaps\` gap neither resolved nor parked under Waiting on owner,`

## Governing `domain-skill-crafting` Topics

- `change-classes.md` — classifies Runs 1, 2, 3, 6, 8 as `behavior-changing` and Runs 4, 5, 7 as `scoped` (with single owned home and full excluded-surface list).
- `descriptions-and-invocation.md` — governs Run 1 (217 chars), Run 2 (223 chars), and Run 6 (193 chars) descriptions (`Use when`, `<= 225`, neighbour boundaries kept, fresh-session 2-prompt trigger trials).
- `main-path.md` — governs Step 5 (`practices-preflight`), Step 0 (`discuss-clarify-mental-models`), Step 5 (`practices-cleanup`), and every step's `Completion:` criterion.
- `calls-and-placement.md` — governs branch-only `references/unattended-readiness.md`, unconditional placement at `practices-delegation:39`, aligned caller/callee return shapes, and zero product-specific workflows in generic skills.
- `steering.md` — governs rationalizations beside bright lines (Runs 1, 2, 5, 8), Move 5 attribution slot (Run 7), and sentence-level deletion test before review.
- `generalization.md` — governs repository-independent rules with 2 transfer cases per rule (all 9 passing).
- `proof-claims.md` — governs honest proof posture (`drafted from approved intent`; fresh-session trigger trials planned; pressure testing owner-waived).
- `platform.md` & `security.md` — govern `sunstack-dev 3.13.0` / `sunstack-workflow-v2 0.15.0` version bumps, manifest sync, `agents/openai.yaml` dispositions, public-safe changelog, and `claude plugin validate .` + `sunstack lint`.

## Sensitive Surfaces (`security-gate.md` Return Labels)

### Run 1 (`practices-preflight` / `references/unattended-readiness.md`)
```text
sensitive surfaces: private auth material, tokens or sensitive-value paths; shell commands or subprocess behavior
entry points: practices-preflight Step 5 -> references/unattended-readiness.md (triggered when owner steps away / overnight / AFK)
untrusted inputs: planned command list, file paths, wake schedules, helper briefs in current session
privileged actions: none added (explicitly forbids running interactive auth/credential prompts or out-of-root writes when AFK; reuses existing in-memory credential check boundary)
third-party source: none
license / permission state: n/a (owner-authored repo skill)
copy-vs-adapt decision: n/a
decision: allowed (reduces unattended credential/prompt-stall risk; zero secret values or item refs written)
required proof: static validation (claude plugin validate .), sunstack lint, public-safety grep confirming zero secrets/refs/paths, independent skill-review
public-safe constraints: no real vault names, op:// item refs, account emails, or machine paths in skill or reference text; macOS Touch ID named strictly as a labelled example
review route: standard independent skill-review (design + implementation stages)
```

### Run 6 (`practices-cleanup/SKILL.md`)
```text
sensitive surfaces: shell commands or subprocess behavior; privileged actions (terminating session-owned local processes and cancelling session-owned Router wakes)
entry points: practices-cleanup Step 5 + Allow List rows (triggered at session or lane retirement)
untrusted inputs: process IDs, ports, wake IDs from trace/session commands
privileged actions: stopping local preview servers/headless browsers (`kill <session_owned_pid>`) and cancelling obsolete wakes (`agent-collaboration`), strictly bounded by 4 ownership checks (traced to this session, unused by other sessions, evidence kept, never during worktree removal, never owner-requested standing reminders)
third-party source: none
license / permission state: owner-approved in Review 89c00b49 (2026-11-29) and follow-up authorization
copy-vs-adapt decision: n/a
decision: allowed (bounded strictly to verified session-owned ephemeral processes/wakes; preserves Never-without-asking ban on unrelated builds/shared services/worktree-removal kills)
required proof: static validation (claude plugin validate .), sunstack lint, independent skill-review verifying ownership checks and Allow List / Never-without-asking consistency
public-safe constraints: no machine-specific paths, ports, or session IDs baked into rules
review route: standard independent skill-review (design + implementation stages)
```

### Runs 2, 3, 4, 5, 7, 8
- `sensitive surfaces: none` (Run 5 wake-cancellation prose stays inside existing `agent-collaboration` bounds without adding new commands or permissions).

## Decisions Table

| ID | Default Taken | Rationale |
| --- | --- | --- |
| D1 | Put Unattended/Overnight Gate inside `practices-preflight` (`references/unattended-readiness.md`) rather than a new standalone skill | Owner selected Option A (`in-preflight`) in Review `89c00b49`; avoids duplicating infrastructure checks and keeps skill count lean. |
| D2 | Defer new user-only commands (`afk-check`, `rotate-session`, `check-claim`) out of this PR | Owner said *"i dunno what this means ill check later"* (2026-11-29); never ship unapproved new skills. |
| D3 | Skip behavioral pressure testing (owner-waived), while STILL running fresh-session 2-prompt trigger trials for the 3 changed descriptions (Runs 1, 2, 6) | Owner waived pressure testing (*"You don't need pressure testing for AI tools, okay"*, 2026-11-29); fresh 2-prompt trigger trials are lightweight and satisfy `descriptions-and-invocation.md:17` without stretching the waiver. |
| D4 | Keep all 8 skills free of product/repo nouns (`codex-router`, `AgentStudio`) | Required by `domain-skill-crafting/references/generalization.md` and `calls-and-placement.md`. |
| D5 | Build `index.html` using `design-page.md`'s self-contained fallback HTML while Track A is actively refactoring `presentation-html` and vendoring Demistify | Prevents coupling Track B's working design-set page to Track A's in-flight `presentation-html` changes while guaranteeing byte-for-byte Markdown parity and responsive phone-width reading. |

## Coordination

- **Base branch & commit at design time:** `main` at `1e62cbc3` (`Add Gemini Neon and Hydrogen to workflow-v2 model catalog (0.13.0) (#250)`).
- **Upstream dependency (Track A):** `feat/practices-decisions-slim-presentation-html` (`sunstack-dev 3.12.0`, `sunstack-workflow-v2 0.14.0`) touches `stop-treatments.md` (line 78), `role-lead/SKILL.md` (lines 8, 23, 41), manifests, `README.md`, and `docs/changelog/`.
- **Landing rule:** Wait for Track A PR 1 to merge to `main`, merge/rebase `origin/main` into `feat/post-mortem-practices-hardening`, apply Runs 1–8 cleanly on top, bump `sunstack-dev` to `3.13.0` and `sunstack-workflow-v2` to `0.15.0`, add dated changelog entry under `docs/changelog/2026-11-29-post-mortem-practices-hardening.md`, and open PR (do NOT merge).
- **Board thread:** `01a22742-0aac-7dd3-a49f-56da0db57e25` on board `01a2273e-edf0-7a30-8587-2b151c085262`.

## Review Record

- **Design review Round 1 (2026-11-29):** Independent Reviewers A (`12c9cb6d`) & B (`aa9ebbba`) returned `targeted-revision` (3 blockers: Run 2 read-only `rotate-session`, Run 2 Turn-1 map-point contradictions, Run 6 allow-list/main-path/completion deadlock; plus important findings on Run 1/2/6 triggers, Run 1/4/5/7/8 contracts & steering, Run 3 E09 & generic wording, verification matrix accuracy, security-gate labels, and trigger-trial scope).
- **Design review Round 2 (2026-11-29):** Independent Reviewers A (`12c9cb6d`) & B (`aa9ebbba`) verified all Round 1 findings F1–F10 closed across both families, exact HTML/Markdown parity confirmed (`4/4` exact match), verdict: **`great`**, implementation decision: **`accepted-to-implement`**.
- **Implementation & static/trigger proof (2026-11-29):** All 8 runs implemented on top of Track A PR #251 (`06fb8e88`, `sunstack-dev 3.13.0`, `sunstack-workflow-v2 0.15.0`). `sunstack lint` returned 0 errors, 0 warnings (8 pre-existing `uncertain` items on untouched lines; 0 on changed lines). `claude plugin validate .` exited 0 (`PyYAML` unavailable for Codex quick validator, noted honestly). Fresh-session 2-prompt trigger trials passed 6/6 (`fd1f07b9` Run 1, `bdc4039c` Run 2, `c00b3d5a` Run 6). Static public-safety and profanity/typo proxy checks passed 10/10. Behavioral pressure testing explicitly waived by owner.
- **Implementation review Round 1 & Round 2 (2026-11-29):** Independent Structure/Proof Reviewer (`a9a23a77`, 0 blockers; 1 nit + rebuild `index.html`) and separate **Claude Opus 5.5 high** Reviewer (`claude-local/e544740c`, Round 1: F1–F7 on parked-lane completion parity, Step 0 clean-close exemptions, user/term consistency, cleanup allow-list/Return, E01/quote fidelity, changelog validation claim, `Taught from` prune). All findings closed and re-linted (0 errors, 0 warnings, 0 uncertain on changed lines; `claude plugin validate .` exit 0). Claude Opus 5.5 high Round 2 returned **`PASS` / `great` / `PR-ready candidate`** (0 open findings).
- **Post-merge multi-harness alignment (2026-11-30):** Merged `origin/main` (`da92d955`, including PR #254 `skill-authoring 0.14.0`, PR #251 `sunstack-dev 3.12.0` / `v2 0.14.0`, and PR #255 `v2 0.15.0`), bumped `sunstack-workflow-v2` to `0.16.0` (keeping `sunstack-dev 3.13.0`), and converted all 19 bare same-plugin sibling calls across the 8 touched files to portable `../<skill>/SKILL.md` / `../../<skill>/SKILL.md` loads (plus content cue on `references/model-shapes.md`).
