# Specification

## Run 1: `agent-collaboration` (tool manual) must

- O1. Load when an agent is about to call the CLI or MCP for conversations, direct messages, boards, wakes, schedules, identity or admission, or holds a refused or uncertain result from one.
- O2. Tell an agent in an owner-opened chat that Central-backed calls and `conversation create` need the chat admitted once, that the owner runs the admission, and what the agent hands the owner.
- O3. Map each admission or address refusal the agent can see on `v0.1.181` (`sessionNotAdmitted`, `authenticationRequired`, `unknownSession`, `invalidAddress`, `centralUnavailable`, `noCentralLink`, `transportUnavailable`, a refused token file) to its meaning and its one next action.
- O4. Say that `transportUnavailable` from `message`, `wake` or `schedule` on `v0.1.181` covers every connect or client error, including a rejected caller, so the agent reads stderr and checks a local call before treating it as an outage, and never loops on it.
- O5. Give the direct-message address once: `{"machineId","sessionId"}` with Central's enrolled `machineId`, where to look it up, the same pair for `wake send --target`, and that `whoami`'s `machineId` is not it on `v0.1.181`, in one sentence that Track A can delete.
- O6. Say how to confirm delivery (`message status`) and how an interactive chat receives replies (`message inbox`, including `--link` for one message), since it gets no pushed turn.
- O7. Keep owner-side storage detail (credential database, token directory modes, token file naming) out of the agent path, except the path an agent must report when its token file is refused.

## Run 2: `practices-collaboration` (practice) must

- O8. Send a message to a separate session through Router's direct message, and leave its address, flags and refusals to `agent-collaboration`.
- O9. In waiting: tell an agent in an owner-opened chat that a reply arrives only in its inbox, so it reads `message inbox` before it stops and when it resumes, and says in its stop text that it did.
- O10. Carry the re-pinned `agent-collaboration` copy so the two skills agree at one upstream commit.

## Standards the skills state

- S1 (run 1). A refusal is read for its next action before any retry; an outage is assumed only when the refusal says the link is down.
- S2 (run 1). An agent never admits its own chat, invents a session id, or switches identity or transport to get past a refusal.
- S3 (run 1). A direct message or wake target is the recipient's Central enrolled `machineId` with its `sessionId`.
- S4 (run 2). A practice says when, whom and why; the tool manual owns every address, flag and error code.
- S5 (run 2). An agent that receives no pushed turn checks its inbox at its turn boundaries rather than waiting for one.

## Rules, with two transfer cases each

| Rule | Case one: should hold elsewhere | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S1 | A GitHub CLI call returns `HTTP 401: Bad credentials`: the rule says read it, report the credential gap, don't retry. Holds. | An agent wraps the call in `until …; do sleep 5; done`. The rule names no loop, and still rejects it: a retry came before reading the refusal. Holds. | passes |
| S2 | A cloud CLI says the profile is not logged in: the agent reports the login command instead of running a login with someone else's profile. Holds. | An agent exports another live session's id into `SWITCHBOARD_SESSION_ID` to borrow its admission. Never named; rejected as switching identity. Holds. | passes |
| S3 | This is the product's own addressing fact, in the product's own repository (`calls-and-placement.md`, "A product's own workflow": a skill in its product's repository is outside that standard). Not a cross-repository rule. | — | adopted scope: the tool manual for `agent-collaboration`, in its own repository |
| S4 | A Linear-tracking practice says when to open a ticket and leaves `linear issue create` flags to its CLI manual. Holds. | A wrap-up practice pastes a `gh pr checks` flag table. Never named; rejected as the practice owning a flag. Holds. | passes |
| S5 | An agent whose only channel is a polled mailbox reads it before stopping. Holds. | An agent ends its turn with "I'll wait for their reply" and no inbox read and no wake. Never named; rejected as waiting for a push it never gets. Holds. | passes |
