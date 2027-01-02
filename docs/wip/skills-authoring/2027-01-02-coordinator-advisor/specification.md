# Specification

## The order of work

Home: one shared page, `sunstack-dev/shared-references/work-order.md`. Everybody who orders work reads it there.

- **O1 Order.** What comes next is a judgement from five questions, in this order: what is broken for people now, what others need before they can go on, what makes the real thing usable sooner, what is nearly finished, and what else can start.
- **O2 Start.** Work that builds on unfinished work starts now, on top of it.
- **O3 Wait.** A piece waits only while it cannot be begun: a decision only the owner can take (then only the part that needs it), something it uses that exists in no form, or another side that has to be live first (then only going live waits).
- **O4 Look it up.** Whether two pieces touch is looked up in what they change and use, and looked up again after one of them lands or changes its scope.
- **O5 Touching.** Two pieces that touch both go on: who changes the shared part is agreed first, and whoever lands second takes the other's change in and checks again.
- **O6 At landing.** A number, slot or name that only one piece can hold is given when the piece lands.
- **O7 Land and go on.** A finished piece never waits for an unfinished one it doesn't touch, and what a landing makes possible starts in the same turn.
- **O8 Not on top.** Nothing is stacked on a part that is on hold or may be thrown away.
- **O9 Holds.** A hold names its cause, is looked at again when the cause can have changed, ends with it, and is taken back by whoever asked for it; advice is not a hold.
- **O10 No new permission.** The order of work says when to begin, and never allows landing, releasing or deleting that wasn't allowed already.
- **O11 Milestones.** Milestones and project numbers say what the owner wants first; neither holds design, planning, building or review of a piece that can be begun.

## The roles

- **R1 Optional.** A project with the owner and one Lead is complete: its Lead orders the work by O1 to O10, and its skill names a Coordinator in one condition only, which loads one page.
- **R2 Any commissioner.** A Lead confirms who started it and what its job is, whoever that was; a helper cannot start one.
- **R3 No Advisor needed.** A Coordinator's work is complete without an Advisor.

## The Coordinator

- **C1 Real state.** Before ordering or claiming anything it looks at the owner's last words on it, the design, the main branch, unfinished branches and what runs.
- **C2 Kind of work.** It names the kind of work before it starts it, because each kind has its own person and its own end.
- **C3 Leads.** A Lead has one subject or one outcome and keeps it; an idle Lead is not spare capacity.
- **C4 Started and ended.** A Lead has started when it has answered and said its task back from the owner's words, the design and what exists; it has ended when the result is live and everything left over has a new home.
- **C5 Moving.** Progress is the last real change, never a status word.
- **C6 Landing.** Before landing it looks at the change itself and at the real thing in use, not only at receipts.
- **C7 Place.** Work goes where the owner needs to see it, then where its access and devices are, then where there is room; work that builds on each other stays in one place and is shared the same day.
- **C8 Repository rules.** It reads each repository's rules from its main branch when it gives out work and again when it lands it.
- **C9 Owner.** The owner gets designs, choices that can't be undone and broken mental models, each with a proposal; before they leave they get, first, the few things only they can do.
- **C10 List.** Its list holds work only.
- **C11 Timers.** A timer exists only while there is something to wait for.

## The Advisor

- **A1 Early.** It compares what the owner meant with what is planned, and with what is delivered, as early as each exists.
- **A2 Both places.** Each difference shows the owner's words or the design and the place that differs, both opened by the Advisor.
- **A3 Reality.** It judges by what happened in the work, never by a status list.
- **A4 Advice.** Its advice says what it saw, where, what it costs and what it would do, and that it is advice; it gives no orders, sets no limits, makes no rules, holds no work and watches nothing somebody else answers for.
- **A5 Cause.** For a failure that repeats it finds the condition behind it and proposes the smallest change that removes it, often a script or check that the owner of that part builds.
- **A6 Taken back.** When the reason for its advice is gone, it takes the advice back.
- **A7 Who hears it.** Whoever orders the work hears it first; the owner hears it when something goes against what they meant and isn't being repaired.

## The owner's words

- **W1 Scope.** What the owner says about one situation counts for that situation; it becomes a rule only when the owner calls it one.
- **W2 Permission.** A permission counts for what it names until the owner takes it back, without asking again.
- **W3 New limits.** A new limit, hold or reason to refuse needs the owner's yes.

Home: `practices-decisions`.

## Each rule in two other cases

| Rule | Holds here | Rejects, without naming it |
| --- | --- | --- |
| O1 | A shop whose checkout fails while a redesign is half done: the checkout first, the redesign goes on beside it | "This one feels more important, so the other waits" |
| O2, O8 | A mobile screen starts on the unmerged branch that adds its field | Starting it on a trial branch nobody has decided to keep |
| O3 | An app waits to go live until the server understands its new message; it is built meanwhile | Waiting until last month's report is written |
| O4, O5 | Two people change the same price module: one owns the function's shape, both go on | "They sound related, so one after the other" |
| O6 | A database change gets its number when it is merged | Two branches that both reserve the next invoice template id |
| O7 | A finished help page goes out while the search rewrite is open | "Everything goes out together on Friday", with no reason |
| O9 | "No large imports until the disk is enlarged", lifted the hour it is enlarged | A freeze from last quarter that everybody still follows |
| O10 | A release that is next in the order still waits for the permission | "It unblocks three others, so I deleted the old backup" |
| O11 | A book publisher starts the index of volume 2 while volume 1 is printed | "That belongs to phase two" |
| R1, R2 | A library with one maintainer and one agent | A Lead that refuses to begin because no Coordinator sent it |
| C1, C5 | Taking over a stalled website | "The list says done"; a green "running" badge |
| C2, C3, C4 | A data team with an urgent fix and a redesign | The designer repairs the database because that chat is open; "launched" taken as started |
| C6 | A tax form looked at with a real customer's numbers | "All checks are green" |
| C7, C8 | Two laptops, one with the phone attached | Following a year-old copy of the release steps |
| C9, C10, C11 | A craftsman's order book | A list of forty rules beside three jobs; a reminder for a job that is done |
| A1, A2, A3 | Payroll rounding compared with what the accountant said | "The board says it matches" |
| A4, A6, A7 | A small library: "I would test the upgrade first, because two users run the old version" | "Nobody merges until I have looked" |
| A5 | Five support tickets with one unclear button behind them | A template everybody has to fill in |
| W1, W2, W3 | "Skip the long tests today" in any project | "They liked the short version, so nothing may be longer than 100 words" |

Each rule passes both.

## What goes out

| Today | In its place |
| --- | --- |
| No build, plan or design in a later milestone or higher project number while an earlier one is open | O2, O3, O11 |
| One active writer per shared area, conflicting work held | O4, O5 |
| An outside review of the milestone map before planning, and the map review in the Reviewer's skill | The owner decides changes to the milestones; gaps in the map are listed and hold nothing |
| "The owner repeats a correction a third time: fresh chat or a check" in two role skills | A5: the cause is looked for and a change proposed |
| A Lead gets only a role and a list of files | C4: a normal message with what, why, the owner's words and where things are |
| A builder refuses work that isn't in the current milestone | It still refuses work without a deliverable, brief and plan |
