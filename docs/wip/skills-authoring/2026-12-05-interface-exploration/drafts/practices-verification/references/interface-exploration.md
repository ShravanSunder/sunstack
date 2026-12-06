# Exploring an Interface With Generated Actions

This reference owns one observation route: a tool drives a running browser page or terminal program with actions it chooses itself, samples what a user would see after each one, and checks a property on every sample. It covers when that route decides a claim, what must be settled before any run, what you write, the run that makes a green one mean something, and how to read a violation, a replay, a green run and a result someone hands you.

Expected inputs: the claim, its wrong behavior and allowed alternative from step 1, or the request to explore with the expectations that govern the target; your grant; the exploration tool the repository has or the assignment names; or a trace or result you were handed.

Return, at step 2, one of four route results. For a run: each property with the source it comes from, the actions offered, the witness, what the run can reach and the grant that covers it, the pinned inputs and the budget, and what a green run will and won't establish. For a result you were handed: what it supports. For a claim this route doesn't decide: the observation that does, with what you may run of it under your grant and what goes back to your caller. Or the setup gap. The sections from "Before any run" on apply as you reach steps 4 to 7, and what they have you record goes into those steps' returns.

## What this route decides

A scripted journey walks the path its author thought of. Exploration walks orders nobody wrote down: open a row, filter, go back, mark it read, filter again. It decides a claim when the wrong behavior depends on how several of a user's actions combine, and the claim can be said as something true after every action: "the unread count equals the number of unread rows", "the balance shown is the committed balance".

Where one scripted action or a journey that already exists decides the claim, that stays the deciding observation, as steps 2 and 3 have it. "A click on the theme control flips the theme" is decided by one click. Exploration may be added to it as extra sampling, and is then reported apart, as that.

Three more kinds of claim have another owner:

- A domain rule over many inputs is owned by a generated test at the contract's own boundary. A walk over the interface reaches few inputs and shows nothing about the rule beneath it.
- A fault at one moment, such as a lost reply or a crash between two writes, needs something that places the fault. A random walk doesn't show the fault happened where the claim needs it.
- A path a user must be able to complete, such as signing in and landing on the right page, needs its journey. An exploration may never reach that path, and a run that didn't reach it says nothing about it.

For any of these, say which observation decides the claim. Run it when it exists and your grant covers it. A new product test, or a fault only a product test can place, goes back to your caller as the route the claim needs.

When the request is only "explore this" or "see if it holds up", find what the target promises before choosing anything to check: its specification, its documentation, the contract its tests name. Propose a short list of properties from those, each with its source. Where nothing says what must hold, return that question. The tool's built-in checks are not a substitute for an expectation nobody stated.

Exploration is something an assignment asks for or a claim needs. It is never a check every change must pass, unless the repository's own instructions make it one.

## Before any run

A run, a replay and a shrink each take real actions on the target. Before any of them, settle four things, and record them:

- **The grant.** It covers running this tool and writing where the run writes: its trace, its screenshots and its temporary profile, in the task's scratch or the evidence location the assignment names.
- **The run's own state.** The browser profile, or the program's working directory and environment, is made for this run. Never a person's browser profile or session, and never an instance someone already has open.
- **What the target can reach.** Each backend, file path and network destination the page or program can touch, and for each one either that it is disposable or that the assignment allows the effect. The tool uses whatever it finds, a Delete button included, and a page makes requests of its own. A tool's limit on where it may navigate decides where it explores; it is not network isolation.
- **The tool.** The one the repository has or the assignment names. Fetching one is setup, done only where the assignment covers it, into the task's scratch.

When any of these is unknown or unsafe, run nothing and return it as a setup gap. A target that looks disposable and reaches a shared database is not disposable. Building isolation is setup too, and yours only where the assignment covers it.

A target that needs a signed-in user is outside what this reference teaches: nothing here was run against one. Where the project's verification skill already supplies a test identity and says how a tool receives it, use that and nothing else. Otherwise return the gap. Never a person's credentials.

Then pin what a replay depends on: the tool's version, the target's build, the exact specification file, the full command with its options, the fixture's starting state, and the viewport or terminal size. Give each run a time limit and its own trace file. A trace holds whatever was on screen, so it stays in that evidence location. A handback carries a description of what was seen, or an excerpt you have read and found free of secrets, and a command is kept with any secret replaced by the name of where it came from.

## What you write

Four things. The tool's built-in checks are none of them.

