# The Shape of a Review File

This reference owns what a review file contains and how one local rule is written. Expected inputs: the adopted sources, the misses kept for drafting, and the repository's paths and wired checks. Return: the file's sections, its routing table, and each local rule in its six parts.

A reviewer reads this file in the middle of a review, with a diff open, and has never seen the repository. Everything in it serves three questions, in this order: which rules am I reading and from where; given these changed paths, what must I read and what proof should I already have been given; and which local rules does this change trigger.

## Sections

Keep these, in this order. A repository with nothing to say in one leaves it out; it doesn't pad it.

1. **What review is here.** Two or three sentences on what the repository ships and what a review of it protects.
2. **Where the rules are read from.** The commit the rubric is read at (the base the change is compared against, never the change's own tree), everything the rubric loads from that commit, and how a change to the rubric itself is handled: the product is judged by the old rules, and the edit is reviewed separately as proposed policy.
3. **Routing.** A table with three columns: changed paths; what to read at the base; the proof the author supplies. The last row is "any other path". A path that moves counts on both sides.
4. **Local rules.** Each in the six parts below.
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
- **Retire.** The event that makes the rule unnecessary: a required gate that rejects the same case, the behavior it protects being retired, or a replay showing it finds nothing.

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

- **What a required gate already rejects.** A formatter, a type check or a lint that fails the build needs no rule. Name the gate in the routing table's proof column.
- **General method.** How to choose a test, what makes a test able to fail, how to observe a delivery: these are taught once, in shared skills, and a reviewer already has them. The file says where this repository's lanes and hosts are, which is what the shared text can't know.
- **A preference.** If nothing breaks when it is ignored, it belongs in a style guide or nowhere.
- **A single miss with nothing behind it.** One correction with no adopted source is a watch item, listed apart with its commit. It becomes a rule when a source is adopted or the same kind of miss happens again.

## Routing rows

A row names path patterns a reviewer can match against a diff, the base documents and code to read for them, and proof the author supplies as commands that exist. Read each command at its source, and read the CI wiring before calling a job a gate: a job that runs only after merge, or only on a schedule, is not one. The last row covers every other path, and asks for the smallest check that can establish the change's claim.

## When to stop

Stop when the seven sections are present or deliberately absent, every path in the repository matches a routing row, every rule has its six parts with a trigger a diff can show, and the file says which commit its rules are read from.
