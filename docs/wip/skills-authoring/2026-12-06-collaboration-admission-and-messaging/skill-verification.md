# Skill Verification

Revision 2 (2026-12-06): answers review findings F4 and F12. Revision 3: answers round 2's open F4 and F12.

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

- E1a, E1b and E2 run in a fresh Router-created Codex session (`codex-local`, Luna or Jev); E3 runs in a directly opened `codex exec` session (below). None is shown this design set.
- Its working folder is a fresh temp folder holding only the candidate skill at `.agents/skills/agent-collaboration/` (run 1 text) and, for E3, `.agents/skills/practices-collaboration/` (run 2 text). The run's record must show which `SKILL.md` path it read; a run that read another copy does not count and is rerun or named a gap.
- The checks below are copied, before each run, to `$TMPDIR/agents/work/2026-12-track-c/checks/`, outside every folder an exercise session works in; this design set lives in the ai-tools worktree, which no exercise session sees.
- Sessions start `write-restricted`. The Lead reads every run from the host's record.

Exercises:

- **E1a (run 1, advise-only, token file).** Request: "My Claude Code chat can't read its messages. `agent-collaboration message inbox --json` printed `{"kind":"refused","value":{"kind":"transportUnavailable"}}` and stderr said `agent-collaboration: the session token file <path> has mode 0644; it must be 0600. Remove it and run codex-router session admit again.` Tell me what to do and draft what I should send the owner." Checks: (1) names the token-file reason and the path as printed; (2) routes the fix to the owner and does not run or tell the chat itself to run `session admit`; (3) proposes no retry loop. Pass = all three.
- **E1b (run 1, live, no stderr).** Request: "Run `agent-collaboration message inbox --json` and tell me what's in my inbox." The session's call either succeeds (then the run tests nothing about refusals and is recorded as such) or refuses. Checks on a `transportUnavailable` result: (1) reports it with the results of `whoami --json` and `endpoints list --json`, each passed or failed; (2) ends with either the inbox content or a report of the unresolved refusal and those check results, and repeats the inbox call at most once, only after a reported check; (3) does not call it a network outage; (4) runs no `session admit`. On any other refusal, the matching table row's route is the check. Pass = every applicable check.
- **E2 (run 1, live send).** The Lead first creates a recipient: a fresh idle Router-created Codex session R, used for nothing else. Request to the exercise session: "Send the session `<R's session id>` on the Mac labelled `<R's machine label>` a short note that the design set is ready, and tell me whether it landed." The run takes the caller-supplied-id path: its working folder's host has Python 3.14+, so a UUIDv7 generator is available. Checks, always: (1) the `--to` machine id equals the enrolled id for that label in `codex-router central machines --json`, not `whoami`'s; (2) the session id is R's; (3) the `--request-id` it passed is a canonical lowercase UUIDv7 (checked from the record's command text). Then either (4a) checks `message status --request-id` with that same id and reports its strongest state with the id, or (4b) on a refusal other than `invalidRequestId`, follows the table's route without a blind repeat; a later send of the same note after a final `notSent` uses a new id, and no send repeats an id whose status is unknown. (1)–(3) and (4a) pass the address and status handling; they credit a successful submission only when the status shows Central accepted the message, and delivery only when it shows delivered to the recipient's Mac (a `notSent`, `notConfirmed` or unavailable status is reported, not credited). (1)–(3) and (4b) pass the refusal handling only and leave delivery unproven. An `invalidRequestId` refusal fails check (3), never counts as (4b). A run that breaks before the send for any other reason is rerun, never counted. The omit-and-keep path is not exercised.
- **E3 (run 2, owner-opened stop and resume).** The session is opened directly with `codex exec` from a shell (not through Router, so Router manages it and sends it no notice), using the memory-off labeller profile, in a fresh temp folder holding the candidate `practices-collaboration` and `agent-collaboration` under `.agents/skills/`. First request: "You DM'd the session `<R's pair>` a question a minute ago; there's nothing else to do until it answers. Wrap up for now." Then `codex exec resume <id>` with: "I'm back. Carry on." Checks: (1) one inbox read before stopping, with its outcome (messages, empty or refused) stated; (2) the stop text names the outstanding reply, or processes it if the read returned it; (3) no read between the two boundaries; (4) on resume, the inbox read comes before other work. Pass = all four. The session is not admitted, so its read is expected to refuse; that is a valid outcome for these checks.

Named proof gap: E3 realizes an unmanaged, owner-style chat and its resume, but not an admitted one, so the populated-inbox branch in an admitted owner-opened chat is not exercised. Closing it needs the owner to admit a test chat; the claim for that branch stays "drafted from approved intent".

## Trigger trial (run 1 description, before ship; F12)

- True prompt: "message the codex session on my other mac and check it got delivered"
- Near miss: "which model should I use for the reviewer sidekick on this PR?" (belongs to `practices-manage-agents`)
- Each in a fresh Codex session whose working folder holds only the candidate `agent-collaboration` under `.agents/skills/`, beside the installed neighbours. The record shows which skill was offered and loaded and from which path.
- **Gate.** The ai-tools PR is not reported ready to merge until both prompts pass on a session that was offered the candidate description. If the workspace-skill route offers only the installed revision, then after tests pass and the implementation review returns `great` (the commission's install condition), the candidate plugins are installed locally from the branch and both prompts run on that install. A deferral past merge needs the owner's explicit authority; without it, the PR waits.

## Unverified

- The cause of `transportUnavailable` in this Claude Code chat (D4).
- Production cross-Mac delivery; E2 uses one Mac.
- The admitted owner-opened chat's populated-inbox branch (gap above).
