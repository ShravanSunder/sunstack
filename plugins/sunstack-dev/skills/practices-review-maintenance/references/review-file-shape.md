# The Shape of a Review File

This reference owns what a review file contains, how one local rule is written, and what the review skill beside it holds. It is also the one statement of where a review reads its rules from and of what a local rule may rest on. Expected inputs: the adopted sources, the misses kept for drafting, and the repository's paths and wired checks. Return: the file's sections, its routing table, each local rule in its six parts, and the upkeep table with the review skill when one is needed.

A reviewer reads this file in the middle of a review, with a diff open, and has never seen the repository. Everything in it serves three questions, in this order: which rules am I reading and from where; given these changed paths, what must I read and what proof should I already have been given; and which local rules does this change trigger.

## Sections

Three sections are always present: where the rules are read from, routing, and local rules. The other four are kept when the repository has something to say in them and left out when it doesn't; a file doesn't pad them. Keep this order.

1. **What review is here.** Two or three sentences on what the repository ships and what a review of it protects.
2. **Where the rules are read from.** Always present. A review file read from the branch under review can be edited by the change it judges, so a review reads its rules from outside the change. The commit it reads them at is the policy revision. One rule chooses it in every repository, the toolkit owner's ruling of 6 December 2026, "Not from the change itself, and the source is named", and this is the one place it is stated. The section opens with it, carried word for word:

   > The rules are read from the destination branch at the commit before the change's own commits, never from the change, and the review names the source it read.

   The file carries the rule; it doesn't choose it, and a file whose sentence says something else is stale. A reviewer reads this section from the destination branch, not from the change. How a reviewer finds that commit, in a stack or after a landing, is not taught here: it belongs to the review practice that applies this file, and moves there when that practice ships. Until it ships, there is a gap this file can't close: a change that edits this section, or its selector, is not caught by the file alone, because a reviewer who opens the file from the change reads the edited copy. An edit to this section lands by the rule in the next section, like any other: a change to the carried sentence, to a named destination or to a selector changes what the rules require and is its own pull request; an update to a listed loaded path, where the same rule source and the same obligation remain, is a kept fact and may ride when this change caused it. After the sentence, the section adds only what is local within the rule, each with the source that adopts it: a destination branch other than the default, or a selector the repository has adopted for finding that commit; what the rubric loads from it; and how the repository handles a change to the rubric beyond what "The review skill and the upkeep table" says. A repository with nothing local writes the sentence and nothing else, and its section is complete. A local choice that would read the rules from the change, or from any commit the change can alter, is outside the rule: report it as a conflict with this section, and don't write it.
3. **Routing.** Always present. A table with three columns: changed paths; what to read; the proof the author supplies. The last row is "any other path". A path that moves counts on both sides.
4. **Local rules.** Always present, each in the six parts below. A repository with no rule yet says so here and lists its watch items.
5. **What the author's proof report contains.** The commit tested, each command with its exit and counts, what was observed on which target, and each gap by name.
6. **Not findings.** Patterns that look wrong and are intended here, each with its reason, so a reviewer doesn't raise them again.
7. **Severity.** What blocks a merge here and what doesn't.

Depth that only some routes need goes in the review skill's references, loaded by the routing table. The review file stays readable in one sitting.

## The review skill and the upkeep table

Under the convention this practice writes, the review skill is `.agents/skills/review-<repo>/`. Write it when a route needs more depth than the review file should carry. A small repository's first rubric can be the review file alone. The upkeep table goes in the review skill when there is one, and at the end of the review file otherwise. The skill's `SKILL.md` has frontmatter with `name: review-<repo>`, matching the folder, and a description that says which repository's reviews it serves and when to load it. It holds one reference per area that needs depth, which the review file's routing loads by path, and the upkeep table. A host link to it, such as `.claude/skills/review-<repo>`, is outside this practice.

The upkeep table is a short table: "if a change touches this, recheck that part of the rubric". It is how a rubric stays true between upkeep runs, because the reviewer of the change that causes the drift sees the row. Write its first rows at creation: one for each part of the rubric that restates or depends on something a change could alter, such as the list of CI jobs, a routing function, or a verification skill's journey table. When the rubric restates nothing of that sort, say so where the table would be. A stale rubric found in review is reported as a finding against the change that caused it; it blocks only when the staleness hides a blocking rule.

How the fix lands depends on what the edit does, and, on a branch that also changes product code, on what caused it. Decide both for each edit before the first write there.