- **What is observed.** Two kinds, kept apart. The outcome is what a user can see, read through the interface: text on the screen, a control's state, the address. It is never the application's internals and never a value the specification wrote. The action is which action the tool actually took last, read from the tool's own record of it. An action offered is not an action taken, and an action taken is not its effect seen.
- **Which actions.** The actions a user could take now, each offered only when it is possible: a click only where the control is on screen and nothing covers it. Weight them so that the rare action the claim is about comes up inside the budget.
- **The property.** One named statement, taken from the contract, over the outcome. For an effect that arrives late, say it is seen within a bound, tied to something the interface shows when it is done; don't assert on a frame in between.
- **The witness.** "After a commit, the balance reads 7" passes on a run in which nobody committed. Add a second property that fails unless the commit was taken inside the budget, and, where the claim is about a particular state, unless that state was seen.

Keep the built-in checks that help, and read what each one checks before you lean on it. Bombadil's are examples of why. Its terminal check for a clean exit fails on a nonzero exit code and passes when the program dies by a signal. Its browser check for HTTP errors reads the status of the page's own load and not of the requests the page makes; in one run a page asked for a script its server didn't have, and the check stayed green.

## The known-wrong run

Before a green run counts, see the property fail on the wrong behavior the claim names: against a build or fixture that has that behavior, observed at the same place, with the witness reached. Use one that exists or that the assignment lets you make; step 5 doesn't have you break the product to get one.

Reversing the property and watching it fail shows less: that the tool reports a violation of this specification on this target. It doesn't show that the real property would catch the named defect. Where that is all your grant allows, report it as what it is, and name the missing sensitivity as a gap.

Report either run as made on purpose, in the order the runs happened.

## Reading a violation

1. Keep the original trace and the exact command before anything else, and never write over them. The reproduce command a tool prints may leave arguments out.
2. Read the failing sample: the action taken before it, the outcome before and after, and which property failed.
3. Reset the fixture and replay the trace against the same build, with the same specification and options, to a new trace file. Check that the replay ran to its end and took the same actions on the same controls; a tool that replays raw positions can click something else and report green. Then it is one of five things:
   - the same named violation, with the same actions: it reproduces. Only a replay shows that; a fresh exploration that comes back green is another walk;
   - the same actions and no violation: it did not reproduce, and why is not known yet. Say that, and name what would decide it. Don't supply timing or leftover state as the cause without evidence;
   - a different violation: a second finding. The first is still undecided;
   - the replay stopped because a recorded action could no longer be taken: divergence. The specification or the target changed since the trace was made, and nothing is decided about the product;
   - the replay did not finish: nothing is decided.
4. Shrink a copy, once the original reproduces. Check that the result is shorter and replay it; a shrink that ran out of time returns the best it had, and a shorter trace is not shown to be the shortest.
5. Say which of three things a reproduced violation is before anything is repaired: the product contradicts the contract; the property asks for something the contract doesn't; or the fixture wasn't in the state the run assumed. Step 6 decides where each goes. A product defect goes back with its trace.

The exploration found the defect and doesn't guard against it. A lasting test of it, pinned at the cheapest boundary that owns the behavior, is work for whoever owns the product's tests; say so in the handback.

## A trace against a changed build

"Is it fixed?" arrives with an old trace and often a fresh green run. Being handed them authorizes no run; whether you may replay is your grant's answer, and what follows applies to a replay you make or one already made.

The trace must first have reproduced on the build it came from. Replayed against the new build, unchanged, to a new file:

- the same violation: not fixed;
- the same actions, taken on the same controls, and no violation: this recorded walk no longer fails on this build. That supports the fix for this walk, and for no other;
- divergence: the change altered what the interface offers, and the trace decides nothing. Name the check that would decide it, which is usually the pinned test, and return that;
- a fresh green exploration: another sample. It is neither a reproduction nor evidence of the repair.

## Reading a green run

Say this much and no more: no violation of the named properties was seen, over this many sampled states and actions, on this build, inside this budget, and the witness was reached. Then name what the run did not show.

- Runs take different walks. Three green runs are three samples, and they are not a flake rate.
- An exit status of zero is not a green run. Check that states were sampled, that the run ended at its limit and not at an interruption or a stall, that it ran on the target you pinned, and that the witness was reached. A run that fails any of these is unknown.
- A green exploration stands in for none of these: a generated test of the rule beneath the interface, a test with a placed fault, a required journey, or a judgment of how the page looks.

