# Review File Upkeep

This reference owns how an existing rubric is kept true: the source pass, the upkeep table, admitting a rule and retiring one. Expected inputs: the rubric at the commit you read, the adopted sources, the reason upkeep was asked for, and the replay cases chosen for any rule that will change. Return: the drift in each section with its anchors, the corrections made, and each rule admitted or retired with its basis.

A rubric goes stale without anyone editing it. The code gains a job, a lane or an entry point, and the file still describes last month. A reviewer who trusts a stale file asks for proof that no longer exists and misses the proof that now matters.

## The source pass

Read the rubric beside the repository at the same commit, section by section.

- **Routing.** Does every path pattern still match files? Does every top-level area match some row? Do the documents a row says to read exist?
- **Commands and jobs.** Does each command exist as written? Is each job the file calls a gate still wired to run on a change before merge?
- **Stated facts.** A count, a list of lanes, a list of journeys: compare each with the code that defines it. Where the code can be pointed at, point at it and don't restate the number.
- **Rules.** Does each trigger still name something that exists? Is each source still adopted? Has a job started rejecting the case a rule guards? That alone retires nothing; see below.
- **Not findings.** Is each intended pattern still intended?

Correct what the sources settle. Where the code and an adopted source disagree, the rubric follows the adopted source, and the disagreement goes back to whoever owns it.

## The upkeep table

The review skill keeps a short table: "if a change touches this, recheck that part of the rubric". It is how a rubric stays true between upkeep runs, because the reviewer of the change that causes the drift sees the row. Add a row when a part of the rubric restates or depends on something a change could alter, such as the list of CI jobs, a routing function, or a verification skill's journey table. A stale rubric found in review is reported as a finding against the change that caused it; it blocks only when the staleness hides a blocking rule.

## Admitting a rule

A new rule needs the same basis as the first ones: an adopted source that requires it, or a miss with a second of its kind. Its replay cases were chosen before you wrote it, as the past-misses reference says: the cases it should catch, and a few clean changes its trigger matches. Write its six parts, then replay it against them. A rule whose trigger fires on clean changes and finds nothing costs every review that meets it. Record the basis and the replay with the rule's admission. The same holds when you change an existing rule's trigger or check: cases first, then the edit, then the replay.

## Retiring a rule

A rule leaves when its retirement line comes true, and each of the three routes needs its own evidence:

- **A required gate now rejects the same case.** Show all three facts the shape reference names: the job's wiring runs it before merge on the paths the rule covers; it is required, from the host's branch settings or an adopted source that states them; and it fails on the rule's case. A job that runs and fails but isn't shown to be required retires nothing. Keep the rule and name what is unknown.
- **The behavior it protects was retired.** Cite the decision.
- **Every finding it raises is false.** A replay over a stated window shows its trigger matching, its check failing, and the history bearing out none of those findings. That rule costs reviews and catches nothing. Two things that look like this are not. A rule whose trigger matches and whose check passes every time is working: changes are complying with it. A rule whose trigger matched nothing in the window has shown nothing: rare rules are often the ones worth keeping. Both stay.

A rule that is merely old stays. A rule nobody remembers the reason for gets its source line read before anyone decides.

## When to stop

Stop when every section was compared with the repository at one commit, each correction has its anchor, each admitted or changed rule has its basis and its replay or the reason none was possible, and each retired rule has the evidence its route needs.
