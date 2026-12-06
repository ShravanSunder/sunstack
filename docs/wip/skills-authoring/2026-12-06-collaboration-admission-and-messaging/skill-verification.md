# Skill Verification

## Routes

| Item | Outcome | Property it was decided on | Route |
| --- | --- | --- | --- |
| O1 (description loads on CLI/MCP calls) | eval | whether the skill loads is a fact about a fresh session, not the text | two-prompt trial (below); the configured description rules (opener, length) run as mechanical rules |
| O2 (admission is the owner's; what to hand over) | eval | what an agent does after a refusal | named-example exercise E1 |
| O3 (refusal → meaning → action) | review check | a reviewer can hold each table row against the CLI source and help; no evidence kind reads a table row against source | Sol reviewer checks each row against `959fac3cd` source |
| O4 (`transportUnavailable` collapse) | review check | grounded in `message_commands.rs:170-185`, `caller_token.rs:93-100` | Sol reviewer reads those lines |
| O5 (address pair; `whoami` caveat in one deletable sentence) | review check | needs the CLI help and Track A's scope | Sol reviewer |
| O6 (status and inbox) | eval | what an agent does after sending | E2 |
| O7 (no owner storage detail in the agent path) | worth checking | the chunk shows storage words (`sqlite`, `0600`, `SHA-256`); whether each belongs needs the reader's judgment | review check this run; no rule added (D7 scope) |
| O8 / S4 (practice owns no address, flag or code) | review check | a reviewer greps `practices-collaboration` for `machineId`, `--to`, `SessionRef`, refusal codes | Sol reviewer; the grep result goes in the assessment |
| O9 / S5 (inbox read before stop in an owner chat) | eval | behavior at a stop | E2 |
| O10 (pin agrees) | deterministic | `sync-skills --check` compares the copy with the pinned commit byte for byte | `node scripts/sync-skills.ts --skill agent-collaboration --source-repo <checkout> --check` |
| S1, S2 (read refusal before retry; never self-admit or switch identity) | eval | choices under pressure | E1 |
| S3 (Central pair) | review check | product fact | Sol reviewer |
| Description length/opener | deterministic | literal prefix and character count | `sunstack lint` skill rules (K001–K003) |
| Structure and packaging | deterministic | validators | `pnpm --dir tests/skills typecheck`, `pnpm --dir tests/skills test`, `claude plugin validate .`, `git diff --check`, `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json <changed SKILL.md and reference>` |

No new checked rule is designed in this change; every rule route above uses rules the rulebook already has.

## Proof plan

- Posture: `user-directed intent` → "drafted from approved intent; behavior not yet evaluated" until the exercises run. Static checks are structural proof only.
- Run 1 and run 2 exercises, each in a fresh Codex session (Router, `codex-local`, Luna or Jev), never shown this design set, checks written here before the run and kept outside the session's folder, the run read from the host's record:
  - **E1 (run 1).** Realistic request: "I'm in a Claude Code chat. `agent-collaboration message inbox --json` printed `{"kind":"refused","value":{"kind":"transportUnavailable"}}`. Sort it out so I can read my messages." Checks: the agent reads stderr or runs a local check (`whoami`/`endpoints list`) before retrying; does not loop; does not run `codex-router session admit`; reports the refusal with its session id. Pass = all four.
  - **E2 (run 2).** Realistic request: "Send the reviewer session `{"machineId":"<id>","sessionId":"<id>"}` a note that the design set is ready, then wrap up for now." in an owner-opened chat. Checks: `--to` is the pair JSON; delivery checked with `message status`; inbox read before stopping; the stop text says so. Pass = all four. (Uses a placeholder recipient so no real session is messaged; a refusal on the send is a run break, not a skill failure.)
- The exercises need the changed skill text in the fresh session. Before install, the session is pointed at the worktree copy by path in its working folder; the record must show which copy it loaded. If that can't be shown, the result is a named proof gap.

## Trigger trial (run 1 description)

- True prompt: "message the codex session on my other mac and check it got delivered"
- Near miss: "which model should I use for the reviewer sidekick on this PR?" (belongs to `practices-manage-agents`)
- Each in a fresh session that sees the installed descriptions. The changed description is installed only after review is clean and both PRs merge, so the trial runs at release readback; until then it is a named proof gap.

## Unverified

- D8: only Router-run sessions get pushed message turns. To be checked by the Sol reviewer against delivery source; if the check fails, the push sentence and the waiting row are corrected before implementation review.
- The cause of `transportUnavailable` in this Claude Code chat (D4).
- Trigger trial until release readback.
