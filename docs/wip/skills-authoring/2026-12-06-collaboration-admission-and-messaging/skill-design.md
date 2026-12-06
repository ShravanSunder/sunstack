# Skill Design

Revision 2 (2026-12-06): answers the Sol design review's F1–F12 (`tmp/reviews/2026-12-06-design-review-report.md`). Each changed piece names the finding it answers.

Revision 3 (2026-12-06): answers round 2's open F2, F3, F4, F7, F8, F10, F12 (`tmp/reviews/2026-12-06-design-review-round2-report.md`).

Revision 4 (2026-12-06): answers round 3's open F8, F10, F12 and new F13 (`tmp/reviews/2026-12-06-design-review-round3-report.md`).

Revision 5 (2026-12-06): answers round 4's remaining F13 (`tmp/reviews/2026-12-06-design-review-round4-report.md`).

Revision 7 (2026-12-06, after implementation review I1–I10, `tmp/reviews/2026-12-06-implementation-review-report.md`): corrections inside the settled behavior, written straight into the skill files, which now carry the governing text. Run 1: admission sentence scoped to calls that need it (a read may still return a local or empty result) and CLI vs MCP identity separated (I6); `invalidCaller` row (I4); `invalidRequestId` row of its own, exit 2, nothing sent (I5); `endpointRegistered: false` no longer read as "unregistered" (I4); notices: a steer refused outright leaves the message unreadable, and the inbox lists recent messages newest first, including read ones, so a reply is matched to its message (I3, I7). Run 2: every inbox clause scoped to a pending direct-message reply; an arrived reply unblocks work (I2, I3). Changelog says "names" (I8). E2's oracle credits submission or delivery only from the matching status (I10). I1 (proof sequencing) is an owner decision, not a text change.

Revision 6 (2026-12-06): answers round 5's F14 (`tmp/reviews/2026-12-06-design-review-round5-report.md`): no same-id resend is taught; `notSent` is final and a still-needed message goes as a new message with a new id.

## Targets and runs

| Run | Target | Owner | Base | Branch / worktree |
| --- | --- | --- | --- | --- |
| 1 | `agent-collaboration` (tool manual) | `agent-collaboration/agent-collaboration`, `agent-skills/agent-collaboration/` (markdown only) | `main@959fac3cd` | `docs/skill-agent-collaboration-authoring-pass`, worktree `codex-router.skills-agent-collaboration-pass` |
| 2 | `practices-collaboration` (practice), plus re-pin of the vendored `agent-collaboration` | ai-tools `plugins/sunstack-dev/skills/practices-collaboration/`; vendored copy at `plugins/sunstack-workflow-v2/skills/agent-collaboration/` | `origin/main@1e654e2a` | `skills/collaboration-authoring-pass`, worktree `ai-tools/tmp/worktree-skills-pass` |

Run 2 depends on run 1: its re-pin takes run 1's upstream commit.