- **A kept fact** keeps a restated fact true while who owes what, on which paths and for which claim, is the same after the edit as before. That is what makes it a fact, whenever it went stale. On a branch of its own, such as an upkeep branch, it is written like any correction. On a branch that also changes product code, it may ride only when that change made it untrue: the fact held at the commit the change starts from, and the change's own diff altered what it describes. Those two reads are the whole comparison, made for the edits already planned and no others. A kept fact this change didn't make untrue, or whose cause those reads can't show, is handed back as upkeep of its own; it is still a fact.
- **A changed requirement** is its own pull request: a rule added, dropped, narrowed or widened; a route that asks for different proof, or for the same proof over different paths or claims; a changed severity.
- **A baseline edit** that only makes its check stricter may ride with the code that earned it. One that loosens the check, or does both, is its own pull request. This exception is for baselines only: a rubric edit that makes a rule stricter is a changed requirement.
- **An edit whose kind can't be shown** from the diff and the sources counts as a changed requirement.

Cases, all invented:

- **A kept fact.** A change renames the `test:unit` script to `test:fast` in the manifest and leaves its body alone. The `src/` row named `test:unit`, which was true where the change starts. Renaming it in the row leaves the row owing the same suite for the same claim on the same paths, so it rides.
- **A rename that changes what is owed.** The same rename also drops `src/legacy/` from what the script runs. The row's proof now covers fewer paths, so the edit is a changed requirement and its own pull request, however much it looks like a name.
- **A count that adds an obligation.** A change adds a fourth CI job, and the row says the author shows "all three CI jobs" passing. Changing three to four adds a receipt the author owes, so it is a changed requirement.
- **Older drift.** A feature change under `api/` meets a "three CI jobs" line that has been wrong since a workflow change last month. Correcting it is a kept fact, but this change didn't make it untrue, so it doesn't ride: it is handed back, and on its own upkeep branch it is written as a fact.
- **A changed requirement.** A change edits the `src/` row to owe `test:all` instead. What an author owes changed, so that edit leaves this change for its own pull request, and this change is graded by the row as it stood.
- **A baseline that only tightens.** A lint baseline allows 14 violations; the change fixes two and lowers it to 12, with the same check, paths and units. A case it allowed before can now fail and none it rejected can pass, so it rides.
- **A baseline whose kind can't be shown.** The same baseline goes to 12 while one exemption's path pattern also changes. Whether a case it rejected before now passes can't be shown from the diff, so it counts as a changed requirement and is its own pull request.

## One local rule

A local rule rests on an adopted source that requires it, or on two qualifying misses, as the past-misses reference defines them in "What counts as a miss" and "Setting cases aside". Nothing else admits one: a miss that falls short of that is a watch item. This is the one statement of what a rule may rest on.

A rule is six short parts.

- **Handle.** A stable name a finding can cite.
- **Trigger.** What in a diff makes the rule apply: paths, a kind of edit, a changed identifier. If a reviewer can't tell from the diff whether the rule applies, it will be applied by mood.
- **Check.** What the reviewer does or asks for, concretely enough that two reviewers would do the same thing.
- **Source.** The adopted source that requires it, or the two misses that admitted it, each by its introducing change and its correction.
- **Insufficient.** The evidence that looks like it satisfies the rule and doesn't.
- **Retire.** The event that makes the rule unnecessary: a gate that replaces it, the behavior it protects being retired, or a replay showing that every finding it raises is false where no narrower trigger would tell its concern apart.

A rule written from a source and a miss, well and badly, for a service whose cache once served a stale price after a currency change:

- **Bad:** "Be careful with caching. Make sure cache invalidation is tested." No trigger, no check, nothing that says when the rule is met. Every reviewer agrees with it and none can apply it.
- **Good:**
  - **Handle:** PRICE-CACHE-KEY.
  - **Trigger:** a change to what a price depends on (currency, region, customer tier) or to the price cache's key.
  - **Check:** find the cache key and confirm every input the price now depends on is in it; ask for a test that changes that one input and reads a fresh price.
  - **Source:** the pricing contract, section "Inputs"; the correction that added currency to the key.
  - **Insufficient:** a test that clears the whole cache before reading; a cache-hit count.
  - **Retire:** when a required check derives the key from the price function's inputs and fails on a missing one.

## What a rule is not for

