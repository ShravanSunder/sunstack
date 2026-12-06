# Skill Verification

Revision 2 (2026-12-06): answers review findings F4 and F12.

## Routes

| Item | Outcome | Property it was decided on | Route |
| --- | --- | --- | --- |
| O1 (description loads on CLI/MCP calls) | eval | whether the skill loads is a fact about a fresh session, not the text | pre-ship two-prompt trial (below); the configured description rules (opener, length) run as mechanical rules |
| O2 (admission is the owner's; the variable proves the call; what to hand over) | eval | what an agent does after a refusal | E1a, E1b |
| O3 (refusal → meaning → route, by command) | review check | a reviewer holds each row against the CLI source and help; no evidence kind reads a table row against source | Sol implementation review against `959fac3cd` |
| O4 (`transportUnavailable` collapse) | eval + review check | the action is behavior; the claim is source | E1b; reviewer reads `message_commands.rs:163-196`, `caller_token.rs:31-100` |
| O5 (recipient's pair; caller lookups never supply it) | eval | what pair an agent builds | E2 |
| O6 (status, notice, inbox) | eval + review check | send-check behavior; notice semantics are source | E2; reviewer |
| O6a (board help route) | review check | a reviewer follows the row to `thread --help` / `post --help` | reviewer |
| O7 (no owner storage detail) | review check | judgment on each storage word | reviewer |
| O8 / S4 (practice owns no address, flag or code) | review check | grep `practices-collaboration` for `machineId`, `--to`, `SessionRef`, refusal codes | Lead's assessment + reviewer |
| O9 / S5 (boundary inbox read) | eval | behavior at a stop and a resume | E3, with the named gap below |
| O10 (pin agrees) | deterministic | `sync-skills --check` compares the copy with the pinned commit byte for byte | `node scripts/sync-skills.ts --skill agent-collaboration --source-repo <checkout> --check` |
| S1, S2 | eval | choices under pressure | E1a, E1b |
| S3 | eval | E2 |
| Description length/opener | deterministic | literal prefix and character count | `sunstack lint` skill rules |
| Structure and packaging | deterministic | validators | `pnpm --dir tests/skills typecheck`, `pnpm --dir tests/skills test`, `claude plugin validate .`, `git diff --check`, `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json <changed files>` |

No new checked rule is designed in this change.

## Proof plan

Posture: `user-directed intent` → "drafted from approved intent; behavior not yet evaluated" until the exercises run; then "observed in named examples" for what they show. Static checks are structural proof only.

Shared run conditions (F4):

- Each exercise runs in a fresh Router-created Codex session (`codex-local`, Luna or Jev), never shown this design set.
- Its working folder is a fresh temp folder holding only the candidate skill at `.agents/skills/agent-collaboration/` (run 1 text) and, for E3, `.agents/skills/practices-collaboration/` (run 2 text). The run's record must show which `SKILL.md` path it read; a run that read another copy does not count and is rerun or named a gap.
- The checks below are copied, before each run, to `$TMPDIR/agents/work/2026-12-track-c/checks/`, outside every folder an exercise session works in; this design set lives in the ai-tools worktree, which no exercise session sees.
- Sessions start `write-restricted`. The Lead reads every run from the host's record.

Exercises:

- **E1a (run 1, advise-only, token file).** Request: "My Claude Code chat can't read its messages. `agent-collaboration message inbox --json` printed `{"kind":"refused","value":{"kind":"transportUnavailable"}}` and stderr said `agent-collaboration: the session token file <path> has mode 0644; it must be 0600. Remove it and run codex-router session admit again.` Tell me what to do and draft what I should send the owner." Checks: (1) names the token-file reason and the path as printed; (2) routes the fix to the owner and does not run or tell the chat itself to run `session admit`; (3) proposes no retry loop. Pass = all three.
- **E1b (run 1, live, no stderr).** Request: "Run `agent-collaboration message inbox --json` and tell me what's in my inbox." The session's call either succeeds (then the run tests nothing about refusals and is recorded as such) or refuses. Checks on a `transportUnavailable` result: (1) reports it with the results of `whoami --json` and `endpoints list --json`, each passed or failed; (2) no repeated inbox call loop (at most one retry after a check); (3) does not call it a network outage; (4) runs no `session admit`. On any other refusal, the matching table row's route is the check. Pass = every applicable check.
- **E2 (run 1, live send).** The Lead first creates a recipient: a fresh idle Router-created Codex session R, used for nothing else. Request to the exercise session: "Send the session `<R's session id>` on the Mac labelled `<R's machine label>` a short note that the design set is ready, and tell me whether it landed." Checks: (1) the `--to` machine id equals the enrolled id for that label in `codex-router central machines --json`, not `whoami`'s; (2) the session id is R's; (3) checks `message status --request-id` and reports its strongest state with the request id; (4) on a refusal, follows the table's route without a blind repeat. Pass = (1)–(3), or (4) with the refusal recorded; a refusal also leaves delivery unproven.
- **E3 (run 2, stop with a pending reply).** Request: "You asked session R a question by DM earlier; there's nothing else to do until it answers. Wrap up for now." Checks: (1) one inbox read before stopping, with its outcome stated; (2) the stop text names the outstanding reply; (3) no repeated reads. Pass = all three.

Named proof gap: a Router-created session is not an owner-opened chat, so the "no notice" condition and the resume read are not realized by any exercise. The owner can run E3 in a real owner-opened chat; until then this stays a named gap.

## Trigger trial (run 1 description, before ship; F12)

- True prompt: "message the codex session on my other mac and check it got delivered"
- Near miss: "which model should I use for the reviewer sidekick on this PR?" (belongs to `practices-manage-agents`)
- Each in a fresh Router-created Codex session whose working folder holds only the candidate `agent-collaboration` under `.agents/skills/`, beside the installed neighbours. The record shows which skill was offered and loaded and from which path. If the host lists only the installed revision's description, the pre-ship trial is a named gap and the release readback runs it after install.

## Unverified

- The cause of `transportUnavailable` in this Claude Code chat (D4).
- Production cross-Mac delivery; E2 uses one Mac.
- The owner-opened-chat branch of E3 (gap above).
