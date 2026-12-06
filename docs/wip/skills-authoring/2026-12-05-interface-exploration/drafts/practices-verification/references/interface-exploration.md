# Exploring an Interface With Generated Actions

This reference owns one observation route: a tool drives a running browser page or terminal program with actions it chooses itself, samples what a user would see after each one, and checks a property on every sample. It covers when that route fits, what you write for it, the run that makes a green one mean something, and how to read a violation, a replay and a green run.

Expected inputs: the claim, its wrong behavior and allowed alternative from step 1; your grant; and the exploration tool the repository has or the assignment names.

Return, at step 2: the property and the source it comes from, the actions offered, the witness, the pinned target and budget, and what a green run will and won't establish; or the route that owns the claim instead; or the setup gap, when no tool is available under your grant. The sections on running and reading apply as you reach steps 4 to 7, and what they have you record goes into those steps' returns.

## What this route can show

A scripted journey walks the path its author thought of. Exploration walks orders nobody wrote down: toggle, search, go back, toggle again. It fits when the risk is how a user's actions combine on the real interface, and the claim can be said as something true after every action: "the balance shown is the committed balance", "a click on the theme control flips the theme".

Three kinds of claim have another owner, and for each of them this route is the wrong one:

- A domain rule over many inputs is owned by a generated test at the contract's own boundary. A walk over the interface reaches few inputs and shows nothing about the rule beneath it.
- A fault at one moment, such as a lost reply or a crash between two writes, needs something that places the fault. A random walk doesn't show that the fault happened where the claim needs it.
- A path a user must be able to complete, such as signing in and landing on the right page, needs its journey. An exploration may never reach that path, and a run that didn't reach it says nothing about it.

Exploration is something an assignment asks for or a claim needs. It is never a check every change must pass, unless the repository's own instructions make it one.

## Before the run

- Run against a disposable instance: one you started for this run or one the assignment names, with its own data and nothing signed in as a person. The tool uses whatever it finds, a Delete button included. Never point it at a shared or production target, or at a person's browser profile.
- A tool's limit on where it may navigate decides where it explores. It is not network isolation. Where the target can reach something real, cut that off yourself.
- Use the tool the repository has or the assignment names. Fetching one is setup: do it only where the assignment covers it, into the task's scratch, and otherwise return the gap.
- Pin what a replay depends on: the tool's version, the target's build, the fixture's starting state, and the viewport or terminal size.
- Give each run a time limit and its own trace file, and keep the exact command. A trace holds whatever was on screen, so it stays in the evidence location and only excerpts go into a report.

## What you write

Four things. The tool's built-in checks are none of them.

- **What is observed.** What a user can see, read through the interface: text on the screen, a control's state, the address. Never the application's internals, and nothing the specification sets itself.
- **Which actions.** The actions a user could take now, each offered only when it is possible: a click only where the control is on screen and nothing covers it. Weight them so that the rare action the claim is about comes up inside the budget.
- **The property.** One named statement, taken from the contract, over what is observed. For an effect that arrives late, say it is seen within a bound, tied to something the interface shows when it is done; don't assert on a frame in between.
- **The witness.** "After a commit, the balance reads 7" passes on a run in which nobody committed. Add a second property that fails unless the commit was seen inside the budget.

Keep the built-in checks that help, and read what each one checks before you lean on it. Bombadil's are examples of why. Its terminal check for a clean exit fails on a nonzero exit code and passes when the program dies by a signal. Its browser check for HTTP errors reads the status of the page's own load and not of the requests the page makes; in one run a page asked for a script its server didn't have, and the check stayed green.

## The red run

Before a green run counts, make the property fail once on purpose: against a build or fixture with the wrong behavior, or with the property reversed. A property that has never failed on this target, through this tool, has shown nothing yet. Report that run as a sensitivity check made on purpose, in the order the runs happened, as step 5 has you report any deliberate break.

## Reading a violation

1. Keep the original trace and the exact command before anything else. The reproduce command a tool prints may leave arguments out.
2. Read the failing sample: the action before it, what was observed before and after, and which property failed.
3. Replay the trace against the same target, unchanged. Three results are possible, and they mean different things:
   - the same violation: it reproduces. Only a replay shows that; a fresh exploration that comes back green is another walk;
   - no violation: the first run depended on something the trace doesn't hold, such as timing or state left over. That is a finding about the target or the fixture, and it is not a pass;
   - the replay stops because a recorded action can no longer be taken: the specification or the target changed since the trace was made. That is divergence, and it decides nothing about the product.
