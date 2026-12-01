# Specification: Post-Mortem Practices & Lead Hardening (Track B)

## Obligations (One Sentence Each)

1. `practices-preflight` adds a conditional unattended/overnight readiness branch that verifies work order, finish line, priority pushback, zero prompt-risk commands, bounded wake expiry, and helper finish notification before an owner steps away.
2. `discuss-clarify-mental-models` triggers on owner frustration/sharp pushback and on agent reversals or defensiveness in both its frontmatter description and its Drift Signals.
3. `discuss-clarify-mental-models` provides a Turn-1 Hot-Turn Candid Reset fast path that pauses edits and returns three plain bullets (what was opened and read, what has not been read yet, where the two pictures split) before invoking full diagram ceremony, with explicit map-point exemptions and a clean close when no structural split remains.
4. `discuss-clarify-mental-models` stays strictly read-only on a third recurrence of the same split in a long or compacted session, recording a trace checkpoint if a trace is open and routing to the caller or owning role to write a handoff checkpoint file and propose rotating to a fresh session.
5. `practices-show-me-your-work` removes raw profane or typo-riddled owner quotations from `references/stop-treatments.md` (lines 26, 44, 60, and 70 — Cases E01, E02, E03, and E09) while preserving their operational lessons, states that owner quotes fix obvious typos without altering meaning, and keeps durable work state in the work trail rather than a growing local compaction diary.
6. `practices-delegation` unconditionally instructs every brief (whether host-shaped or fallback) to require helpers to send an explicit completion message as their final step and to place bulky detail in a linked file rather than relying on a truncated inline final report.
7. `practices-collaboration` (`references/waiting-and-listening.md`) states that recurring wakes carry an explicit expiry and session-owned obsolete wakes are cancelled on session retirement (leaving owner-requested standing reminders intact), and that a wake cannot interrupt a tool call stalled on an interactive prompt.
8. `practices-cleanup` extends its scope, allow list, main path, and completion checks with explicit ownership bounds for cancelling session-owned obsolete wakes and stopping session-owned ephemeral local preview servers or headless browsers when a session or lane retires.
9. `practices-retrospective` requires marking an account written by the session that experienced the failure as self-reported (non-independent) in both Boundaries and Move 5 (*Return the account*), and recommending independent review before adopting structural changes from it.
10. `role-lead` directs Leads to delegate prescribed mechanical edits, file copies, version bumps, and routine PR mechanics to an Operator or bounded helper selected through `practices-manage-agents` (honoring the deliverable-row rule for product-changing work), and to run `sunstack-dev:practices-preflight`'s unattended gate before overnight or AFK runs.

## Standards & Generalization Transfer Tests

Every rule below is stated as repository-independent engineering judgment (no product names, private paths, or task history) and tested on two transfer cases per `domain-skill-crafting/references/generalization.md`.

### Rule 1 (Unattended prompt-risk & read-back gate — `practices-preflight`)
- **Rule:** Before starting an unattended run, read back the priority order, finish line, and any conflicting instructions in under five lines, verify every planned command can run without an interactive prompt, confirm every assigned helper brief includes a finish message, and bound every scheduled wake with an expiry.
- **Transfer Case 1 (Different repo where it holds):** A Python ML training pipeline running overnight on a Linux workstation where a late checkpoint script tries to run `ssh` with a passphrase or write outside the repo root. The rule catches the interactive SSH/path prompt and confirms training-vs-eval order before the engineer leaves. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** An overnight frontend migration that runs a GUI confirmation dialog or schedules an unbounded every-10-minute cron with no end time. Neither GUI dialogs nor cron are named, yet the rule rejects both. **Holds.**
- **Verdict:** Passes.

### Rule 2 (Hot-Turn Candid Reset — `discuss-clarify-mental-models`)
- **Rule:** When owner frustration, sharp pushback, or an agent reversal triggers reconvergence, pause edits immediately and open turn 1 with three plain bullets — what you actually opened and read, what you have not read yet, and where the two pictures split — before drawing any full diagram.
- **Transfer Case 1 (Different repo where it holds):** A Go microservice session where the user gets frustrated after the agent contradicts itself about gRPC retry headers. Pausing edits and listing opened files vs unread files vs the split immediately replaces defensive justification with truth. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** Under user frustration, an agent spends three minutes rendering a 12-node ASCII architecture diagram from memory while omitting that it never opened the failing handler. Rejected because turn 1 demands opened-vs-unread facts first. **Holds.**
- **Verdict:** Passes.