A specification written for one run is a probe, and step 6 treats it as residue once its evidence is kept. The project's verification skill may adopt one as a lasting journey; that is maintenance work under its own assignment.

## A run, and what each step showed

A scratch terminal program keeps a balance and prints it on commit. Its contract says that committing 7 shows `BALANCE:7`. The specification observes the lines that start with `BALANCE:`, and whether the last action taken was the commit. It offers two actions, `ping` and `commit 7`, weighted twelve to one. Its property says that after a commit the one balance line reads 7, and its witness says a commit is taken within six seconds.

- Against the correct program, three runs passed. The first sample showing a commit was the 21st in one, the 16th in another and the 41st in the third. These three walks differed, and the result did not.
- Against a program built to show 8, the run failed in under two seconds: seven pings, the commit, and `BALANCE:8` on the next sample. This is the known-wrong run, at the same place the property reads.
- Replayed against the wrong program, that trace failed the same way. Replayed against the correct one, the same eight actions passed: for this walk, the result followed the program.
- Shrinking took the eight actions down to one, the commit, after the original reproduced three times out of three, and the shrunk trace failed again when replayed.
- With `ping` taken out of the specification, the replay stopped before its first action, because the specification no longer offered it. Nothing about the program was learned.

## Bombadil's calls

Use the exploration tool the repository has or the assignment names, and its own documentation for its calls. Where that tool is Bombadil, these are the names. Each was run at 0.8.1 in the forms shown, except where the table says read. The tool marks its terminal driver, its shrinking and its many-run mode experimental, and its trace format has changed between releases: check each name against the version in use, and keep that version with every trace.

| | Browser page | Terminal program |
| --- | --- | --- |
| Explore | `bombadil browser test --headless --time-limit <t> --exit-on-violation --output-path <trace> <url> <spec>` | `bombadil terminal test --specification <spec> --time-limit <t> --exit-on-violation --output-path <trace> -- <program>` |
| Replay | `bombadil browser test --headless --reproduce <trace> --output-path <new trace> <url> <spec>`, with the original's other options. It takes no time limit, so bound it yourself | `bombadil terminal test --specification <spec> --reproduce <trace> --output-path <new trace> -- <program>`, with the original's other options |
| Shrink | `bombadil browser shrink --headless --trace <trace> --property <name> --output-path <smaller> <url> <spec>` | `bombadil terminal shrink --trace <trace> --property <name> --specification <spec> --output-path <smaller> -- <program>` |
| Read a trace | `bombadil trace --json <trace>`; `--screenshots <dir>` writes the pictures into a directory you name | `bombadil trace --json --screen <trace>` |
| Size | `--width`, `--height` | `--columns`, `--rows` |
| The outcome | `extract((state) => ...)` from `@antithesishq/bombadil/browser`, over `state.document` and `state.window` | `extract((state) => ...)` from `@antithesishq/bombadil/terminal`, over `state.grid` |
| The action taken | `state.lastAction` inside an `extract` | the same |
| Which actions | `actions(() => [...])` and `weighted([[n, generator], ...])`; a click is `{ Click: { fingerprint: getFingerprint(element), point } }` | `weighted([[n, { TypeText: { Regexp: "..." } }], ...])` |
| The property and the witness | `always(...)`, `next(...)` and `eventually(...).within(n, "seconds")` from `@antithesishq/bombadil`, each exported by name | `always(...)` and `eventually(...).within(n, "seconds")`, on the same terms |
| Built-in checks | exported from `@antithesishq/bombadil/browser/defaults`. A specification of your own includes only the ones it exports again | exported from `@antithesishq/bombadil/terminal/defaults`, on the same terms |
| Exit status | 2 when a property was violated. 1 for an error of any kind, a diverged replay and a stalled run among them: read the message. 0 otherwise, which is not yet a green run. From `shrink`, 0 means a trace was written | the same |

There is no seed to pass. A failure is brought back from its trace.

## When to stop

Stop at the one of these that happened, and return it as that:

- **A green run:** the property names its source; the witness was reached; the property failed on the known-wrong behavior, or that sensitivity is named as a gap; the run's trace, command and tool version are kept; and the result is stated with its counts and with what it did not show.
- **A violation:** the original trace is kept; a replay has placed it among the five results; and one that reproduced is named as the product's, the property's or the fixture's.
- **Unknown:** a run or replay that did not finish, diverged or did not reproduce, returned with what was seen and what would decide it.
- **Another route or a setup gap:** the observation that decides the claim, or the thing that was unknown or unsafe before a run, named.
