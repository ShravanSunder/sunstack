# Specification

## Run 1: `agent-collaboration` (tool manual) must

- O1. Load when an agent is about to call the CLI or MCP for conversations, session inspection or observation, direct messages, boards, wakes, schedules, identity or admission, or holds a refused or uncertain result from one.
- O2. Tell an agent in an owner-opened chat that Central-backed calls and `conversation create` need the chat admitted once, that the owner runs the admission, that each call proves the chat from the session variable in the calling shell (never from `--from`), how `conversation create` finds the creator's endpoint and how to build `--from` when no harness variable names it, and what the agent hands the owner.
- O3. Map each refusal the agent can see on `v0.1.181`, qualified by command where the meaning differs (`sessionNotAdmitted`, `authenticationRequired` on create, an HTTP `401`, a token-file refusal, `unknownSession` for the caller vs an unknown recipient, `invalidAddress` vs a wake's `invalidArguments`, `centralUnavailable`, `noCentralLink`, `transportUnavailable`), to its meaning and the route it names.
- O4. Say that `transportUnavailable` from `message`, `wake` or `schedule` on `v0.1.181` covers every connect, client or runtime error, a rejected caller included, so the agent reports the stderr reason or the outcome of its local checks, never loops, gives each message a fresh canonical lowercase UUIDv7 `--request-id` (or keeps the id the result returns), checks a send's status by that id instead of repeating it, sends again only as a new message with a new id after a final `notSent`, and reports a send whose response was lost without an id as unresolved.
- O5. Give the direct-message address once: the recipient's own `{"machineId","sessionId"}`, where each id comes from, that the inbox's `target` and `whoami` describe the caller and never a recipient, and that `whoami`'s `machineId` on `v0.1.181` is the local service id, in one clause Track A can delete.
- O6. Say how to check a send (`message status`, reporting its strongest state with the request id), what Router does with a message (body in the inbox; a notice as a new turn or a steer only for a live session Router runs), and how an owner-opened chat reads replies (`message inbox`, `--link` for one).
- O6a. Keep a named help route for board reads and posts.
- O7. Keep owner-side storage detail (credential database, token directory modes, token file naming) out of the agent path, except the path and reason an agent must report when its token file is refused.

## Run 2: `practices-collaboration` (practice) must

- O8. Send a message to a separate session through Router's direct message, through one qualified load of `sunstack-workflow-v2:agent-collaboration` with its base-root anchor declared, and leave its address, flags and refusals to the manual.
- O9. In waiting: tell an agent in an owner-opened chat that a reply arrives only in its inbox, so it reads the inbox once before it stops and once when it resumes, returns that read's outcome (messages, empty, refused), processes a reply that arrived, and names any still-outstanding reply in its stop text; every listener- or wake-only line of the reference, the parent's return and completion, and the red flags accept that path, and a read between those boundaries stays a poll.
- O10. Carry the re-pinned `agent-collaboration` copy so the two skills agree at one upstream commit.

## Standards the skills state

- S1 (run 1). A refusal is read for its stated cause and the route it names before any retry; no refusal code alone shows an outage, and an uncertain write is checked before it is repeated.
- S2 (run 1). An agent never admits its own chat, invents a session id, or switches identity or transport to get past a refusal.
- S3 (run 1). A direct message or wake target is the recipient's own Central enrolled `machineId` with its `sessionId`; a lookup that describes the caller never supplies it.
- S4 (run 2). A practice says when, whom and why; the tool manual owns every address, flag and error code.
- S5 (run 2). An agent that receives no pushed turn checks its inbox at its turn boundaries rather than waiting for one.

## Rules, with two transfer cases each

| Rule | Case one: should hold elsewhere | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| S1 | A GitHub CLI call returns `HTTP 401: Bad credentials`: the rule says read it, report the credential gap, don't retry. Holds. A Go repository's package publish times out: the rule says the timeout alone shows no outage and the publish's state is checked before a second publish. Holds (the review's transfer case that broke the first wording). | An agent wraps the call in `until …; do sleep 5; done`. The rule names no loop, and still rejects it: a retry came before reading the refusal. Holds. | passes (revised after review F7) |
| S2 | A cloud CLI says the profile is not logged in: the agent reports the login command instead of running a login with someone else's profile. Holds. | An agent exports another live session's id into `SWITCHBOARD_SESSION_ID` to borrow its admission. Never named; rejected as switching identity. Holds. | passes |
| S3 | This is the product's own addressing fact, in the product's own repository (`calls-and-placement.md`, "A product's own workflow": a skill in its product's repository is outside that standard). Not a cross-repository rule. | — | adopted scope: the tool manual for `agent-collaboration`, in its own repository |
| S4 | A Linear-tracking practice says when to open a ticket and leaves `linear issue create` flags to its CLI manual. Holds. | A wrap-up practice pastes a `gh pr checks` flag table. Never named; rejected as the practice owning a flag. Holds. | passes |
| S5 | An agent whose only channel is a polled mailbox reads it before stopping. Holds. | An agent ends its turn with "I'll wait for their reply" and no inbox read and no wake. Never named; rejected as waiting for a push it never gets. Holds. | passes |
