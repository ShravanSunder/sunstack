# Review File Upkeep

This reference owns how an existing rubric is kept true: the source pass, the upkeep table, admitting a rule and retiring one. Expected inputs: the rubric at the commit you read, the adopted sources, and the reason upkeep was asked for. Return: the drift in each section with its anchors, the corrections made, and each rule admitted or retired with its basis.

A rubric goes stale without anyone editing it. The code gains a job, a lane or an entry point, and the file still describes last month. A reviewer who trusts a stale file asks for proof that no longer exists and misses the proof that now matters.

## The source pass

Read the rubric beside the repository at the same commit, section by section.

- **Routing.** Does every path pattern still match files? Does every top-level area match some row? Do the documents in the "read at the base" column exist?
- **Commands and jobs.** Does each command exist as written? Is each job the file calls a gate still wired to run on a change before merge?
- **Stated facts.** A count, a list of lanes, a list of journeys: compare each with the code that defines it. Where the code can be pointed at, point at it and don't restate the number.
- **Rules.** Does each trigger still name something that exists? Is each source still adopted? Has a required gate started rejecting the case a rule guards?
- **Not findings.** Is each intended pattern still intended?

Correct what the sources settle. Where the code and an adopted source disagree, the rubric follows the adopted source, and the disagreement goes back to whoever owns it.

## The upkeep table

The review skill keeps a short table: "if a change touches this, recheck that part of the rubric". It is how a rubric stays true between upkeep runs, because the reviewer of the change that causes the drift sees the row. Add a row when a part of the rubric restates or depends on something a change could alter, such as the list of CI jobs, a routing function, or a verification skill's journey table. A stale rubric found in review is reported as a finding against the change that caused it; it blocks only when the staleness hides a blocking rule.

## Admitting a rule

A new rule needs the same basis as the first ones: an adopted source that requires it, or a miss with a second of its kind. Write its six parts, then replay it: the cases it should catch, and a few clean changes its trigger matches. A rule whose trigger fires on clean changes and finds nothing costs every review that meets it. Record the basis and the replay with the rule's admission.

## Retiring a rule

A rule leaves when its retirement line comes true, and each of the three routes needs its own evidence:

- **A required gate now rejects the same case.** Show the gate failing on the case, at the layer and event where a change meets it.
- **The behavior it protects was retired.** Cite the decision.
- **It finds nothing.** A replay over a stated window shows its trigger matching and no finding ever standing.

A rule that is merely old stays. A rule nobody remembers the reason for gets its source line read before anyone decides.

## When to stop

Stop when every section was compared with the repository at one commit, each correction has its anchor, each admitted rule has its basis and replay, and each retired rule has the evidence its route needs.
