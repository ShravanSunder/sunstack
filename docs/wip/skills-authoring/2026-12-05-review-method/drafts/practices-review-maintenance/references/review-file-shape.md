# The Shape of a Review File

This reference owns what a review file contains and how one local rule is written. Expected inputs: the adopted sources, the misses kept for drafting, and the repository's paths and wired checks. Return: the file's sections, its routing table, and each local rule in its six parts.

A reviewer reads this file in the middle of a review, with a diff open, and has never seen the repository. Everything in it serves three questions, in this order: which rules am I reading and from where; given these changed paths, what must I read and what proof should I already have been given; and which local rules does this change trigger.

## Sections

Three sections are always present: where the rules are read from, routing, and local rules. The other four are kept when the repository has something to say in them and left out when it doesn't; a file doesn't pad them. Keep this order.

1. **What review is here.** Two or three sentences on what the repository ships and what a review of it protects.
2. **Where the rules are read from.** Always present. How a reviewer chooses the policy revision, the commit the rubric is read at: by default the merge base of the change with the branch it finally lands on. It is never the change's own tree, and never another unmerged change such as the layer below it in a stack. Then everything the rubric loads from that commit, and how a change to the rubric itself is handled: the product is judged by the old rules, and the edit is reviewed separately as proposed policy.
3. **Routing.** Always present. A table with three columns: changed paths; what to read; the proof the author supplies. The last row is "any other path". A path that moves counts on both sides.
4. **Local rules.** Always present, each in the six parts below. A repository with no rule yet says so here and lists its watch items.
5. **What the author's proof report contains.** The commit tested, each command with its exit and counts, what was observed on which target, and each gap by name.
6. **Not findings.** Patterns that look wrong and are intended here, each with its reason, so a reviewer doesn't raise them again.
7. **Severity.** What blocks a merge here and what doesn't.

Depth that only some routes need goes in the review skill's references, loaded by the routing table. The review file stays readable in one sitting.

## One local rule

A rule is six short parts.

- **Handle.** A stable name a finding can cite.
- **Trigger.** What in a diff makes the rule apply: paths, a kind of edit, a changed identifier. If a reviewer can't tell from the diff whether the rule applies, it will be applied by mood.
- **Check.** What the reviewer does or asks for, concretely enough that two reviewers would do the same thing.
- **Source.** The adopted source that requires it, or the miss that showed the need, by commit.
- **Insufficient.** The evidence that looks like it satisfies the rule and doesn't.
- **Retire.** The event that makes the rule unnecessary: a required gate shown rejecting the same case, the behavior it protects being retired, or a replay showing that every finding it raises is false.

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

- **What a required gate already rejects.** A formatter, a type check or a lint that a change can't merge without needs no rule. Name the gate in the routing table's proof column. The next section says what makes a gate required.
- **General method.** How to choose a test, what makes a test able to fail, how to observe a delivery: these are taught once, in shared skills, and a reviewer already has them. The test for a sentence: if it would be true unchanged in another repository and tells a reviewer how to do something, it is method, and the file points to the shared skill. If it says what binds here, on which changes, and how it is checked here, it is a local rule, even when the practice it binds is a general one. "Every bug fix ships with a test that failed first", adopted in this repository's contributor guide, is a local rule with a trigger and a source. Two paragraphs on how to write a failing test are method.
- **A preference.** If nothing breaks when it is ignored, it belongs in a style guide or nowhere.
- **A single miss with nothing behind it.** One correction with no adopted source is a watch item, listed apart with its commit. It becomes a rule when a source is adopted or the same kind of miss happens again.

## A gate, and a required gate

Three facts about a CI job are easy to run together, and a rule may be dropped only on all three.

- **It runs before merge.** The workflow's triggers and filters run it on a change to these paths before that change merges. A job that runs only after merge, on a schedule or on tags is not a gate. This can be read from the repository.
- **It is required.** A change can't merge while it fails. The host's branch settings decide this, and the repository's files don't show them. Take it from those settings where you can read them, or from an adopted source that states them.
- **It rejects the case.** It has been shown failing on the very case the rule guards.

A job with only the first is a gate: name it in the proof column. A job with all three is a required gate that replaces a rule. When the second or third is unknown, the rule stays and the unknown is named as a gap.

## Routing rows

A row names path patterns a reviewer can match against a diff, what to read for them, and proof the author supplies as commands that exist. Two commits are in play, and a row says which it means. The rubric's own parts, such as a reference in the review skill, are read at the policy revision. The product's documents and code are read at the commit the change is compared against. Those are often the same commit and need not be. Read each command at its source, and read the CI wiring before calling a job a gate. The last row covers every other path, and asks for the smallest check that can establish the change's claim.

## Checking a finished file by reading

This section is for a reader who checks a review file without writing one, such as an audit. Everything above is the standard; this says how each part shows in a file read from a Git tree, and what reading can't settle.

- **Required sections.** Where the rules are read from, routing and local rules are each present. One of the other four left out is not a defect.
- **Where the rules are read from.** The section names how the policy revision is chosen, and that choice is neither the change's own tree nor another unmerged change. It lists what the rubric loads, and each listed path exists in the tree.
- **Routing.** Every top-level path in the tree matches a row, and the last row is the catch-all. Each row says what to read and what proof the author supplies. A command or job a row names exists at its source.
- **Local rules.** Each rule has all six parts. Its trigger names something a diff can show. Its source line names a document that exists and says what the rule says, or a commit.
- **What a rule is not for.** A rule that restates general method, states a preference, or rests on one miss with no source is a defect in the file. A sentence that says what binds here is not general method, however general the practice.
- **Gates.** A job the file calls a gate runs before merge by its wiring. Whether a job is required, and whether it rejects a rule's case, can't be read from the tree.

Whether a rule catches its miss, and whether the file has had its cold use, rest on runs and records, not on the file.

## When to stop

Stop when the three required sections are present and each other section is present or left out for having nothing to say; every path in the repository matches a routing row; every rule has its six parts with a trigger a diff can show; and the file says how the policy revision is chosen.