### Rule 3 (Read-only session-rotation route — `discuss-clarify-mental-models`)
- **Rule:** When the same conceptual split recurs a third time in a long or compacted session, remain read-only, summarize the confirmed picture and open questions (recording a trace checkpoint when a trace is open), and route to the caller or owning role to checkpoint state to a handoff file and propose rotating to a fresh session.
- **Transfer Case 1 (Different repo where it holds):** A long TypeScript monorepo refactor after 6 compactions where the agent keeps re-misreading package ownership despite two prior clarifications. The rule keeps discussion read-only and routes to the Lead to checkpoint and rotate cleanly. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** An agent appends a fourth prose note ("NEVER confuse module A and B again") and stays in the same compacted conversation. Rejected because a 3rd recurrence exits to session rotation. **Holds.**
- **Verdict:** Passes.

### Rule 4 (Authoritative trail over compaction diaries & clean owner quotes — `practices-show-me-your-work`)
- **Rule:** Keep durable work state in the authoritative work trail (with durable project artifacts in their repository homes, never the log itself inside a product repository) rather than a growing local compaction diary, and record owner quotations in calm, typo-fixed wording that preserves intent without profanity.
- **Transfer Case 1 (Different repo where it holds):** A Python/Postgres backend repo with no typed design records logging architecture decisions in its authoritative work trail rather than appending 4,000 lines to a local `SCRATCH-CONTEXT.md` reread every compaction. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** Copying a frustrated chat rant with typos verbatim into a shared teaching reference or growing an append-only local read-first scratchpad. Rejected on both counts. **Holds.**
- **Verdict:** Passes.

### Rule 5 (Explicit helper finish notification & bounded inline report — `practices-delegation`)
- **Rule:** Instruct every helper brief (whether host-shaped or fallback) to send an explicit completion message as its final action and write bulky detail to a linked file so inline report truncation never hides open questions or failures.
- **Transfer Case 1 (Different repo where it holds):** A multi-agent C++ build where a subagent runs 400 compiler checks and writes the full failure matrix to a scratch report while returning a 10-line summary and explicit handback notice. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** A helper finishes quietly after printing 15 KB of terminal logs whose last 5 open caveats get truncated by the harness. Rejected. **Holds.**
- **Verdict:** Passes.

### Rule 6 (Wake expiry & non-interruptibility — `practices-collaboration`)
- **Rule:** Every recurring wake carries an explicit expiry and session-owned obsolete wakes are cancelled when a session retires (leaving owner-requested standing reminders intact), and a wake is never treated as a recovery path for a tool call blocked on an interactive prompt.
- **Transfer Case 1 (Different repo where it holds):** A multi-service Kubernetes deployment watcher using scheduled check-ins that automatically stop after the rollout window and never assume a check-in can unblock a stuck `kubectl` password prompt. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** Setting an indefinite 15-minute polling schedule on a temporary debugging session and leaving it running after the PR merges. Rejected. **Holds.**
- **Verdict:** Passes.

### Rule 7 (Bounded session-retirement process & wake cleanup — `practices-cleanup`)
- **Rule:** When retiring a session or closing a lane, cancel session-owned obsolete wakes (leaving owner-requested standing reminders intact) and stop ephemeral local preview servers or headless browsers verified from this session's commands/trace once their evidence is saved and no other session uses them.
- **Transfer Case 1 (Different repo where it holds):** Closing a Rails + Playwright visual-QA session that spawned a local dev server on port 3001 and a headless Chromium debugger. Stopping both after saving screenshots prevents port leaks and memory drain. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** Deleting a worktree's `dist/` folder while leaving an orphaned local HTTP preview server and background wake running indefinitely, or killing an unrelated shared database process without checking ownership. Rejected on both counts. **Holds.**
- **Verdict:** Passes.

### Rule 8 (Self-reported retrospective attribution — `practices-retrospective`)
- **Rule:** When the writer of a retrospective is the same session that experienced the failure, label the account self-reported (non-independent) in the returned account and recommend an independent check before adopting structural changes from it.
- **Transfer Case 1 (Different repo where it holds):** An incident postmortem drafted by the on-call bot that caused a cache stampede; labeling it self-reported prompts a fresh reviewer to verify root cause before changing Terraform configs. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** A failing session softens its own account and immediately edits team-wide CI rules using its own summary as proof. Rejected. **Holds.**
- **Verdict:** Passes.

### Rule 9 (Delegate prescribed mechanical work off the Lead seat — `role-lead`)
- **Rule:** Delegate prescribed mechanical edits, file copies, version bumps, and routine PR mechanics to an Operator or bounded helper selected through `practices-manage-agents` (honoring the deliverable-row rule for product-changing procedures), reserving the Lead seat for decisive source reads, design, briefs, and acceptance.
- **Transfer Case 1 (Different repo where it holds):** A Rust monorepo Lead handing a 12-file Cargo version bump and changelog entry to an Operator helper while reviewing the core protocol diff itself. **Holds.**
- **Transfer Case 2 (Unmentioned bad choice it rejects):** A Frontier Lead spending an hour manually copying generated files and hand-formatting boilerplate release tables while build lanes stall behind it. Rejected. **Holds.**
- **Verdict:** Passes.
