# Record entries

This reference owns the shape of one row in the work's log: its kind, its tags, its fixed parts, the two-step write in its workspace and project, how a later row closes it, and how a write is retried. Every writer uses this shape; requested page composition reads the same recorded facts. (Older text calls a row an "entry"; they are the same thing.)

Expected inputs: the fact you are logging; the work trail your governing files name (workspace id, project id, work tag, and workstream — or a frozen v1 packet's supplied `workLog` including its `writeCommand` and prefilled subject), or the entries file `no-board-trace.md` returned.

Return the completed row and the step-two command with this row's minted request id. After the write, return the entry id Central assigned.

## One row

A row carries one material fact or a related proof group, written by the agent that has it, at the moment it has it, before work that builds on it continues. Its first line says the fact so it can be read alone. The lines after it are its fixed parts. It carries no secrets, credential paths or account data.

Router stamps who wrote the row and when; nothing in the text replaces that stamp. The owner sees the writer beside every row, so a row you write about someone else's act shows as yours.

## Choose the event before its format

The kind table below describes formats, not a list of entries to produce. Select a material event first:

| Useful event | Log | Omit |
| --- | --- | --- |
| Owner direction | A new correction, constraint or priority and its source | The same reminder with no change |
| Consequential decision | A choice someone must preserve, with reason and authority | Routine editing mechanics |
| Dependent assumption | An unsettled premise or stand-in, what relies on it and what closes it | A passing hunch that changes no work or claim |
| Problem or departure | A blocker, failed/not-run required gate, or departure from the agreed work | An unsuccessful lookup that adds no finding |
| Proof | Evidence supporting a claim at its declared target, including results and limits | Repeated observations that add no evidence |
| Outcome or handoff | A meaningful result, acceptance, reopening, or changed next action/owner | Step narration or unchanged status |

Keep required proof even when a result repeats; the main path's materiality test still governs. Detailed receipts hold commands and output; the entry explains what they establish.

For example, omit procedure narration such as “Opened the files, ran the suite, read its output, then checked the package.” Record the result and its limits instead. This is illustrative wording; fill target and receipt placeholders from actual observations:

```text
Proof: local validation is complete.
Claim: the required unit suite and package validation passed.
Check: unit suite and package validator at <revision>; receipts <links>.
Result: 180 tests passed; package validator exit 0.
Not covered: agent behavior or installed activation.
```

Every row carries these tags:

| Tag | Meaning |
| --- | --- |
| its kind | one of the ten below |
| `who:<role>` | who decided, did or assumed it: `owner`, `lead`, `advisor`, `implementer`, `verifier`, `reviewer`, `researcher` or `operator`. An owner decision the Lead writes is `who:owner`; the writer stamp still shows the Lead. Older rows' `who:sidekick` reads as a helper |
| `stream:<workstream>` | the workstream it belongs to: the plain label the Lead gave the part of the design or plan, such as `stream:page-experiments` (lower case, spaces as hyphens). Your governing files (or a v1 packet's `workLog`) name yours. Older rows carry `part:<id>` instead; read it as their workstream |
| the work's tag | the tag every row of this work carries, such as `design-documents` |

Some kinds add `core`, `door:two-way`, `state:` or `next:`, as the table says.

## The ten kinds

| Kind tag | Logs | Its fixed parts, after the first line |
| --- | --- | --- |
| `action` | what happened | none; say what was done and where: the commit, path or command |
| `decision` | a choice made | `Choice:`, `Authority:` (the owner's words quoted with where they were said, the contract or design it rests on with its path, or `own call`; `../../practices-decisions/SKILL.md` owns authority and door classification). Add `core` when it changes or fills in the design or plan; add `door:two-way` for a reversible choice inside existing authority, made without asking |
| `assumption` | something taken as true and not yet settled | `Assumed:`, `What depends on it:`; tags `state:open` and `next:<role>` for who acts next (`next:owner`, `next:lead`, `next:advisor`, or the role of the agent checking it), set by its stop treatment |
| `shortcut` | a departure from the plan, the design or a required step | `Planned:` (what the plan, design or rule said), `Did instead:`, `Why:`, `Authority:` (`none` when nothing covered it). Older rows tagged `design-change` read as shortcuts |
| `proof` | a material verification result supporting one claim; related checks may share it | `Claim:`, `Check:` (what ran, on which commit or revision), `Result:` (exit code or counts), `Not covered:`. Add `Ran by:` when you didn't run it yourself |
| `lead-acceptance` | the Lead accepting finished work | the commit or revision, each check the Lead read with its result, and what stays unverified |
| `owner-ask` | one ask, question, constraint or correction of the owner's | the owner's words with where they were said; `state:open`, `state:done` with its evidence, or `state:deferred` with its reason and follow-up owner |
| `story` | a historical page-summary row to interpret | the recorded shape in [presentation-show-worklog](../../presentation-show-worklog/references/story-records.md); creating or refreshing a page does not create or refresh these source rows |
| `missed` | something the log should have held and didn't, or a claim it can't back | `Missed:`, `Found by:`, `Affects:`; its first link is the row it concerns, when there is one |
| `audit` | your comparison of your own stretch of work with what happened | `Stretch:` (from and to: positions, commits or times), `Compared against:`, `Couldn't see:`, `Found:` (a count, then the full row id of every Missed row it found) |

A stand-in is an `assumption`: the seam, the stand-in, what it assumes, what it gains, what it costs, and what closes it. It never proves the real interaction: "the adapter stand-in passes; the real provider remains unobserved" can't become "provider complete" on resume.

Silence leaves the original assumption open without another row. Historical `state:not-marked-wrong` entries remain open assumptions, not owner decisions; an actual answer or material new evidence is needed to change their state.

## Fixed parts

Each fixed part is one labelled line, in the table's order. Rows written before these parts existed stay as written; the log is never edited.

**Proof.** Good, `01a1b0f3-2a00` (position 2:959):

```text
Proof: the guides-only spec's review findings are closed.
Claim: spec review 1's four findings (F1 authority, F2 story procedure, F3 own-call oracle, F4 proof cases) are fixed in the spec.
Check: review lead codex-local/01a1a6f7 verified correction 1 (F1, F3, F4 closed) and correction 2 (F2 closed, spec sha256 480ada263b1b); …
Result: no open finding. …
Not covered: the skill files themselves (not written yet); any behavior run.
```

Bad, `01a1ac6a-40f2` (2:843): "Proof: Terra's eighteenth check found page N covering the record exactly … What ran: … Comprehension: 5 stories yes, 14 partly … Findings, worst first: … Not covered: small screens, …". The claim, the check and the result run together, so a reader can't tell what was claimed from what was found. It is also Terra's check written by the Lead: written today, it carries `Ran by: Terra (codex-local/01a1a97a)` and cites the shared write gap or a genuine material omission, as applicable.

**A check you didn't run.** Preserve `Ran by:` and the actual receipt when relaying another agent's material check. For a known shared access gap, write one action describing the affected stretch and reference it from the relayed records. Use Missed for a genuinely omitted material obligation or unsupported claim, not merely because the assigned writer lacked a channel. Good, written by the evaluator itself, `01a1b2e1-a152` (2:1137): "Proof: independent owner-page check of the Program and Verification Design pages. Claim: … Check: … real Chrome mouse clicks on all four count nodes … Result: five findings … Not covered: …". It needs no `Ran by:`, because its writer ran it.

**Decision.** Good on content, `01a1a787-3817` (2:687), written today with its label:

```text
Owner decision D6: a choice is answered on its own decision page.
Choice: option A, as built; the live page links to it.
Authority: owner selection d6-a on owner-pages/decide-show-me-your-work-d6-d7-2026-11-04.html, review b2b8fe90, 2026-11-04.
```

Bad, `01a1a1b9-273a` (2:478): "Lead decision made without asking: keep this project's trace in memory-logs …, per the owner's standing rule, although practices-show-me-your-work says a work thread or session-logs." Its authority is a paraphrase with nothing quoted or linked, and the choice departs from the skill it names.

**Assumption.** Good, `01a1a761-26da` (2:641): "Runner gap: pnpm --dir tests/skills rules --since d8b8f60a is refused … / Assumed: an engine 0.4.0 or runner limit, not this change. What depends on it: nothing (the run on explicit paths covers the change)." Written today, `What depends on it:` starts its own line.

Bad, `01a1a1b9-24bf` (2:472): "S4: nothing gets built before the owner's promised paste about implementing plans." It says neither what is assumed nor what depends on it, so nobody could see that nothing did; the owner marked it wrong.

**Shortcut.** Good, `01a1b33e-f175` (2:1255):

```text
Shortcut: the design pages ignored the presentation the skills already define.
Planned: presentation-html's engineering-documents reference: a collection with a home page and one page per document, …
Did instead: four unlinked pages, each with page-written callouts and a whole monolithic document inline.
Why: the Lead never loaded the engineering-documents reference; it built pages from habit.
Authority: none. The owner caught it; fixed at 3ed51483.
```

Bad: a shortcut nobody logged when it was taken. PR #194's merge proof ran typecheck, the rules and static checks but not the repository's test suite, and nothing said so until two tests went red on main (proof `01a1b226-4508`, 2:1016). Logged when taken, it is one `shortcut` row with `Planned:` the suite passing before merge and `Authority: none`; found later by someone else, it is one shortcut plus one `missed` row, never two shortcuts.

**Missed.** Good, `01a1b3e2-27fb` (2:1346): "Missed: the skill spec (c4d752af) followed skill-authoring 0.5.0's route … / Found by: review lead codex-local/01a1a6f7, asking for the skill-design and skill-verification parts (push 01a1b3da-e1e1). / Affects: the spec-stage review target; fixed at ecf2f095." It says what was missed, who found it and how, and what it touches.

**Audit.** Good, `01a1b404-e3cd` (the Implementer's audit at its handback):

```text
Audit: the Implementer's stretch for the show-me-your-work redesign, runs 1-9 and the A1-A4 follow-up.
Stretch: from the commission (first row 01a1b3f7-6a17) to the handback at commit 30749f88.
Compared against: my own session (every edit, command and message to the Lead) and the commission's required checks (…).
Couldn't see: nothing of my own session; I can't see whether the Lead's parallel commit 75e7f64f changed anything I relied on beyond skill-design.md.
Found: 3 (01a1b3fe-32d8 keyed rules for run 1, 01a1b404-cb80 keyed rules for runs 2-9, 01a1b404-ca13 three unlogged choices).
```

Written today, `Found:` gives each Missed row's id in full. `Couldn't see:` names what you couldn't read, such as a transcript you have no access to. `Found:` names every Missed row, linked or not: an Audit's links stay within 16 in total, and a rewritten Audit passes the replaced Audit's id to `--supersedes` (recorded as its first link in local files and historical rows) and is tagged `supersedes`.

## Closing a row

A row is never edited. Write a new row for a correction, resolution, answer, change of state of an owner ask or replacement.

- Tag it `resolves` when it answers, confirms or corrects the row, or `supersedes` when it replaces the row. Keep its own kind too. For example, the owner's answer to an assumption carries `decision` and `resolves`.
- On `work-trail add`, pass `--supersedes <entry-id>` with the earlier entry's Central id in the same project. This is the closure target, recorded as the **first** link in local files and historical rows.
- Other links supply authority or context. No other link closes, accepts or confirms anything. A mention alone leaves an assumption open.

To reopen accepted work, pass the 🦁 Lead acceptance entry's id to `--supersedes` and tag the new row `supersedes`. Historical Story replacements are `story` rows tagged `supersedes`, with the replaced Story as their first link and at most 16 links. Interpret this relation without creating a replacement while rendering.

## Links

Attach supporting cross-record or URL evidence in Central with `agent-collaboration reference add` or `agent-collaboration reference link-add`. Pre-project JSONL files and historical entries use these JSON evidence pointers:

- another row: `{"kind":"record","record":{"kind":"workTrailRow","id":"<localId or row id>"}}`
- a page or document, such as a decision brief's own page: `{"kind":"url","url":"https://…"}` or `{"kind":"url","url":"file:///…"}`

Put a commit or a repository path in the text when the row needs it.

## Write it

Use the workspace id, project id, work tag and workstream from your governing files. For a frozen v1 packet, retain its supplied `workLog.writeCommand` and prefilled subject. Include the kind, `who:` and any tags the kind takes (`core`, `door:two-way`, `state:`, `next:`, `resolves` or `supersedes`).

Choose the Central write from the kind and `who:` tag.

- For an agent-made `decision` (any `who:` other than `who:owner`), use `--category decision-agent`.
- When the 🦁 Lead records or relays a decision the owner already made, use `--category log --tag decision --tag who:owner`. The tag includes it in the `work-trail show --tag decision` view.
- If the owner has yet to decide and must review or confirm in Central, replace step two with `agent-collaboration work-trail propose-owner-decision --workspace-id <workspace-id> <project-id> --body "<text>" --request-id <request-id> ... --json`. Only a signed-in person can use `--category decision-owner`.
- For every other writable kind (`action`, `assumption`, `shortcut`, `proof`, `lead-acceptance`, `owner-ask`, `missed`, `audit`), use `--category log` with the row's own tags.

Run two separate commands. Step one mints a UUIDv7 request id once per row. Use it in step two.

```text
step 1 (once per row):  node -e 'const c=require("node:crypto");console.log("request", c.randomUUIDv7())'
step 2 (and any retry): agent-collaboration work-trail add --workspace-id <workspace-id> <project-id> --category <log|decision-agent> --body "<text>" --request-id <request-id> --tag <work tag> --tag stream:<workstream> --tag <kind> --tag who:<who> [--tag <tag its kind takes> ...] [--supersedes <entry-id>] [--deliverable-id <deliverable-id>] --json
```

Attach supporting evidence with `agent-collaboration reference add` or `reference link-add`.

To reconcile, check `agent-collaboration request status <request-id> --workspace-id <workspace-id> --json` and read the relevant pages of `agent-collaboration work-trail show --workspace-id <workspace-id> <project-id> --tag <work tag> --order oldest-first --limit 100 --json`, continuing with `--position <next cursor>`.

- **Accepted:** keep the entry id Central returns for this `--request-id`. For a proposal, keep the proposal receipt and await the person's decision.
- **Unknown outcome:** if the command times out, the connection drops or the answer is unreadable, repeat step two unchanged with the same `--request-id`. Never mint a new id for this retry. If the retry returns a readable answer, follow the matching outcome here. If the answer is still unreadable, reconcile before any further resend. Keep the outcome unknown and the same request id until resolved.
- **Router answers but doesn't accept:** a refusal alone cannot establish that the entry is missing. Reconcile before writing anything new.
  1. Check that the request and the recorded fact match, especially after `conflictingRequest`. If the outcome remains uncertain, keep it open.
  2. If the entry landed, keep its Central id and stop. A correction is a new entry that closes it.
  3. Only after confirming the entry did not land, fix what the answer names. Retry unchanged content with the same `--request-id` once the gate clears. For changed text or tags, mint a new request id at step one.
  4. An access denial: keep the row for your handback with the exact answer, as for an unreachable write below, and never switch identity or transport to get past it.

A new row, even with the same words, always starts again at step one.

**When the write can't reach Router** (the command fails to connect, as a sandboxed Worker's can), keep each row's text and kind and list them in your handback with the exact error. Your commissioner preserves `Ran by:` and each receipt, recording one action for the shared access gap in the affected stretch. A distinct omitted material obligation still gets Missed; the same known transport limitation is not a new omission for each fact. Don't stop work for this.

**Before the work has a Router project**, append one line to the entries file `no-board-trace.md` names. Use the single UUIDv7 from step one for both `requestId` and `localId` so local links need no second id, as in `{"requestId":"<request-id>","localId":"<request-id>","recordedAt":"<ISO-8601 time>","text":"…","tags":[…],"links":[…]}`. Serialize each line with a JSON serializer such as `JSON.stringify` so it reads back as one entry. For a legacy entry with only `rowId`, treat it as `localId` and mint a UUIDv7 request id once before replay. When moving to Central, reuse each `requestId` as `--request-id` and map each `localId` to the returned entry id. Pass the mapped id of the row being closed to `--supersedes`.

## Good and bad rows

From this skill's own log (Router project `01a1635f…`, tag `design-documents`):

- Good: `resolves`, `who:owner`, first link the Lead's open assumption S1, second link the owner's storage decision: "Resolves S1: the owner chose the store (the work trail, confirming the 11 Oct design)…". It closes one row, names its authority by link, and reads alone.
- Bad: `decision`, `door:two-way`: "Lead decision made without asking: keep this project's trace in memory-logs…". Where the log lives is a choice about stored data, which no authority covered, so it was an assumption waiting for the owner, not a two-way door. The owner superseded it.
- Bad: `assumption`, `state:open`: "S4: nothing gets built before the owner's promised paste." An agent-added hold on work nothing depended on; the owner marked it wrong. Log what the work assumes, not a wait you invented.
- Bad: 25 of the Lead's 49 check rows through 2:1101 mention an evaluator, and the two opened (`01a1a98d-0d00`, `01a1ab35-77b3`) are Terra's runs written by the Lead. The evaluator could have logged them itself; each is now a second-hand check and a Missed item.

## When to stop

Done when the row is written and accepted and you hold its id, or its line is appended to the entries file; or, when the write can't reach Router, the row is kept for your handback with the exact error.
