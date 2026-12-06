# Review File Upkeep

This reference owns how an existing rubric is kept true once the audit has said what is stale: turning its findings into corrections, the upkeep table's rows, admitting a rule and retiring one. Expected inputs: the rubric at the commit you read, the adopted sources, the reason upkeep was asked for, the audit's findings at that commit, any routed-test findings, and the replay cases chosen for any rule that will change. Return, in two parts: before any edit, the drift you will correct with its anchors, each candidate rule to admit, change or retire with its reason, and each open check with the prerequisite that stopped it; after the edit, the corrections made and each rule admitted, changed or retired with its basis.

A rubric goes stale without anyone editing it. The code gains a job, a lane or an entry point, and the file still describes last month. A reviewer who trusts a stale file asks for proof that no longer exists and misses the proof that now matters.

## From the audit's findings to corrections

The audit compared the rubric with the repository at the target commit, and its findings are the list of what is stale. Don't walk the rubric again for the same comparisons; open the two anchors behind each finding before you act on it.

Two outcomes look alike and aren't. A part the audit checked and found clean needs no second check. A part it did not examine, returned as not read, or returned as not checked or not checkable by reading, is not clean: its check stays open. Return it to the main path as an open check, with the prerequisite that stopped it and whether that prerequisite has since changed; the main path decides any second call to the audit. Don't fill it with a comparison of your own. A working-tree-only edit step 1 named is outside what the audit read, and so is every part of the rubric it bears on.

- **A finding whose correction the sources settle.** Correct it. For a restated count, list or path, point at the code that defines it rather than restating the new value. Where the code and an adopted source disagree, the rubric follows the adopted source, and the disagreement goes back to whoever owns it.
- **A finding the audit sent to an owner to decide, or a conflict between two of the repository's files.** Return it to that owner; a correction doesn't settle it.
- **A finding on a rule's basis, its trigger or a gate that may replace it.** It is a candidate rule change: admit, change or retire it below, with its own evidence. A job that now rejects a rule's case retires nothing by itself.
- **A routed test that can't turn red for the claim its row names.** The row's owed proof doesn't decide the claim. A row an adopted source requires stays as it is, and the weak test goes to its owner with the finding. Otherwise changing what the row owes is a candidate change to what the rules require.
- **A named test missing at the target commit.** If it was renamed or moved and the row still owes the same proof for the same claim on the same paths, correcting the name is a kept fact, whenever the rename happened; on a branch that also changes product code, whether it may ride there is the landing rule's question of cause, decided in the main path. If it is gone with no successor, or its successor covers different cases, changing what the row owes is a candidate change to what the rules require.
- **A candidate.** It is the owner's to take or leave; record it and change nothing for it.

Two things the audit can't do are yours. Check each pattern under "Not findings" is still intended, by its reason and the adopted sources. And name each audit finding you leave as it is, with the reason.

## The upkeep table

The shape reference says what the upkeep table is and where it lives. On upkeep, add a row for each restated count, list or dependency the audit's findings show without one, and remove a row whose subject is gone. The table stays where it is: at the end of the review file when there is no review skill, and it moves into a review skill only if one is created because a route needs depth.

## Admitting a rule

A new rule needs the basis the shape reference's "One local rule" defines, the same as the first ones. Choose its replay cases before you write it, as the main path's step 2 says: the cases it should catch, and a few clean changes its trigger matches. When the audit's findings are what show the need, go back for the cases first. Write its six parts, then replay it against them. A rule whose trigger fires on clean changes and finds nothing costs every review that meets it. Record the basis and the replay with the rule's admission. The same holds when you change an existing rule's trigger or check: cases first, then the edit, then the replay.

## Retiring a rule

A rule leaves when its retirement line comes true, and each of the three routes needs its own evidence:

- **A gate now replaces it.** Show what the shape reference asks for: the job is a gate on the paths the rule covers; it is required, from the host's branch settings or an adopted source that states them; and it fails on the rule's case. A job that runs and fails but isn't shown to be required retires nothing. Keep the rule and name what is unknown.
- **The behavior it protects was retired.** Cite the decision.
- **Every finding it raises is false, and no narrower trigger would help.** A replay over a stated window shows its trigger matching and its check failing, and for each of those the diff shows the rule's concern did not hold. That is evidence the trigger is too wide. It is not evidence the concern is gone: a rule admitted on real misses was right about them, and a quiet window doesn't undo that. So narrow the trigger, with its cases chosen first as for any changed trigger, and replay the narrowed rule against the misses that admitted it. It must still catch them, and its trigger must still name the concern, a kind of file or edit, and not just the files those misses happened to touch. Retire the rule on this route only when no trigger a diff can show tells the concern from its absence, and record that reason. Three things that look like a useless rule are not. A finding nobody corrected afterwards is not thereby false: a latent defect looks the same. A rule whose trigger matches and whose check passes every time is working: changes are complying with it. A rule whose trigger matched nothing in the window has shown nothing: rare rules are often the ones worth keeping. All three stay. And a rule an adopted source still requires is never retired this way.

A rule that is merely old stays. A rule nobody remembers the reason for gets its source line read before anyone decides.

## When to stop

Stop when every finding of the audit is corrected with its anchor, returned to its owner, or left with a reason; every part the audit did not examine or could not settle is returned as an open check; each "Not findings" pattern was checked; each admitted or changed rule has its basis and its replay or the reason none was possible; and each retired rule has the evidence its route needs.