4. Shrink a copy, once the original reproduces. A shrunk trace is shorter, and it is not shown to be the shortest.
5. Say which of three things the violation is before anything is repaired: the product contradicts the contract; the property asks for something the contract doesn't; or the fixture wasn't in the state the run assumed. Step 6 decides where each goes. A product defect goes back with its trace.

The exploration found the defect and doesn't guard against it. A lasting test of it, pinned at the cheapest boundary that owns the behavior, is work for whoever owns the product's tests; say so in the handback.

## Reading a green run

Say this much and no more: no violation of the named properties was seen, over this many sampled states and actions, on this build, inside this budget, and the witness was reached. Then name what the run did not show.

- Each run takes a different walk. Three green runs are three samples, and they are not a flake rate.
- A run that sampled no states, reached the wrong target or stopped while starting is not green. Read the count of states before the exit status.
- A green exploration stands in for none of these: a generated test of the rule beneath the interface, a test with a placed fault, a required journey, or a judgment of how the page looks.

A specification written for one run is a probe, and step 6 treats it as residue once its evidence is kept. The project's verification skill may adopt one as a lasting journey; that is maintenance work under its own assignment.

## A run, and what each step showed

A terminal program keeps a balance and prints it on commit. Its contract says that committing 7 shows `BALANCE:7`. The specification observes the lines that start with `BALANCE:` and whether the last action was the commit. It offers two actions, `ping` and `commit 7`, weighted twelve to one. Its property says that after a commit the one balance line reads 7, and its witness says a commit is seen within six seconds.

- Against the correct program, three runs passed. The commit was the 21st action in one, the 16th in another and the 41st in the third: three different walks, one result.
- Against a program that shows 8, the run failed in under two seconds: seven pings, the commit, and `BALANCE:8` on the next sample.
- Replayed against the wrong program, that trace failed the same way. Replayed against the correct one, the same eight actions passed. The result follows the program, and not the trace.
- Shrinking took the eight actions down to one, the commit, after the original reproduced three times out of three.
- With `ping` taken out of the specification, the replay stopped at its first action, because the specification no longer offered it. Nothing about the program was learned.

## Bombadil's calls

Use the exploration tool the repository has or the assignment names, and its own documentation for its calls. Where that tool is Bombadil, these are the names, read and run at 0.8.1. The tool marks its terminal driver, its shrinking and its many-run mode experimental, and its trace format has changed between releases: check each name against the version in use, and keep that version with every trace.

| | Browser page | Terminal program |
| --- | --- | --- |
| Explore | `bombadil browser test --headless --time-limit <t> --exit-on-violation --output-path <trace> <url> <spec>` | `bombadil terminal test --specification <spec> --time-limit <t> --exit-on-violation --output-path <trace> -- <program>` |
| Replay | the same command with `--reproduce <trace>` in place of the time limit and `--exit-on-violation` | `bombadil terminal test --specification <spec> --reproduce <trace> -- <program>` |
| Shrink | `bombadil browser shrink --headless --trace <trace> --property <name> --output-path <smaller> <url> <spec>` | `bombadil terminal shrink --trace <trace> --property <name> --specification <spec> --output-path <smaller> -- <program>` |
| Read a trace | `bombadil trace --json <trace>`, with `--screenshots <dir>` for the pictures | `bombadil trace --json --screen <trace>` |
| Size | `--width`, `--height` | `--columns`, `--rows` |
| What is observed | `extract((state) => ...)` from `@antithesishq/bombadil/browser`, over `state.document` and `state.window` | `extract((state) => ...)` from `@antithesishq/bombadil/terminal`, over `state.grid` and `state.exitStatus` |
| Which actions | `actions(() => [...])` and `weighted([[n, generator], ...])`; a click is `{ Click: { fingerprint, point } }` | `weighted([[n, { TypeText: { Regexp: "..." } }], ...])` |
| The property and the witness | `always(...)`, `next(...)` and `eventually(...).within(n, "seconds")` from `@antithesishq/bombadil`, each exported by name | the same |
| Built-in checks | exported from `@antithesishq/bombadil/browser/defaults`. A specification of your own includes only the ones it exports again | exported from `@antithesishq/bombadil/terminal/defaults`, on the same terms |
| Exit status | 0 with no violation, 2 with one, 1 when the run or a replay could not proceed. From `shrink`, 0 means a smaller trace was written | the same |

There is no seed to pass. A failure is brought back from its trace.

## When to stop

Stop when the property names its source in the contract; the witness was reached; the property has failed once on purpose on this target; each run you rely on has its trace, its exact command and the tool's version kept; a violation has been replayed and named as one of its three kinds, or returned as not reproducing; and a green result is stated with its counts and with what it did not show. Or stop when the claim has gone to the route that owns it, or the setup gap is named.
