# No-project record

This reference owns the record when the work has no Router project or work thread yet, and its move into the work trail once one exists. Inputs: the `no-home` gap or the outage, and a helper's commission grant. Return the entries file you write to, the reconciled work trail, or the exact gap.

## Where the entries go

Entries keep the shape `record-entries.md` owns, one JSON entry per line, in a memory-logs file for the work: `work-trails/<repo>/<yyyy-mm-dd-work-label>/entries-<writer>.jsonl`. Before the first write, load memory-logs' `AGENTS.md` and its `use-memory-logs` skill and return the folder and writer they allow.

These files are the record until a work trail exists. Creating or updating them does not authorize HTML or presentation summaries.

Memory-logs holds the record here because it is the owner's home for decisions and shown work; session-logs keeps conversations and raw outputs only. Product ADRs, and specs, plans and debug runbooks that the owner asked for or that owner-requested work produces, stay in their repository homes. A formal handoff packet needs the owner's explicit request, and a chat-only or no-files direction wins. Never invent an id.

## Writers

Each concurrent writer owns its own entries file. A Sidekick commissioned before a project exists writes only the file its commission names, and the commission passes the exact path, writer and destination-instruction paths. Don't edit another writer's file or a shared index. Without destination access or write authority, return current state and the exact gap (a helper returns it to its commissioner); a product repository is never the fallback.

## The thread or project drops

Report the sharing gap, keep independent work going, and hold only work that needs another agent's reply. Don't restart services or try other profiles. Continue the record in an entries file only where its destination's rules and your grant allow it.

## A project appears

The 🦁 Lead moves the record:

1. Read the work trail for the work's tag and each contributor's entries file, including your own. Reconcile uncertain writes first with `request status` and `work-trail show` as described in `record-entries.md`. Keep an unresolved outcome visible as an assumption. Do not replay a write until you confirm it did not land.
2. Work in recorded order. For legacy entries with `rowId` instead of `localId` and `requestId`, treat `rowId` as `localId`. Mint a fresh UUIDv7 `--request-id` once per missing legacy entry before replay and reuse it on every retry. Map each local id to the entry id Central assigned, including for rows already in the trail. For a row tagged `resolves` or `supersedes`, look up the first link's target in that map before writing. If the mapping is missing, hold that closure until you can recover the target.
3. Follow the [category mapping in record-entries.md](record-entries.md#write-it) for each missing entry. Use `decision-agent` for agent decisions, `log` with `--tag decision --tag who:owner` for relayed owner decisions, and `log` with the recorded tags for other kinds. For an unconfirmed owner decision requiring Central review, use `propose-owner-decision` and keep the proposal receipt pending confirmation. For entries ready to add, use `agent-collaboration work-trail add --workspace-id <workspace-id> <project-id> --category <log|decision-agent> --body "<text>" --request-id <its request-id> [--supersedes <mapped-entry-id>] --json`, repeating `--tag` for every recorded tag. Save the returned Central id in the map before continuing. Use mapped Central ids for supporting links through `agent-collaboration reference add` or `reference link-add`.
4. IF a pre-project Sidekick is still live, load `../../practices-collaboration/SKILL.md` and return the execution root to give it.
5. Continue recording in the work trail. Each entries file stays its writer's history; don't move, delete or rewrite it.

Central assigns each entry's id on write. The request id keeps retries safe, and the map keeps links intact.

- Good: add an assumption with its recorded `--request-id`, then its resolution with the resolution's own `--request-id` and `--supersedes <central-entry-id>` pointing to that assumption.
- Bad: dropping the closure link leaves the assumption open. Minting a fresh request id on retry can duplicate the entry.

The move is done when every entry from the files maps to its entry in the trail and every closure still resolves to the intended row.

Existing traces on threads, session-logs files and JSONL trails are read-only history: read them without inventing events or migrating them.

Complete when every entry is in a file this writer owns, the record is moved into the work trail, or the exact gap is returned.
