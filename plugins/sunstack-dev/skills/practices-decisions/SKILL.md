---
name: practices-decisions
description: "Use when framing an owner decision brief, sorting one-way vs two-way doors, comparing alternatives to decide, or arranging and settling decisions on a page. Not for past rationale (practices-why)."
---

# Practices: Decisions

A decision is settled only when someone with authority chooses between concrete consequences on a shared picture.

Surface rendering stays with `presentation-webui`, `presentation-tui`, and `presentation-html`. Historical rationale stays with `practices-why`.

## Route

### 1. Check authority and the door

Use a decision brief when a skill or session needs the owner to decide something about design: domain boundaries, storage boundaries (what is stored, where, who owns it, and what it means), architecture, contracts between parts, product behavior, the shape of the design itself (how it decomposes and which abstractions carry weight), or a correction that would change any of them. Use it too for a proposal to split one deliverable into several PRs, or to change an agreed PR shape. Procedure (sequencing, grouping and order inside an agreed PR shape, agent or model choice, review rounds, work home) is decided and recorded, never briefed.

When the owner asked you directly, answer the owner here, even as a helper; answering grants no wider scope, implementation or merge authority.

For a decision you raise yourself, check authority first. A choice on a line the owner owns, or outside your assignment's authority, goes up the chain even if it can be undone. Inside your authority, a two-way door is yours: make it, record it and its reason in the trace, and keep going. A one-way door goes up the chain.

Send the full brief up the chain, including for `decision-needed`. The Lead briefs the owner. An agent-commissioned helper briefs its commissioner. An owner-assigned helper checks the commission and the work's thread, then briefs whoever leads that work. An Advisor may also speak to the owner directly at any time. Any other such helper briefs the owner and gives the reason only when neither source names one, or when the delivery receipt says `rejected` or `notSubmitted` and no next action it names can deliver the brief. A denied or unfinished lookup isn't an absent Lead: follow the access or discovery path. A held, queued, delivered-without-a-reply or uncertain message is pending: keep the brief in the work's record, reconcile the delivery, hold the work that depends on it and continue the rest. A commissioner passes the brief on with its options and recommendation intact, or settles it only within its own authority; only the owner decides an owner decision.

A PR-shape decision goes to the owner: at plan review for a first plan, and through the plan update's owner stop during delivery. While the owner is away, the decision stays pending in the work's record, and work that doesn't depend on it continues.

Completion: the authority boundary, door class, and recipient are concrete, or an in-authority two-way door is decided and recorded in the trace without escalating. A decided two-way door skips steps 2 and 3; go to step 4 only when recording a typed design item.

### 2. Frame the decision

Skip step 2 when step 1 settled a reversible two-way door, or when the task only arranges an already-framed or settled record on a page (go to step 3) or audits and settles existing records (go to step 4).

IF the door is one-way or owner-reserved, or you are comparing alternatives for an owner brief, MUST load `../principle-name-the-tradeoffs/SKILL.md` and return each option (including doing nothing when credible) with its concrete gains, concrete costs, who pays each cost, the load-bearing assumption that would flip the choice, its cheapest falsifier, and the revisit signal for your recommendation.

Return one brief per decision, in this order:

1. **The decision in one sentence**, in the owner's words where possible.
2. **Why it is genuinely open**: the evidence and standing owner instructions you checked, and why none of them settles it.
3. **The current model, drawn.** Use `presentation-tui`, `presentation-webui`, or `presentation-html` for the target surface and draw what exists today: the parts, who owns what, and the path that matters.<!-- M001 -->
4. **Two or three concrete options, each drawn as a change to that picture**, with what it gains, what it costs, and who bears the cost.
5. **Where the agents stand**: for each agent that weighed in (Lead, Advisor, reviewers), its position, where it agrees and disagrees with the others, and why.
6. **Your recommendation and why**, with the cheapest falsifier and the signal that would reopen it.
7. **What happens if the owner defers**: what stays blocked and what continues.

Good briefs let owners decide quickly: one picture of today, one picture per option, aligned consequences, and a clear recommendation kept separate from acceptance. Bad briefs are option menus with a preselected answer, bare requests to confirm a choice already made, several unrelated decisions bundled into one prompt, or internal jargon the owner has not used.

Two rationalizations fail here:

- "It's unreleased, so we can just pick one and change it later." Reversibility never grants authority over an owner-controlled boundary or a one-way door.
- "The options are clear in text, so no picture is needed." Without a shared picture of today, the owner cannot see where each option changes ownership, state, or failure.

Completion: every part of the seven-part brief is filled from inspected sources so the owner can decide without opening another file.

### 3. Arrange on the target surface

Keep the brief and decision state honest across every surface:

- **Chat or terminal:** render through `presentation-webui` or `presentation-tui`. A question tool may ask only the owner for the final pick of an owner decision, and only after the full brief is on the owner's screen. Ask once. Later updates point back to the open brief in one line instead of asking again.
- **HTML or Demistify page:** IF presenting decisions on an HTML or Demistify page (a typed decisions page or standalone choice page), load `references/html-decisions.md` and return the page arrangement contract (record-body contents, comparison keys, option summaries and details, links, and honest decision state). When `presentation-html` is the caller, return that arrangement contract and stop; otherwise load `../presentation-html/SKILL.md` with that contract to bind Demistify, verify markup ground truth, and run the static check and nudges, and return the written page path, check result, and nudge calls.

Completion: the brief or decision page matches its surface contract, nothing is preselected as the owner's choice, and any HTML decision page passed `presentation-html`'s binding, static check, and nudge route.

### 4. Record, rank, and settle

IF recording typed design decisions or auditing authority, assumptions, or owner answers, load `references/record-and-settle.md` and return each record's authority, weight, sentence-support check, ranking, promoted owner asks, and settlement or supersession edit.

Completion: every relied-on decision or assumption carries its honest record, authority, and state, with rejected options kept intact on settled choices.

## What the owner's words cover

- **A remark counts for its situation** and ends with it. It becomes a rule only when the owner calls it one.
- **A permission counts for what it names** until the owner takes it back. Don't ask again for it, and don't stretch it to something else.
- **What can't be undone needs words that name it.** "Finish it", "carry on" or "everything is green" releases, deploys and deletes nothing. The excuse this blocks: "they said to finish it, and the release is the only step left." Ask for that one step, and go on with the rest.
- **A new standing limit, or a new reason to refuse work from now on, needs the owner's yes.** Stopping one thing for a present cause doesn't; it ends with its cause.

"Skip the long tests today" covers today. "You may publish once it's checked" covers every checked publication until it is withdrawn, and no deletion. "They liked the short version" is no limit on the length of the next text. When you can't tell whether the owner means this once or always, take it as this once, and ask when the next case comes.

Return what the words cover here, and what they don't.

## Completion boundary

Not done while:

- a remark about one situation was written down or applied as a rule, or the owner was asked again for something they had allowed;
- authority or door class was skipped, or a one-way door or owner-controlled choice was settled silently;
- an escalation, other than an Advisor's, bypassed the commissioner or whoever leads the work without a verified `rejected` or `notSubmitted` receipt or nobody leading it;
- a brief lacks the drawn current model before its options, omits concrete costs and payers, bundles unrelated decisions, or preselects an answer;
- an HTML decision page bypassed `references/html-decisions.md` or `presentation-html`'s binding, static check, and nudges;
- a question tool fired before the full brief was on the owner's screen, or asked a second time instead of pointing back to the open brief;
- a settled choice dropped its rejected options, or agent wording was labelled `owner-words`.