- **What a gate already replaces.** A formatter, a type check or a lint that is a required gate and fails on the case needs no rule. A later section defines the three terms.
- **General method.** How to choose a test, what makes a test able to fail, how to observe a delivery: these are taught once, in shared skills, and a reviewer already has them. The test for a sentence: if it would be true unchanged in another repository and tells a reviewer how to do something, it is method, and the file points to the shared skill. If it says what binds here, on which changes, and how it is checked here, it is a local rule, even when the practice it binds is a general one. "Every bug fix ships with a test that failed first", adopted in this repository's contributor guide, is a local rule with a trigger and a source. Two paragraphs on how to write a failing test are method. The sentence section 2 carries is the rule this repository's reviews are bound by, not method.
- **A preference.** If nothing breaks when it is ignored, it belongs in a style guide or nowhere.
- **A single miss with nothing behind it.** One correction with no adopted source is a watch item, listed apart with its commit. It becomes a rule when a source is adopted or a second miss turns up that qualifies with it.

## A gate, a required gate, and replacing a rule

Three different things are easy to run together. Each has its own evidence, and this section is the one place they are defined.

- **A gate** is a CI job that runs on a change before it merges, by its workflow's triggers and path filters, and whose failure fails the run. A job that runs only after merge, on a schedule or on tags is not a gate. Neither is one marked to continue or only warn on failure. All of this can be read from the repository.
- **A required gate** is a gate the host will not merge without. The host's branch settings decide that, and the repository's files don't show them. Take it from those settings where you can read them, or from an adopted source that states them.
- **A gate replaces a rule** when it is a required gate and has been shown failing on the very case the rule guards. Shown means a receipt: a recorded run of that job on the case, with its commit. A required gate that checks something nearby replaces nothing.

Whether a gate goes in a routing row's proof column is decided by the routing rule in the next section, like any other proof; being a gate doesn't settle it. Leave a rule out, or retire one, only for a gate that replaces it. When required status or the rejection of the case is unknown, the rule stays and the unknown is named as a gap.

## Routing rows

A row names path patterns a reviewer can match against a diff, what to read for them, and proof the author supplies as commands that exist. What a row may ask an author for is decided the same way in every row, and it is one of two things: proof an adopted source requires for those paths, named with that source; or the smallest proof that decides the claims a change on those paths makes, with the claim named where the paths alone don't make it plain. When two checks would both decide a claim and nothing adopted requires either, the row asks for the smaller. A lane that merely runs on those paths is owed by nobody. Note it in the row as available, so a reviewer knows it exists, and keep it out of what the author must supply.

Two more things hold of every row at the commit you write against. Each path pattern a row names matches at least one file; a pattern that matches none routes nothing, and is corrected or removed. Each journey a row owes as proof is one the verification skill's journey index lists. The last row, "any other path", is the exception to the first: it stays valid when the explicit rows already cover every file and it matches nothing.

Two commits are in play, and a row says which it means. The rubric's own parts, such as a reference in the review skill, are read at the policy revision. The product's documents and code are read at the commit the change is compared against. Those are often the same commit and need not be. Read each command at its source, and read the CI wiring before calling a job a gate. The last row covers every other path, and asks for the smallest check that can establish the change's claim.

## Checking a finished file by reading

This section is for a reader who checks a review file without writing one, such as an audit. Everything above is the standard; this says how each part shows in a file read from a Git tree, and what reading can't settle.

- **Required sections.** Where the rules are read from, routing and local rules are each present. One of the other four left out is not a defect.
- **The review skill and a host link.** Both are optional. A rubric can be the review file alone, and it is complete without either. When a review skill is present, its `SKILL.md` has frontmatter with a `name` that matches its folder and a description.
- **Where the rules are read from.** Make these judgments in this order, each with its own result; a later one never undoes an earlier one.
  1. The carried sentence: the section is present and carries the rule in section 2 in words that mean the same. An absent section, or one whose sentence says something else, is broken. A section with the sentence and nothing else is kept.
  2. Each local choice's basis: kept when it cites the source that adopts it, broken when it cites none.
  3. Each local choice's place within the rule: broken when it would read the rules from the change or from a commit the change can alter.
  4. Whether a selector, such as a recipe for a merge base, finds the commit the rule names for every history: not checkable by reading. Say so beside the results above, with the review practice as where it is decided; it never turns a broken result into an open one.

  So a section that holds only a legacy label such as "rules are read at the trusted merge base", with no source, is broken twice, at 1 and at 2; and a section with the carried sentence and an adopted merge-base selector is kept at 1 to 3 and not checkable at 4. Check a named destination branch as a branch, never as a path in the tree: whether the clone already holds a local or remote-tracking branch of that name. A branch the clone doesn't hold is not checked, since the host may hold it; nothing is fetched to find out. Check the paths the section lists as loaded only when the pinned commit is shown to be the commit the rules are read at, as when the request names it as that commit; otherwise each path is not checked, with what would settle it. A pin that merely lies on the destination branch is not enough: a later commit there can hold a path the policy revision doesn't. Neither is a label such as "trusted merge base", which names a recipe and not a commit.
