# Requirements

## The change

The workflow skills say how we work. The collaboration tool's own manual says how the tool works and what it allows today. Each new job gets a new Lead, and the Initiative Lead starts it.

- **Class:** `behavior-changing`. It changes who starts a Lead and how long a Lead is used, moves tool knowledge out of three main paths, removes one skill from a plugin, and changes every call to it.
- **Operation:** `update` of five skills, one run each, and the removal of one copied skill.
- **Owners of the behavior:** `practices-manage-agents` for who starts whom and how long a Lead lives; the Router's `agent-collaboration` for everything about the tool.
- **Reusable behavior:** these skills help a Lead set up and look after other sessions in our way of working, and read from the tool what the tool can do.

## The need, in the owner's words

Typing fixed.

- 30 December 2026: "Do not use Lead worker pools. Only domain Leads for UI and TUI, growth or CI for now."
- 1 January 2027: "The skills have a DAG. We cannot have collaboration details in the workflows unless it follows the DAG. I'm pretty sure it does not, and it's supposed to be generic. I don't understand why any concept of a delegate is in the skill. Why is the Neon Lead being blocked by bad instructions?"
- 1 January 2027: "Why is this overfitted stuff in the skills?"
- 1 January 2027: "A Lead is not a pool. They should have separate Lead spin-up for separate jobs. Only the domain Leads are supposed to be reused."

**Success:** an Initiative Lead that gets a new job starts a new Lead itself. When it needs to know what the tool can do, it asks the tool. A release of the tool makes no sentence in our skills wrong.

**Who reaches it:** an Initiative Lead or Lead starting, watching or retiring a session; any agent that sends a message or writes to a board.

**Basis:** `observed failure`, reported by the commissioner, and reproduced with the old text after the change was written (see `skill-verification.md`): on 1 January an Initiative Lead quoted these skills, told the owner it could not start a Lead, and went on giving new jobs to old Leads.

## Evidence

| Signal | Source |
| --- | --- |
| Pull request #282 (`0bcd2f43`, 22 December 2026) brought the tool's session kinds, approval commands, recovery steps and limits into three skills | its diff |
| A count of the tool's own terms in the workflow skills: 11 before #282, 72 after it, 1 after this change | a search with one fixed list at each of the three states, given under the table. The list leaves out `endpointId` and `sessionId`, which stand there as our own labels for a record |
| Two of the limits it copied no longer hold: a helper can start helpers of its own, and a session can start an independent session | the Router's source: `MAX_DELEGATE_DEPTH = 2`, and `conversation create --session-kind` |
| Since 27 December 2026 the Router installs its manual at each start, in the usual home folder of each supported client it finds (Claude Code, Codex, Antigravity, Cursor), unless that is switched off | `agent-collaboration skill status`, and the Router's commit `81fb3d3b1` |
| Our copy of the manual was from 21 December 2026 and still taught the old limits | its pin in `plugin-sources.json`, compared with the Router's text |
| `skill-system.md` already gives "exact calls, identities, receipts and errors" to the tool manuals | the layer table |

The counted terms: error and field names (`routerQueued`, `sessionNotAdmitted`, `unknownSession`, `creatorNotAllowed`, `personRequired`, `operationId`, `operationConflict`, `AnswerLost`, `SessionRef`, "Central pair", `whoami`, `next: null`), any `--…-id` option, the four endpoint names, `approval list|read|decide|pass-on`, `request status`, `work-trail show|add|propose`, any `agent-collaboration …` or `codex-router …` command, "delegate" or "ordinary" followed by a session word, "owner-opened", and `agent-router`.

## Non-goals

- The redesign of `role-initiative-lead`, and any change to `role-verifier`.
- The model table and the rules around it.
- The tool commands that other `sunstack-dev` practices still carry. They are listed for a later change.
- A lint rule for the tool's terms.