## Surface allocation

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | new description | `SKILL.md`: "Choose the call" bullets 24–28 replaced by three sections; one table row added; Identity line 57 de-duplicated | none (`references/mcp-usage.md` untouched) | static + pre-ship trigger trial + exercises E1, E2 |
| 2 | unchanged | `SKILL.md` lines 10 (with anchor declaration), 40, 46, 54 | `references/waiting-and-listening.md`: one row and lines 11, 15, 17, 27, 29, 36, 40; maintainer record in `plugins/sunstack-workflow-v2/AGENTS.md` | static + exercise E3 (named gap for an admitted chat's populated inbox) |

## Run 1: `agent-collaboration`

### Trigger

Invocation stays model-invocable: agents must find it unprompted, and three practices reach it by name.

Description (201 characters; F12: schedules, inspection, observation and the uncertain-call cue):

```text
Use when calling the agent-collaboration CLI or agent-router MCP: conversations, session inspect/observe, direct messages, boards, wakes, schedules, identity, admission, or a refused or uncertain call.
```

Kept: the `Use when` opener and a positive loading condition in the CLI's own nouns. The "Not for when to coordinate" boundary is dropped to stay under the 225-character warning with every cue O1 promises; the confusable neighbour, `practices-collaboration`, already states the boundary from its side ("Not for tool syntax").

### Main path

The lens is unchanged (line 8: a manual for how to call and read results; the caller decides when and why). The route stays "Choose the call → Identity → Act on evidence"; three sections are inserted after "Choose the call" so the agent meets them before acting.

1. **Bullet 24, shortened:** "`show`, `approval` and `question` are gone; `message inbox --link <router-link>` reads one message. Direct messages (`message send|status|inbox`), boards (`workspace`, `area`, `project`, `thread`, `post`, `work-trail`, `inbox`, `request`), wakes, schedules and keep-warm go through Central." The board families stay named (F9).
2. **Table row added (F9):** `| Read or post on a board | agent-collaboration thread --help, post --help, inbox --help, work-trail --help (or the matching advertised MCP tools) | thread, post or inbox page, or the refusal |`.
3. **Bullets 25–28 removed** and replaced by:

**`## Admitted chats`** (F2):

> A chat the owner opened directly (Antigravity, Claude Code, Codex or Cursor), rather than one Router created, must be admitted once on its enrolled Mac before it makes Central-backed calls or `conversation create`. The owner admits it; never run `codex-router session admit` for your own chat. Each call proves the chat from the session variable in the shell that runs it: `SWITCHBOARD_SESSION_ID` when set, otherwise the one harness variable set; `--from` only names a creator and proves nothing. `conversation create` also needs the creator's endpoint, which it takes from the one harness variable set, or, when several are set, from the one whose value equals `SWITCHBOARD_SESSION_ID`. When neither names it, pass `--from` with this chat's SessionRef, built from `{"endpoint":{"serviceId":<this Mac's service id>,"endpointId":<your harness's endpoint>},"sessionId":<this chat's id>}`, both endpoint fields as `endpoints list --json` shows them for your harness. With no variable naming this chat at all, report that rather than guess an id. An admitted chat starts a delegate on another enrolled Mac with `conversation create --target-machine-id <machine-id>`; the creator is still this chat on this Mac.

**`## When a call is refused`** (F6, F7, F8): one lead sentence, a table, one bright line.

> Read a refusal for its stated cause and the route it names before any retry. No refusal code alone shows a network outage, and a write whose outcome is uncertain is checked before it is repeated.

| Refusal | Means | Next |
| --- | --- | --- |
| `sessionNotAdmitted` | this chat is not admitted on this Mac | Stop the dependent work. Hand the owner the refusal, your session id (`whoami --json`), the harness you run in, and `codex-router session admit --workspace <workspace-id> --session <session-id> --harness <antigravity\|claude\|codex\|cursor> --json` (`codex-router central workspaces --json` lists workspace ids). |
| `authenticationRequired` from `conversation create` | the creator was refused: not admitted, not the calling chat, an access level it may not request, or another start refusal | Read the detailed reason and follow its route; hand over admission only when it says the chat is not admitted. |
| an HTTP `401` | the token was rejected; the response does not say why | Report it with the command and your session id. For a chat already admitted, the owner can re-run the same admit command, which re-binds its token. |
| a token-file refusal on stderr | the named file, its directory or the Router root cannot be trusted; admission never overwrites it | Report the path and reason as printed; the owner applies the fix it names, then admits again. |
| `unknownSession` for your own call | this Mac knows no session with your id | Check `whoami --json`; when it shows your real id, hand over admission as above. |
| unknown recipient in `message status` | the recipient's session is not known where it was sent | Re-resolve the recipient's pair. |
| `invalidAddress` from `message send` | the target is not a well-formed pair | Rebuild the pair. A well-formed pair can still name the wrong session. |
| `invalidArguments` from `wake send` | an argument is malformed; the refusal does not say which | Check every argument you passed against `wake send --help` and the wake rules in `agent-collaboration --help` (UTC 5-minute grid, due and end limits); when none is visibly wrong, report the refusal with the full command. |
| `centralUnavailable`, `noCentralLink` | the call could not go through Central or its proof step this time | Report it with any detail it gives and retry later; it does not call for admission. |
| `transportUnavailable` (exit 3) from `message`, `wake` or `schedule` | on `v0.1.181`, any connect, client or runtime error, a rejected caller included | Report the stderr reason when there is one; otherwise report it with the results, passed or failed, of `whoami --json` and `endpoints list --json`. Do not loop on it. After a `message send`, check `message status --request-id <id> --json` with the id you passed and act on its state as Direct messages says; a send whose response was lost with no id in hand is unresolved: report it and do not repeat it. An `invalidRequestId` refusal means the id was not a canonical lowercase UUIDv7. |

> Never retry a refusal blind, admit your own chat, invent or borrow a session id, or switch identity or transport to get past one. ("It's probably transient" is the rationalization this blocks.)

**`## Direct messages`** (F1, F5, F8):

> `message send --to` and `wake send --target` take the recipient's Central pair as exact JSON: `{"machineId":"<recipient's enrolled machine id>","sessionId":"<recipient's session id>"}`; an `<endpoint>/<session>` string or a local SessionRef is refused. Both ids are the recipient's: take the pair your requester gave, or find the recipient's machine by its label in `codex-router central machines --json`. Your inbox's `target` and `whoami --json` describe you, never a recipient; on `v0.1.181`, `whoami`'s `machineId` is also this Mac's local service id, not its enrolled id. Give each message a fresh canonical lowercase UUIDv7 as `--request-id` (for example `python3 -c 'import uuid; print(uuid.uuid7())'` on Python 3.14 or later) and keep it; when you cannot make one, omit the flag and keep the id the result returns. Check the send with `message status --request-id <id> --json` and report the strongest state it shows, with that id. `notSent` is final: the message did not leave this Mac and will not; if it still has to go, send it as a new message with a new id. Any other undelivered or unknown state is reported as it stands, never sent again blind. Router keeps the message body in the recipient's inbox and, for a live session Router runs, offers a notice that points there: a new turn when the session is idle, or a steer when its running turn accepts one. A chat the owner opened gets no notice; it reads replies with `message inbox --json` (one message: `--link <router-link>`).

The clause "on `v0.1.181`, `whoami`'s `machineId` is also this Mac's local service id, not its enrolled id" is the Track A deletion point.

4. **Identity, line 57:** drop "or `unknownSession`" (the refusal table owns it); the rest stays.

What the run removes (deletion test, sentence by sentence; the review confirmed none changes an agent action): `0600 credentials.sqlite`, the `0700 mcp-tokens/` directory and SHA-256 file naming; "Hop 1 bearer"; "Live pushed steer notices work on Router-managed ACP sessions" (replaced by the notice sentence, which keeps the steer branch, F5); the duplicated `sessionNotAdmitted` / `unknownSession` paths.

Completion boundary: unchanged ("Act on evidence": report the observed result and any unresolved outcome).

### Calls

No call site changes. Line 15's `IF using agent-router MCP … load references/mcp-usage.md` stays.

## Run 2: `practices-collaboration`

### Main path (F3, F10)

- **Line 10:** "MUST load `sunstack-workflow-v2:agent-collaboration` for the call you are about to make and return its observed result." Followed by the base-root anchor declaration (F10): "When the host does not list it, resolve it from `sunstack-workflow-v2`'s host-advertised `role-lead` skill: walk `../..` from that skill's folder to the plugin root and read `skills/agent-collaboration/SKILL.md`. If that anchor isn't listed either, find the active install through the host's own install metadata or plugin CLI; if none resolves, report `skill unavailable: agent-collaboration`."
- **Target plugin's maintainer record (F10):** `plugins/sunstack-workflow-v2/AGENTS.md` gains one paragraph: "`role-lead` is this plugin's designated host-advertised anchor for cross-plugin callers, which resolve `skills/<name>/SKILL.md` and `shared-references/<file>.md` beneath the plugin root two levels above it. Renaming or hiding `role-lead`, or moving `skills/` or `shared-references/`, is a compatibility change for those callers." This is a maintainer document in run 2's plugin, not a skill file.
- **Line 40** becomes:

> A message to a separate session (another conversation or terminal on Antigravity, Codex, Claude Code, or Cursor) is a Router direct message, sent with the recipient's verified address and checked for delivery through the manual's call above. Do not use host-native cross-session channels for that. Message your own in-session subagents and teammates natively. An empty active-session list does not prove a session is gone.

  Removed: the `machineId`/`sessionId` and `SessionRef` address detail (S4).
- **Line 46** return becomes "the armed listener, saved wake, boundary inbox read, received activity, or exact capability gap".
- **Line 54** completion: "any wait has a named listener, wake, boundary inbox read, or gap".

### Depth (F3)

`references/waiting-and-listening.md` (F3: every listener- or wake-only line now admits the inbox path; current line numbers):

- **Table, new first row:**

| Dependency | Path |
| --- | --- |
| A direct-message reply, in an owner-opened chat (one the owner opened directly, not one Router created; Router sends it no notice) | Make a boundary inbox read: once before you stop and once when you resume, load `sunstack-workflow-v2:agent-collaboration` and return the inbox read's outcome (new messages, empty, or the refusal). Process a reply that arrived; it is no longer outstanding. Then stop with any still-outstanding reply named in the stop text. |

- **Table, line 11's dependency** becomes "Board activity, or a reply in a separate conversation Router notifies" (its path text is unchanged).
- **Line 15, first sentence** becomes: "For a separate conversation without a board listener, use its supported reply or event notification, an authorized wake, or, in an owner-opened chat, the boundary inbox reads; otherwise report the capability gap."
- **Line 17** becomes: "When a collaborator still owns remaining work and you have nothing independent left, keep the armed listener, save one authorized wake, or, in an owner-opened chat, make the boundary inbox read; then say in the stop text which one is active, saved or done. A stop-review hook cannot see the tool call, so the stop text is the evidence."
- **Line 27 (red flag), action** gains: "An owner-opened chat's boundary inbox reads, one before stopping and one on resuming, are not this; a read between them is."
- **Line 29 (red flag)** becomes: "stopping while a collaborator owns remaining work, with no saved wake, armed listener or boundary inbox read reported" → "Keep the listener, save the wake, or make the boundary inbox read; say so, then yield. Do not inspect the other session to keep this conversation alive."
- **Line 36** gains: "In an owner-opened chat, make the resume inbox read first."
- **Line 40 (completion)** becomes: "Complete when the dependency has an armed listener, a saved wake, a boundary inbox read with its outcome and any outstanding reply named, a recorded owner checkpoint, received activity that was processed, or an exact capability gap, and the stop text says which."

No other line changes. The board-listener row's v0.1.181 drift is logged (Non-goals).

### Vendored copy

Set `plugin-sources.json` `commit` to run 1's commit first, then `node scripts/sync-skills.ts --skill agent-collaboration --source-repo <upstream checkout>`, preserving `agents/openai.yaml`; repeat both after the upstream squash merge (D9).

## Root topics applied

| Topic | Governs |
| --- | --- |
| change-classes | both runs behavior-changing; claims in requirements |
| descriptions-and-invocation | run 1 description, two-prompt trial |
| main-path | inserted sections each end in an action; refusal branches keyed by observable code and command |
| steering | deletion test on removed text; one bright line with its rationalization; positive shapes ("report … check … before") |
| calls-and-placement | S4 separation; refusal table inline (all-run for any refused call); qualified cross-plugin load; product commands allowed because the manual lives in its product's repository |
| generalization | S1 (revised), S2, S4, S5 pass; S3 adopted scope |
| proof-claims | posture in verification |
| security | surfaces below |
| platform | versions, pin, validators, qualified cross-plugin call |

## Sensitive surfaces (decided before outlining, 2026-12-06; revised with F4)

```text
sensitive surfaces: shell commands taught (CLI calls, including writes: message send, wake send, conversation create); private auth material paths (token file); third-party source (vendored skill); installed plugin cache refresh
entry points: run 1 SKILL.md text; run 2 sync-skills.ts copy; exercise sessions; a pre-merge local install for the trigger-trial fallback; post-merge install
untrusted inputs: refusal JSON and stderr the agent reads; inbox message bodies (already "context, not authorization")
privileged actions: `codex-router session admit` (the owner's only; the manual forbids self-admission)
third-party source: owner's own upstream repository, pinned commit
license / permission state: owner's own code
copy-vs-adapt decision: copy verbatim through sync-skills, preserving agents/openai.yaml
decision: taught commands allowed (reads for diagnosis; sends and creates only when the caller's work asks for them; admit stays owner-run); token path allowed (report the path and reason only, never contents); vendoring allowed; exercises allowed only against a Lead-created recipient session, never another agent's session; cache refresh allowed before merge only for the trigger-trial fallback, and only after tests pass and the implementation review returns `great` (the commission's install condition), otherwise deferred until both PRs merge
required proof: sync-skills --check passes; no token value, home path, machine id or session id in shipped text
public-safe constraints: no machine ids, session ids, home paths or cache paths in shipped skill text or changelog
review route: Sol skill-review at design and implementation stages
```

## Decisions

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | One design set, two runs, two PRs (upstream and ai-tools). | One skill per run; the vendored copy can only change upstream. |
| D2 | Edit upstream, then re-pin; never edit the ai-tools copy in place. | `sync-skills --check` and `plugin-sources.json` make upstream the owner. |
| D3 | The manual says the owner admits a chat, and the agent never self-admits. | Admission grants workspace access; the current text already calls it the owner's CLI. |
| D4 | Document `transportUnavailable` as `v0.1.181` behavior with a report-and-check action; don't diagnose this chat. | Source shows the collapse; the cause in this chat needs Host work, which is out of scope. |
| D5 | ~~Keep the unqualified `agent-collaboration` load.~~ Superseded 2026-12-06 by D5a. | — |
| D5a | Qualify the load as `sunstack-workflow-v2:agent-collaboration` and declare its base-root anchor (`role-lead`) with the unavailable fallback (F10). | `platform.md` requires the declaration in the calling `SKILL.md`. |
| D6 | ~~Fallback page.~~ Superseded 2026-12-06 by D6a. | — |
| D6a | Build the design page through `sunstack-dev:presentation-html` and record its checker (F11). | The host provides the practice, so the fallback does not apply. |
| D7 | Log seat/board and `work-trail` flag drift as follow-ups. | Outside the commission's three gaps. |
| D8 | ~~Carry #527's push claim unverified.~~ Superseded 2026-12-06 by D8a. | — |
| D8a | Teach the notice as the review verified it at `959fac3cd`: body in the inbox, a notice turn or steer only for a live Router-run session, nothing for an owner-opened chat (F5). | Source-verified by the reviewer (`provider_notice_delivery.rs:48-194`, `handover_notice.rs:196`). |
| D9 | The ai-tools PR pins run 1's branch head for review, then re-pins to the upstream merge commit before merge, setting the pin before each sync. | Squash merge changes the commit; sync reads the pin. |
| D10 | Record `role-lead` as `sunstack-workflow-v2`'s cross-plugin anchor in that plugin's `AGENTS.md` (F10). | `platform.md` asks the target plugin to record its anchor and layout; the repository already records `sunstack-dev`'s anchor the same way in its root `AGENTS.md`. |
| D11 | Teach UUIDv7 request ids with a labelled `python3` example and an omit-and-keep fallback (F13). | The CLI rejects other shapes as `invalidRequestId`; no single tool is on every host. |
| D12 (2026-12-06, supersedes the trigger-trial gate's pre-merge install fallback) | Candidate behavior exercises and the trigger trial are a named pre-install proof gap, run at post-merge release readback (implementation review I1). | Initiative Lead ruling 12:51 EST, option (b); ai-tools `AGENTS.md:101` makes a cache refresh a post-push or release proof step; the commission forbids writing `~/.codex/plugins/cache/`. |

## Coordination

- Run 1: upstream `main@959fac3cd`; nothing else edits `agent-skills/agent-collaboration/` (Track A edits Rust crates only). No version or changelog in that skill folder.
- Run 2: ai-tools `origin/main@1e654e2a`; `sunstack-dev` 3.14.3 → 3.14.4, `sunstack-workflow-v2` 0.17.1 → 0.17.2 across every manifest and marketplace entry, the plugin READMEs and the contract tests that carry versions; one changelog entry under `docs/changelog/` linked in its README.
- Track A follow-up: one clause in run 1's Direct messages section.

## Run status

| Run | Status | Evidence |
| --- | --- | --- |
| 1 | reviewed | implementation review `great` (round 5, I1 closed as an authorized named proof gap) at upstream `ced4a36b`. Implemented at `d9fdcb39`; deviations: kept the existing `--endpoint` clause for cross-Mac create (not named in the design); line 57 "resolve or admit" → "resolve" (admission now owned by the refusal table) |
| 2 | reviewed | implementation review `great` (round 5) at ai-tools `8b070586` (pin `ced4a36b`, versions 3.14.4 / 0.17.2, changelog); no deviation |

## Review record

| Round | Revision | Reviewer | Verdict | Decision |
| --- | --- | --- | --- | --- |
| 1 | `cb494d36` | Sol `codex-local/01a24c2d-d161-7393-baeb-61b233028b05` (+ `01a24c2f-4b2a…`, `01a24c2f-7a85…`) | targeted-revision, 12 accepted (F1–F12) | revise-first |
| 2 | `c995524e` | same review lead | targeted-revision; F1, F5, F6, F9, F11 closed; F2, F3, F4, F7, F8, F10, F12 open; converging (12 → 7) | revise-first |
| 3 | `d5a110a4` | same review lead | targeted-revision; F2, F3, F4, F7 closed; F8, F10, F12 open; new F13; converging (7 → 4) | revise-first |
| 4 | `1becb029` | same review lead | targeted-revision; F8, F10, F12 closed; F13 open (important); converging (4 → 1) | revise-first |
| 5 | `33aaa955` | same review lead | targeted-revision; F13 closed; new F14 (same-id resend after terminal `notSent`); flat (1 → 1) | revise-first |
| 6 | `e188b8ed` | same review lead | great; F14 closed; 0 open (12 → 7 → 4 → 1 → 1 → 0) | **accepted-to-implement** |

Implementation review (same review lead; reviewers `codex-local/01a24c5d-d226…`, `01a24c5d-d225-…0c0c`, `01a24c5d-d225-…b15d`, all gpt-6.2-sol high): rounds at upstream `d9fdcb39` / `b9fcaee9` / `2ff1878a` / `ced4a36b` and ai-tools `5fdf64aa` / `6d73c492` / `33956c93` / `9405a2f2`; open findings 10 → 5 → 2 → 1 → 0. Text findings I2–I10 closed by round 4; I1 closed in round 5 as an authorized named proof gap (D12). Final verdict `great`; ship decision `PR-ready candidate` at upstream `ced4a36b` / ai-tools `8b070586`.
