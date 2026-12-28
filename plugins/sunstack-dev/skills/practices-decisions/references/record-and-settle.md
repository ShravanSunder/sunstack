# Record, rank, and settle design decisions

This reference owns how typed design decisions, rulings, and assumptions are recorded with honest authority, checked for sentence support, ranked for owner attention, and settled or superseded. It is the single authority for decision recording across `design-documents.md` and design phases; `../../demistify-explainer/references/typed-design.md` and `typed-design-initiative.md` own the TypeScript helper and CLI syntax.

Expected inputs: the design records and prose under review or authorship, cited owner messages or contracts (plus any owner-message export), and any owner review handback or supersession request.

Return: each design item's kind, authority, and weight; every sentence-support nudge and item nudge label (`ok` or applicable labels); the priority ranking and promoted owner asks; and the exact settlement, owner-review, or supersession edit.

## Inspect first

Before recording, auditing, or settling any design item, inspect:

1. **Every sentence settling meaning** in the authored records or prose (thresholds, defaults, unnamed parts, absolutes, paraphrases beside quotes, settled labels, stand-ins).
2. **The actual cited source** (owner message row, selection record, contract path and anchor), never an agent-written plan, review, or another page.
3. **Dependent records and sections** (`governedBy`, `reliesOn`, and prose links) that must reconcile when a decision settles or is superseded.

An agent's words are not the owner's words, and the moment to name whose they are is the moment you write them.

## Terms, authority, and weight

