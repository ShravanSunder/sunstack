# The Shape of a Review File

This reference owns what a review file contains, how one local rule is written, and what the review skill beside it holds. Expected inputs: the adopted sources, the misses kept for drafting, and the repository's paths and wired checks. Return: the file's sections, its routing table, each local rule in its six parts, and the upkeep table with the review skill when one is needed.

A reviewer reads this file in the middle of a review, with a diff open, and has never seen the repository. Everything in it serves three questions, in this order: which rules am I reading and from where; given these changed paths, what must I read and what proof should I already have been given; and which local rules does this change trigger.

## Sections

Three sections are always present: where the rules are read from, routing, and local rules. The other four are kept when the repository has something to say in them and left out when it doesn't; a file doesn't pad them. Keep this order.

1. **What review is here.** Two or three sentences on what the repository ships and what a review of it protects.
2. **Where the rules are read from.** Always present. A review file read from the branch under review can be edited by the change it judges, so the file says which commit a reviewer reads it at. That commit is the policy revision. State the repository's own rule for choosing it, as its instructions or an owner's decision adopt it, with that source; then everything the rubric loads from that commit, and how the repository handles a change to the rubric itself. This practice supplies no rule of its own here. Where nothing adopted says, write that as a gap in this section and return the question to the repository's owner.
3. **Routing.** Always present. A table with three columns: changed paths; what to read; the proof the author supplies. The last row is "any other path". A path that moves counts on both sides.
4. **Local rules.** Always present, each in the six parts below. A repository with no rule yet says so here and lists its watch items.
5. **What the author's proof report contains.** The commit tested, each command with its exit and counts, what was observed on which target, and each gap by name.
6. **Not findings.** Patterns that look wrong and are intended here, each with its reason, so a reviewer doesn't raise them again.
7. **Severity.** What blocks a merge here and what doesn't.

Depth that only some routes need goes in the review skill's references, loaded by the routing table. The review file stays readable in one sitting.

## The review skill and the upkeep table

Under the convention this practice writes, the review skill is `.agents/skills/review-<repo>/`. Write it when a route needs more depth than the review file should carry. A small repository's first rubric can be the review file alone. The upkeep table goes in the review skill when there is one, and at the end of the review file otherwise. The skill's `SKILL.md` has frontmatter with `name: review-<repo>`, matching the folder, and a description that says which repository's reviews it serves and when to load it. It holds one reference per area that needs depth, which the review file's routing loads by path, and the upkeep table. A host link to it, such as `.claude/skills/review-<repo>`, is outside this practice.

The upkeep table is a short table: "if a change touches this, recheck that part of the rubric". It is how a rubric stays true between upkeep runs, because the reviewer of the change that causes the drift sees the row. Write its first rows at creation: one for each part of the rubric that restates or depends on something a change could alter, such as the list of CI jobs, a routing function, or a verification skill's journey table. When the rubric restates nothing of that sort, say so where the table would be. A stale rubric found in review is reported as a finding against the change that caused it; it blocks only when the staleness hides a blocking rule.

## One local rule

A rule is six short parts.

- **Handle.** A stable name a finding can cite.
- **Trigger.** What in a diff makes the rule apply: paths, a kind of edit, a changed identifier. If a reviewer can't tell from the diff whether the rule applies, it will be applied by mood.
- **Check.** What the reviewer does or asks for, concretely enough that two reviewers would do the same thing.
- **Source.** The adopted source that requires it, or the miss that showed the need, by commit.
- **Insufficient.** The evidence that looks like it satisfies the rule and doesn't.
- **Retire.** The event that makes the rule unnecessary: a gate that replaces it, the behavior it protects being retired, or a replay showing that every finding it raises is false where no narrower trigger would tell its concern apart.

A rule written from a miss, well and badly, for a service whose cache once served a stale price after a currency change:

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
- **General method.** How to choose a test, what makes a test able to fail, how to observe a delivery: these are taught once, in shared skills, and a reviewer already has them. The test for a sentence: if it would be true unchanged in another repository and tells a reviewer how to do something, it is method, and the file points to the shared skill. If it says what binds here, on which changes, and how it is checked here, it is a local rule, even when the practice it binds is a general one. "Every bug fix ships with a test that failed first", adopted in this repository's contributor guide, is a local rule with a trigger and a source. Two paragraphs on how to write a failing test are method.
- **A preference.** If nothing breaks when it is ignored, it belongs in a style guide or nowhere.
- **A single miss with nothing behind it.** One correction with no adopted source is a watch item, listed apart with its commit. It becomes a rule when a source is adopted or a second miss turns up that the same rule would have caught.

## A gate, a required gate, and replacing a rule

Three different things are easy to run together. Each has its own evidence, and this section is the one place they are defined.

