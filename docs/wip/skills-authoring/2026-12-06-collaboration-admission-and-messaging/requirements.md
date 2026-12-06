# Requirements

## The change

- **Class:** behavior-changing, for both runs. Run 1 changes `agent-collaboration`'s description (trigger), `SKILL.md` main path (the admission, refusal and direct-message guidance) and nothing else. Run 2 changes `practices-collaboration`'s `SKILL.md` main path (the "Message or post" section) and its `references/waiting-and-listening.md` (depth), and re-pins the vendored `agent-collaboration` copy in ai-tools.
- **Kind:** `update` of two existing skills; one run per skill.
- **Reusable behavior (run 1):** This skill helps agents reliably call the agent-collaboration CLI when a call needs a Central address or an admitted caller, and read a refusal as the next action it names, not as a guess.
- **Reusable behavior (run 2):** This skill helps agents reliably decide when to message another session and how to wait for its answer, leaving every call's mechanics to the tool manual.

## The need, and success in the owner's words

The Initiative Lead's commission (2026-12-06, owner mandate 08:21 EST) asks for "a proper skill authoring pass" on the two skills an emergency hotfix patched inline that morning, auditing three gaps:

1. Interactive chat admission: `codex-router session admit`, `sessionNotAdmitted` / `unknownSession` handling, `0600` token files, `SWITCHBOARD_SESSION_ID` vs harness variables.
2. Fleet DM addressing: `message send --to '{"machineId":"...","sessionId":"..."}'`, enrolled `machineId` vs local `serviceId`, why interactive chats do not auto-wake and must check `message inbox`.
3. "Clean separation between tool manual (`agent-collaboration`) and workflow practice (`practices-collaboration`) — eliminate bloat, duplication, or prose drift introduced by the emergency patch."

Plus: "keep the skill accurate for `v0.1.181` today and clean to update once Track A merges" (Track A fixes `whoami` to report the enrolled `machineId`).

Success, observable:

- An agent in an owner-opened chat that gets `sessionNotAdmitted`, `unknownSession` or `transportUnavailable` stops retrying and reports the exact refusal, its session id and the ready-to-run admit command or the stderr reason, from the manual alone.
- An agent sending a DM builds `--to` from Central's enrolled `machineId` (never `whoami`'s on `v0.1.181`), checks `message status`, and, in an interactive chat, reads `message inbox` instead of waiting for a push.
- `practices-collaboration` says when to message and how to wait, and carries no address format, flag or error code that the manual owns.
- The Track A follow-up is a one-sentence deletion in the manual.

## Who reaches the skills

- `agent-collaboration`: model-invocable; an agent unprompted when it is about to call the CLI or MCP, and `practices-collaboration`, `practices-delegation` and `practices-manage-agents` by name at their call sites.
- `practices-collaboration`: model-invocable; an agent at the start of a qualifying task, and when it coordinates with another session. The global instructions require it at task start.

## Evidence

| Date | Source | Signal |
| --- | --- | --- |
| 2026-12-06 | `agent-collaboration/agent-collaboration#527`, `ShravanSunder/sunstack#264` (ai-tools `1e654e2a`) | The emergency patch added four long bullets (`agent-collaboration/SKILL.md:24-28`) and rewrote `practices-collaboration/SKILL.md:40` without `skill-authoring`. |
| 2026-12-06 | ai-tools `docs/changelog/2026-12-05-sync-agent-collaboration-v01181.md` | The patch's stated failures: `message send` with a `SessionRef` returned `invalidAddress`; an interactive chat got `sessionNotAdmitted`. |
| 2026-12-06 10:10 EST | This session, `agent-collaboration whoami --json` vs `codex-router central machines --json` | `whoami.machineId` = `01a22cdd-5037…` (the local service id); Central's enrolled id for the same Mac = `01a22cde-9655…`. |
| 2026-12-06 10:12 EST | This session, `agent-collaboration message inbox --json` and `message send … --json` | Both returned `{"kind":"refused","value":{"kind":"transportUnavailable"}}` (exit 3) while `whoami` and `endpoints list` succeeded. No admission code was shown. |
| 2026-12-06 | Source at `959fac3cd`: `crates/agent-collaboration/src/message_commands.rs:170-185`, `caller_token.rs:93-100`, `wake_commands.rs:42-55` | `message`, `wake` and `schedule` map every connect or client error to `transportUnavailable`; a refused token file prints its reason to stderr first. Typed Host refusals (`sessionNotAdmitted`) arrive as `Refused` results, not this code. |
| 2026-12-06 | `agent-collaboration --help`, `message inbox --help`, `wake send --help` (CLI `0.1.181`) | No `show`, `message reply` or `message history`; `message inbox --link` reads one message; `wake send --target` takes the same `PAIR_JSON` as `message send --to`. |
| 2026-12-06 | `plugin-sources.json` | The ai-tools `agent-collaboration` copy is vendored from `agent-collaboration/agent-collaboration@2d6b420e`, `agent-skills/agent-collaboration`; an in-place edit fails `sync-skills --check`. |

## Authoring basis

`user-directed intent`: the commission names the gaps and the separation goal. The signals above are observed, but no failure was reproduced as RED against a fresh agent, so no causal-fix claim is made. The `transportUnavailable` signal is recorded as observed in one session; its cause in this chat is not diagnosed (out of scope: no Rust, no Host changes).

## Non-goals

- No change to codex-router or agent-collaboration Rust, CLI output, Central, or the Track A `whoami` fix.
- No re-teaching of boards, seats or work trails. Observed drift there (seats vs Central `thread join --role participant|observer` and role grants; `practices-show-me-your-work`'s `work-trail` flags vs `v0.1.181` help) is logged as a follow-up, not fixed here.
- No restoration of the board reference (`references/message-board.md`) that older upstream lines carried.
- No plugin install or cache refresh before tests and the Sol `skill-review` are clean.