- **Design item:** one choice (`D<n>`), ruling (`D<n>`), or assumption (`A<n>`) record the design relies on. IDs are unique across the design and never renumbered.
- **Decision:** a call where a capable reader of the same sources could have decided differently and still claimed to follow them. It is recorded as a **choice** when the decider weighed credible alternatives (kept as the choice's options) or needs the owner to weigh them, and as a **ruling** when there were none to weigh (an owner directive, an existing contract, or one credible option).
- **Assumption:** something the design treats as true that nobody checked or authorized for this design, and that a record or section depends on. A stand-in or unverified environment fact the design relies on is an assumption; a seam chosen where a capable reader could choose differently is a decision. An assumption carries no authority label; it stays `open` until confirmed or refuted with a resolution linking the evidence and excerpt. An open assumption holds acceptance of work that relies on it.

### Authority

| State | Source kind | Required evidence |
| --- | --- | --- |
| `owner-open` | none (choice only) | Question, at least two credible options, `recommended` (`'none'` or `{ option, by }`). |
| `owner-decided` | `owner-words` | Owner's own words quoted verbatim and contiguously (characters untouched; omissions outside the quote) with where they were said, plus `decidedOn` (`YYYY-MM-DD`); choices also carry `chosen` and `decision`. |
| `owner-decided` | `owner-accepted` | Wording an agent wrote that the owner explicitly selected, approved, or said yes to, quoted verbatim with where it was written and where it was accepted, plus `decidedOn`; choices also carry `chosen` and `decision`. |
| `agent-decided` | `contract` | Existing contract or demonstrated constraint with path/anchor and excerpt, plus `by: { alias, role }`, `weight`, `rationale`, `decidedOn`. |
| `agent-decided` | `author` | Agent's own call inside its authority, with `by: { alias, role }`, `weight`, `rationale` (1 to 2 plain sentences), `decidedOn`. |

Rules that never bend:

- Authority is named from its actual source, never inferred from a plan, review, or another page an agent wrote. When authority cannot be shown, record an open choice if credible options exist, otherwise an open assumption with the question in prose.
- Agent-written wording that the owner accepted is always `owner-accepted`, never `owner-words`, even when the selection appears inside an owner message export.
- Any reading that goes beyond quoted or accepted words is recorded as a separate open assumption citing the item whose words it interprets.
- A helper does not write design records: the Lead records an adopted helper decision with the helper in `by` (`lead`, `implementer` for the Builder, `verifier`, `reviewer`, or `advisor`; operators record none) and a rationale stating adoption from the helper's handback.
- A decision that changes another design kind's meaning is never recorded by an agent; return that kind's gap token instead.

### Weight

- **`design`:** changes what the system does, stores, or exposes, or its structure (ownership, boundaries, contracts, or a new dependency). Size is not weight: a one-line change that drops a retry is `design`. Agent `design` decisions from `author` appear to the owner as not yet reviewed by them.
- **`process`:** changes only how work is carried out.
- **`minor`:** changes neither design nor process.

An assumption takes the weight of what rests on it; if a need or rule relies on it, use `design`.

## Write the item with the statement

Stop and write a design item in the same edit whenever a sentence carries:

- a number (threshold, count, limit, or retention);
- a default ("exports run nightly");
- a name given to a part the sources never named;
- "always" or "never";
- a paraphrase beside a quote;
- a "settled", "decided", or "confirmed" label;
- a seam or stand-in ("payment is proven against a mocked provider").

Write the list of design items in records only; the rendered list is generated by the library, never hand-written. Prose that names an item links to it and says why it matters there, never restating what the item says.

## Audit with nudge labels

Self-checks and reviews assign each item every applicable label below, or `ok` alone. Every label is a nudge naming what was seen and where else to read; it adds no gate on its own.

| Label | What it saw | Where else to read |
| --- | --- | --- |
| `ok` | no other label applies | none |
| `no source` | an `owner-words`, `owner-accepted`, or `contract` item without its source | where the words were said or written, or the contract's location |
| `no quote` | an `owner-words` or `owner-accepted` item without a non-empty quoted span | the cited source, for the exact span |
| `quote not found` | the quoted span does not occur in the cited row | the cited row, then nearby rows |
| `owner-words span is agent text` | the span sits in option wording or a pasted reply | the row's structure; consider `owner-accepted` |
| `acceptance not found` | `owner-accepted` wording found, but no acceptance of it | the cited selection record or later acceptance messages |
| `quote not checked` | an `owner-words` or `owner-accepted` item with no owner-message export supplied | the item's source |
| `author's call on owned meaning` | an agent's `author` decision settles meaning the owner or another kind owns | the phase's `decision-needed` route |
| `unsupported claim` | a sentence settles meaning and its source does not support all of it | the cited source, or the nearest one that could |

## Rank, then promote

Rank each agent decision and open assumption on three questions, highest first:

1. **Whose meaning does it settle?** Meaning owned by the owner or an upstream kind ranks above meaning this phase owns.
2. **How hard is it to undo?** Stored data, a public contract, or ownership ranks above an internal default. An agent `design` decision from `author` starts high here.
3. **How much rests on it?** More dependent records or sections rank higher.

A product-meaning default with one dependent ranks above an internal default with many. Weight controls what the owner is shown; rank controls what you bring to the owner now. Promote high-ranked items needing the owner through `../SKILL.md` one decision at a time; leave the rest recorded.

## Settle, approve, review, or supersede

1. **Owner answers an open choice:** apply the owner's copied review with the Demistify CLI (`demistify initiative answer` or `demistify design answer`, previewing without `--write` first, then running with `--write`). Record `chosen`, one sentence in `decision`, `decidedOn`, and `owner-words` (when owner comments give their words) or `owner-accepted` (bare option selection). Keep every rejected option and its summary intact. Reconcile governed records, explanations, diagrams, and planned checks.
2. **Scaffold a new decision or assumption:** use `demistify initiative add` or `demistify design add` (preview first, then `--write`) to mint the next ID, append the record, and place its `<ex-section-item>`.
3. **Owner approves an agent's decision:** keep the same record ID and answer; replace its authority with `owner-decided` and `sourceKind: 'owner-accepted'`, citing and quoting the approval. Nothing short of explicit approval makes an agent decision owner-decided.
4. **Owner reviews an agent decision without taking ownership:** add `ownerReview: { reviewedOn, href }` inside `agent-decided` only when local evidence shows the owner reviewed that decision.
5. **Owner overturns a settled decision:** write a new settled decision record with `supersedes: '<old-id>'`. Settle an open choice before using it to supersede an existing decision. Keep the superseded record for history, move active `governedBy` links to the replacement, and reconcile dependent sections and checks. Only an owner decision can supersede an owner decision.

## Good and bad

- **Good (quote vs inference):** Owner quote `"i meant initiative is orthogonal"` recorded as its own `owner-words` ruling citing the exact row; the agent's inference ("an initiative has a goal and a done-when") recorded separately as an open `design` assumption citing that ruling and ranked first for owner promotion.
- **Good (selected option + owner text + reading):** Decided choice `D4` keeps every offered option and records `owner-decided` with `sourceKind: 'owner-accepted'` quoting the option text the owner picked; the owner's own words later in the same message become a separate `owner-words` item; the author's reading of `D4` becomes a separate open `design` assumption `A7` citing `D4` in its `sources`, with dependent rules listing `A7` in `reliesOn`.
- **Bad:** Appending the agent's inference right beside the owner's quote in prose with no item, labelling selected option text as `owner-words`, or deleting rejected options after the owner picks one.

## Stop

Done when every relied-on decision and assumption has its honest record, authority, and weight, sentence-support and item nudge labels are returned, high-ranked owner items are promoted via `../SKILL.md`, and any settlement or supersession edit preserves rejected options and reconciles dependent records.