- **A gate** is a CI job that runs on a change before it merges, by its workflow's triggers and path filters, and whose failure fails the run. A job that runs only after merge, on a schedule or on tags is not a gate. Neither is one marked to continue or only warn on failure. All of this can be read from the repository.
- **A required gate** is a gate the host will not merge without. The host's branch settings decide that, and the repository's files don't show them. Take it from those settings where you can read them, or from an adopted source that states them.
- **A gate replaces a rule** when it is a required gate and has been shown failing on the very case the rule guards. Shown means a receipt: a recorded run of that job on the case, with its commit. A required gate that checks something nearby replaces nothing.

Whether a gate goes in a routing row's proof column is decided by the routing rule in the next section, like any other proof; being a gate doesn't settle it. Leave a rule out, or retire one, only for a gate that replaces it. When required status or the rejection of the case is unknown, the rule stays and the unknown is named as a gap.

## Routing rows

A row names path patterns a reviewer can match against a diff, what to read for them, and proof the author supplies as commands that exist. What a row may ask an author for is decided the same way in every row, and it is one of two things: proof an adopted source requires for those paths, named with that source; or the smallest proof that decides the claims a change on those paths makes, with the claim named where the paths alone don't make it plain. When two checks would both decide a claim and nothing adopted requires either, the row asks for the smaller. A lane that merely runs on those paths is owed by nobody. Note it in the row as available, so a reviewer knows it exists, and keep it out of what the author must supply.

Two commits are in play, and a row says which it means. The rubric's own parts, such as a reference in the review skill, are read at the policy revision. The product's documents and code are read at the commit the change is compared against. Those are often the same commit and need not be. Read each command at its source, and read the CI wiring before calling a job a gate. The last row covers every other path, and asks for the smallest check that can establish the change's claim.

## Checking a finished file by reading

This section is for a reader who checks a review file without writing one, such as an audit. Everything above is the standard; this says how each part shows in a file read from a Git tree, and what reading can't settle.

- **Required sections.** Where the rules are read from, routing and local rules are each present. One of the other four left out is not a defect.
- **The review skill and a host link.** Both are optional. A rubric can be the review file alone, and it is complete without either. When a review skill is present, its `SKILL.md` has frontmatter with a `name` that matches its folder and a description.
- **Where the rules are read from.** The section names how the policy revision is chosen, with the source that adopts that rule, or names the gap. It lists what the rubric loads, and each listed path exists in the tree.
- **Routing.** Every top-level path in the tree matches a row, and the last row is the catch-all. Each row says what to read and what proof the author supplies. A command or job a row names exists at its source. A lane that a row notes only as available is not owed by that row; another row can still owe the same lane on its own footing.
- **Proof a row makes the author owe.** Judge each by the rule in "Routing rows", reading the whole rubric and the repository's adopted sources, not the row's cell alone. What adopts a row's demand is always something other than the row. The row doesn't authorize itself, and neither does the file's being where the repository keeps its review rules. Three things can: a source outside the rubric that requires the proof for those paths; a statement elsewhere in the rubric that cites such a source; or the repository's instructions saying in terms that the rubric binds as written, which adopts every row in it. For each owed proof:
  - it is kept when one of those three adopts it for those paths; or when it decides a claim that the row names or that its paths and reading make plain, and nothing shows a smaller check deciding the same claim;
  - it is broken when none of the three adopts it and either no claim a change on those paths makes needs it, or the tree or a kept receipt shows a smaller check that decides the same claim;
  - it is not checkable by reading when whether it decides the claim, whether a smaller check would, or whether the instructions make the rubric binding as written, can't be settled from the tree and kept receipts. Name what would settle it.

  A row that is supported but doesn't say so in the way this practice writes rows is a candidate for clearer wording, not a defect.
- **Local rules.** Each rule's trigger names something a diff can show, and its source names a document that exists and says what the rule says, or a commit. Those two hold for any rubric. The six-part layout is what this practice writes; in a file written another way, a rule that lacks a part such as its retirement line is a candidate for its owner, not a defect.
- **Upkeep table.** The rubric has one, in the review skill or at the end of the review file, and each part of the file that restates something the code defines has a row. In a rubric this practice did not write, a missing table is a candidate.
- **What a rule is not for.** A rule that restates general method, states a preference, or rests on one miss with no source is a defect in the file. A sentence that says what binds here is not general method, however general the practice.
- **Gates.** A job the file calls a gate is one by its wiring: it runs before merge on those paths and its failure fails the run. Whether a gate is required, and whether it rejects a rule's case, can't be read from the tree.

Whether a rule catches its miss, and whether the file has had its cold use, rest on runs and records, not on the file.

## When to stop

Stop when the three required sections are present and each other section is present or left out for having nothing to say; every path in the repository matches a routing row; every rule has its six parts with a trigger a diff can show; the file states the repository's adopted rule for where its rules are read, or names that gap; and the upkeep table has its first rows or says none applies.
