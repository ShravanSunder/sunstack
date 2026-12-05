# Review File Upkeep

This reference owns how an existing rubric is kept true: the source pass, the upkeep table's rows, admitting a rule and retiring one. Expected inputs: the rubric at the commit you read, the adopted sources, the reason upkeep was asked for, and the replay cases chosen for any rule that will change. Return: the drift in each section with its anchors, the corrections made, and each rule admitted or retired with its basis.

A rubric goes stale without anyone editing it. The code gains a job, a lane or an entry point, and the file still describes last month. A reviewer who trusts a stale file asks for proof that no longer exists and misses the proof that now matters.

## The source pass

Read the rubric beside the repository at the same commit, section by section.

- **Routing.** Does every path pattern still match files? Does every top-level area match some row? Do the documents a row says to read exist?
- **Commands and jobs.** Does each command exist as written? Is each job the file calls a gate still one, by the shape reference's meaning?
- **Stated facts.** A count, a list of lanes, a list of journeys: compare each with the code that defines it. Where the code can be pointed at, point at it and don't restate the number.
- **Rules.** Does each trigger still name something that exists? Is each source still adopted? Has a job started rejecting the case a rule guards? That alone retires nothing; see below.
- **Not findings.** Is each intended pattern still intended?

Correct what the sources settle. Where the code and an adopted source disagree, the rubric follows the adopted source, and the disagreement goes back to whoever owns it.

## The upkeep table

The shape reference says what the upkeep table is and where it lives. On upkeep, add a row for each restated count, list or dependency the source pass found without one, and remove a row whose subject is gone. The table stays where it is: at the end of the review file when there is no review skill, and it moves into a review skill only if one is created because a route needs depth.


## Admitting a rule

A new rule needs the same basis as the first ones: an adopted source that requires it, or two misses the same rule would have caught, as the past-misses reference defines that. Choose its replay cases before you write it, as the main path's step 2 says: the cases it should catch, and a few clean changes its trigger matches. When the source pass is what shows the need, go back for the cases first. Write its six parts, then replay it against them. A rule whose trigger fires on clean changes and finds nothing costs every review that meets it. Record the basis and the replay with the rule's admission. The same holds when you change an existing rule's trigger or check: cases first, then the edit, then the replay.

## Retiring a rule

A rule leaves when its retirement line comes true, and each of the three routes needs its own evidence:

- **A gate now replaces it.** Show what the shape reference asks for: the job is a gate on the paths the rule covers; it is required, from the host's branch settings or an adopted source that states them; and it fails on the rule's case. A job that runs and fails but isn't shown to be required retires nothing. Keep the rule and name what is unknown.
- **The behavior it protects was retired.** Cite the decision.
- **Every finding it raises is false, and no narrower trigger would help.** A replay over a stated window shows its trigger matching and its check failing, and for each of those the diff shows the rule's concern did not hold. That is evidence the trigger is too wide. It is not evidence the concern is gone: a rule admitted on real misses was right about them, and a quiet window doesn't undo that. So narrow the trigger, with its cases chosen first as for any changed trigger, and replay the narrowed rule against the misses that admitted it. It must still catch them, and its trigger must still name the concern, a kind of file or edit, and not just the files those misses happened to touch. Retire the rule on this route only when no trigger a diff can show tells the concern from its absence, and record that reason. Three things that look like a useless rule are not. A finding nobody corrected afterwards is not thereby false: a latent defect looks the same. A rule whose trigger matches and whose check passes every time is working: changes are complying with it. A rule whose trigger matched nothing in the window has shown nothing: rare rules are often the ones worth keeping. All three stay. And a rule an adopted source still requires is never retired this way.

A rule that is merely old stays. A rule nobody remembers the reason for gets its source line read before anyone decides.

## When to stop

Stop when every section was compared with the repository at one commit, each correction has its anchor, each admitted or changed rule has its basis and its replay or the reason none was possible, and each retired rule has the evidence its route needs.
