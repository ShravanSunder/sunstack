# Arrange decisions on HTML and Demistify pages

This reference owns how decisions are arranged on a typed design `decisions.html` page or a standalone HTML choice and review page. It defines placement, comparison structure, option layout, linking, and honest decision state. It does not invent markup: hand the returned arrangement contract to `presentation-html` to bind the vendored Demistify guide (`typed-design.md`, `typed-design-initiative.md`, `choices-and-comments.md`, `comparisons.md`), confirm every element and attribute, and run the static check and nudges.

Expected inputs: the framed decision brief or typed decision records, current-model picture and option deltas, dependent design pages, and whether the page is a typed `decisions.html` page or a standalone choice page.

Return: the page arrangement contract (each decision's placement and record-body contents, comparison topic keys and layout, option summaries and details, cross-page links, and honest decision state) ready for `presentation-html`.

## Inspect first

Before arranging any decision on a page, inspect:

1. **Page kind:** typed `decisions.html` (initiative-level or standalone project) versus a standalone non-design choice or review page.
2. **Decision state:** open owner choice (`owner-open`), agent decision awaiting review (`agent-decided`), owner-decided (`owner-decided`), or superseded; or an open discussion that does not yet have two credible options.
3. **Shared picture and option deltas:** the current-model diagram or figure, the corresponding comparison topics across options, and any per-option detail that belongs in `details`.
4. **Dependent pages:** which design pages or overviews rely on the decision and must link to its placement instead of copying it.

Until at least two credible options exist with real consequences, keep an open question in ordinary prose with Comments. Do not manufacture a choice control to fill a gap.

## Typed design decisions (`decisions.html`)

Every decision in a typed design lives once on its top-level decisions page: the initiative's `decisions.html` (under its existing qualified ID such as `initiative/D1` or `billing/D7`) or a standalone project's `decisions.html` (under its local ID such as `D2`). Never renumber a decision ID when placing it, and never duplicate its choice control on a design page.

Arrange `decisions.html` in this structure:

1. **Declare reachable destination sections once, kept empty.** Declare `<ex-section>` elements with `holds` for every state reachable on the page: `needs-owner`, `decided-by-agent`, and `settled` (plus `assumed` if the page places assumptions). Leave each `<ex-section>` empty; the runtime moves each item into the section matching its record state.
2. **Place each decision in one sibling `<ex-section-item record="ID">`.** Put choices, rulings, and assumptions beside the empty `<ex-section>` declarations, never inside them.
3. **Place shared explanation and pictures inside `<template data-record-body>`.** For a choice, put one `<ex-choice>` inside `<ex-section-item record="ID">`, and put the shared current-model picture, concise problem framing, and `<ex-compare>` inside one `<template data-record-body>` placed **directly inside `<ex-choice>` beside its `<ex-option>` children**. The runtime reads `template[data-record-body]` only there and moves it along with the choice when its state changes. Never put the choice's explanation or comparison in a separate sibling `<section>` outside `<ex-section-item>`, because moving the item into `For you to decide` or `You decided` orphans that sibling section.
4. **Give each option a compact summary and optional details.** Inside `<ex-choice>`, pair each `<ex-option data-option="...">` with a `<template slot="summary">` holding a short Markdown summary. Add `<template slot="details">` with HTML (or an `ex-markdown` block) only when it carries material beyond the summary, such as a per-option diagram or migration detail. Keep every option and its summary after the choice is settled so readers can see what was not chosen.
5. **Link from dependent design pages instead of copying.** On Requirements, Specification, Program Design, and Verification Design pages, explain why the decision matters to that section, link directly to `decisions.html#D#` (or the qualified anchor), and optionally place an empty `<span data-design-status="D#"></span>` beside the paragraph to render a linked status chip. Never put a second `<ex-section-item>` or `<ex-choice>` for that decision on a design page.
6. **Keep rulings and assumptions direct.** Inside an `<ex-section-item>` for a ruling or assumption, place concise explanatory prose or a supporting diagram directly inside the item.

## Standalone choice and review pages

When a page outside a typed design asks the owner to decide or review a proposal:

1. **Lead with the answer or proposal, then the current-model picture, then the comparison, then the choice.** Draw the current model before the options (`M001`). Put prose at Reading width; widen to Canvas only for wide comparisons or diagrams.
2. **Align corresponding topics in `<ex-compare>`.** Give each shared topic one consistent key across options so rows align; an omitted topic stays visibly omitted. Use columns for two or three concise options, tabs when each option needs full reading width, and pair selection for larger sets. When each option changes the current picture, include a `picture` topic row so the option pictures line up. If options do not share topics, keep them in separate flow instead of forcing a misaligned table.
3. **Use one native choice control per bounded question.** Name what the reader is answering and whether selections are exclusive (single choice) or independent (multiple choice). Keep selection separate from opening Details, following links, or commenting. Prefer the native sidebar for supporting extras so the question stays in view; use inline disclosure only when expanding beneath one option fits better.
4. **Use default Comments as the single feedback handoff.** Keep the guide's built-in Comments panel and Copy/Export flow as the sole feedback and current-answer handoff. Do not build a custom copy strip, page-owned response store, or second comments editor. Remember that local selections and comments remain transient reader state until explicitly handed back to an agent.

## Honest decision state (both page kinds)

Keep four states distinct:

- **Recommended:** a recommendation from an agent, never preselected as the reader's answer.
- **Visible pair or preview:** which options a comparison displays initially, never an accepted choice.
- **Selected locally:** the reader's current click in the browser before explicit handback, never recorded authority.
- **Owner-decided:** a recorded choice backed by owner words or explicit owner approval.

On standalone pages, label proposals explicitly as **Proposed**, open decisions as **Not decided**, and unrun observations as **Unverified** or **Not executed**. Use a card's `pick` marker only when a supplied owner decision already names that option as chosen.

## Good and bad

- **Good (typed):** `decisions.html` declares empty `needs-owner`, `decided-by-agent`, and `settled` sections, places `<ex-section-item record="D5"><ex-choice><template data-record-body>` holding the current-model diagram and `<ex-compare>`, gives each option a compact `summary` with nothing preselected, and `program-design.html` links to `decisions.html#D5` with `<span data-design-status="D5"></span>`.
- **Bad (typed):** `program-design.html` renders `<ex-choice>` inline, or `decisions.html` puts the diagram and `<ex-compare>` in a sibling `<section>` outside `<ex-section-item>` so the choice moves away from its explanation when rendered.
- **Good (standalone):** Opening answer, current-model diagram, aligned `<ex-compare>`, native `<ex-choice>` with no option preselected, optional details in the sidebar, and default Comments handoff.
- **Bad (standalone):** Preselecting the recommended option, putting a bare option menu with no picture of today, bundling unrelated questions into one choice, or adding a custom "Copy answer" toolbar beside Comments.

## Stop

Done when every decision is placed once with honest state, every choice carries its current-model picture and aligned tradeoffs inside the right container (`<template data-record-body>` on typed pages, preceding its choice on standalone pages), nothing is preselected, dependent pages link instead of copying, and the contract is handed to `presentation-html` for Demistify binding, markup verification, static check, and nudges.