- **Routing.** Every top-level path in the tree matches a row, and the last row is the catch-all. Each row says what to read and what proof the author supplies. A command or job a row names exists at its source. The two conditions "Routing rows" sets are checked separately, each with its own result. Patterns: list the tree at the pinned commit and match each row's patterns against it; a pattern that matches no file is broken, and the catch-all is kept whether or not it matches anything once the explicit rows cover every file. Owed journeys: each journey a row owes is listed in the verification skill's journey index at the same commit; when the rubric alone is in scope, read that index as evidence for the row, say so, and check nothing else in the verification skill; when the index can't be read, that row's journey is not checked. A lane that a row notes only as available is not owed by that row; another row can still owe the same lane on its own footing.
- **Proof a row makes the author owe.** Judge each by the rule in "Routing rows", reading the whole rubric and the repository's adopted sources, not the row's cell alone. What adopts a row's demand is always something other than the row. The row doesn't authorize itself, and neither does the file's being where the repository keeps its review rules. Three things can: a source outside the rubric that requires the proof for those paths; a statement elsewhere in the rubric that cites such a source; or the repository's instructions saying in terms that the rubric binds as written, which adopts every row in it. For each owed proof:
  - it is kept when one of those three adopts it for those paths; or when it decides a claim that the row names or that its paths and reading make plain, and nothing shows a smaller check deciding the same claim;
  - it is broken when none of the three adopts it and either no claim a change on those paths makes needs it, or the tree or a kept receipt shows a smaller check that decides the same claim;
  - it is not checkable by reading when whether it decides the claim, whether a smaller check would, or whether the instructions make the rubric binding as written, can't be settled from the tree and kept receipts. Name what would settle it.

  A row that is supported but doesn't say so in the way this practice writes rows is a candidate for clearer wording, not a defect.
- **Local rules.** Each rule's trigger names something a diff can show. Its basis has one of three results, whatever the file's layout:
  - **Supported, kept:** the rule's own text, under any heading or none, names its basis, and the basis checks out: an adopted source that says what the rule says, or two misses that qualify by the tests below.
  - **Unsupported, broken:** the rule names no source and no misses, even when a guide elsewhere happens to say the same thing; or what it names was read and fails: a source that isn't adopted or doesn't say it, or misses that don't qualify. Unlike an owed proof, a rule's basis is not looked for elsewhere in the rubric.
  - **Not checked, not checkable by reading:** what would decide the basis can't be read or settled at the pinned commit and in the records the repository keeps. Name the record that would settle it. This is a different result from unsupported.

  IF a rule rests on misses, load `past-misses.md` (what counts as a miss; when two count together; who has seen what) and return, for each miss the rule names, whether it is a miss by "What counts as a miss": a defect that reached the default branch, with an introducing change you can name and a correction after merging, and not a refinement; then whether the pair qualifies by "Setting cases aside": different introducing changes, one trigger matching both introducing diffs, one check that would have caught both; each with the commits read. Read only commits the clone already holds that the pinned commit reaches, and records the repository keeps; fetch, run and replay nothing, and return a miss whose commit isn't held as not checked. Where the repository keeps the rule's admission record and it reports as held out a case the rule was admitted on, report that case as rehearsed, as "Who has seen what" says.

  A rule missing a heading, or a part such as its retirement line, while its text names its basis, is a layout candidate for its owner; a missing heading says nothing about the basis. The six-part layout is what this practice writes.
- **Upkeep table.** The rubric has one, in the review skill or at the end of the review file, and each part of the file that restates something the code defines has a row. In a rubric this practice did not write, a missing table is a candidate.
- **What a rule is not for.** A rule that restates general method, states a preference, or rests on one miss with no source is a defect in the file. A sentence that says what binds here is not general method, however general the practice.
- **Gates.** A job the file calls a gate is one by its wiring: it runs before merge on those paths and its failure fails the run. Whether a gate is required, and whether it rejects a rule's case, can't be read from the tree.

Whether a rule catches its miss, and whether the file has had its cold use, rest on runs and records, not on the file.

## When to stop

Stop when the three required sections are present and each other section is present or left out for having nothing to say; the section on where the rules are read from carries the rule and only local choices within it, each with its source; every path in the repository matches a routing row; every pattern but the catch-all matches a file, and every journey a row owes is in the journey index, or each one that can't be established is returned as an open check with its reason; every rule has its six parts, a trigger a diff can show and the basis "One local rule" allows; and the upkeep table has its first rows or says none applies.
