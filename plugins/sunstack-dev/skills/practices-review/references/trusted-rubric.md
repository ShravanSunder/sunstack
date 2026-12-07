# The Trusted Rubric

This reference owns the cases only some reviews meet, at the point where the product change is graded: a change that edits a rule file, a repository's first rubric, and whether and where a repository's tool may run. It is not loaded on a trust gap, since no rubric grades the change. Expected inputs: the candidate, comparison and policy revision, the rubric files read at the policy revision with each uncovered check, and step 4b's classifications, including the shared classification's answer: the rule files the change edits or adds, whether it also changes product code, and each rule-file edit's class with its evidence. Return, into the practice's one report: which rubric graded the product change and from which revision; each rule-file edit with its class, the evidence that decided it, and what it reports; and for each tool whether it ran, with what access, the tree it ran on and the evidence of that environment, or the check done by reading or returned uncovered.

## A change that edits a rule file

Step 4b found the rule files the change edits or adds, and classified each edit, by the shared classification it loaded over step 4a's comparison and range. Rule changes are their own intentional pull request, by the owner's default: "changes to agents.md, review.md skills, or baselines should always be a separate intentional PR, right". That separate pull request holds the rule and its own enforcement, as that classification defines it. (That reading of what the separate pull request holds, of what makes a change mixed, of which documents may go with a rule, of what each class reports, that conformance edits are product changes, and that a new rule may land with a baseline of today's violations, is the Lead's.) Use step 4b's answer as it stands; this reference doesn't classify again or restate the definitions.

Then tell the two kinds of change apart:

- **A rule-only proposal** is a change that edits a rule file and does not also change product code, as the classification defines it. It is the separate pull request the owner means. Review it as one proposal, against the repository's instructions at the policy revision and the reasons its rules exist; its findings are marked as about the proposed policy and verified like any other.
- **A mixed change** is a change that edits a rule file and also changes product code, as the classification defines it. Edits that bring existing code into line with a new or tightened rule are product code too. Its product part is graded by the rubric at the policy revision, and its rule edits are not graded as policy in this run.

In either kind, every changed path still gets the pinned criteria the practice's step 6 applies, and their outcomes are reported as graded by the rubric at the policy revision, not as findings about the proposal. "Reviewed as one proposal" and "not graded as policy" are about judging the proposed rules, not about those criteria.

**What each class reports in a mixed change.** Report every rule-file edit with its class and evidence, then:

| Class | What it reports |
| --- | --- |
| A kept fact this change made untrue | nothing more: it rides |
| A kept fact this change did not make untrue, or whose cause can't be shown | handed back as upkeep of its own, outside this change |
| A changed requirement | the split finding: this edit belongs in its own pull request |
| A baseline edit that only tightens | nothing more: it rides with the code that earned it |
| A baseline edit that loosens, or does both | the split finding |
| An edit whose kind can't be shown | treated as a changed requirement: the split finding |

The split finding is one finding for the change, naming each edit it covers. **When the rubric at the policy revision itself allows a mixed change**, report the conflict between it and the owner's default; resolve nothing silently.

Cases:

- **A new rule with its check and wiring.** A change adds a rule, the lint check that enforces it, the CI job that runs the check and a test of the check. That is one proposal, reviewed as one, with no split finding.
- **A new rule with the code that conforms to it.** A change adds a lint rule that bans a wrapper, the check that enforces it with its wiring, and edits to forty files that stop using the wrapper. The check and its wiring ride with the rule; the forty edits are product changes. The change is mixed: the new rule, a changed requirement, gets the split finding, and the conformance follows the rule in a pull request of its own.
- **A new rule landing with a baseline of today's violations.** The rule's own enforcement may include a baseline limited to the violations on the tree as it stands, under the same check and the same scope, so the rule's pull request passes its own check and grants no exemption to anything new. Each later conformance change removes entries from that baseline, which only tightens and rides with that code. When the check can't express such a baseline, or an old rule still requires what the new one forbids, return that sequencing conflict to your caller, naming the rule and the prerequisite that fails; the gate is never disabled, and the conformance is never folded into the rule's pull request.
- **A rule edit beside product tests.** Product tests are on the product's side, so a changed requirement riding with them gets the split finding. Tests of the rule's own check are not product tests.
- **A rule edit beside another job's CI wiring.** That wiring is not the rule's own enforcement, so the change is mixed, and a changed requirement in it gets the split finding.
- **A rule edit beside documents.** A note explaining why the rule exists only explains it: a rule-only proposal. A public API contract in Markdown that the same change narrows changes a product obligation: the change is mixed.
- **Older drift beside a feature.** A feature change corrects a rubric line that was already wrong before it started. The correction is a kept fact this change didn't make untrue: it is handed back as upkeep, not ridden and not a split finding.
- **A shipped skill adopted by the change.** At the policy revision, `REVIEW.md` routes the shipped `skills/code-review/` to a product eval. A change rewrites part of the skill's shipped behavior and adds an `AGENTS.md` line adopting it for the repository's own review. The skill is product where the change starts, so the change is mixed: the adoption, a changed requirement, gets the split finding, naming the adoption and the skill edit. Separately, the routed eval applies to the skill's path and gets its outcome, or is reported as not covered. An adoption with no edit to the skill is a rule-only proposal. A new skill added under `skills/` with its adoption is mixed in the same way, because what the repository ships is product whether adopted or not. When the adoption sits alone in an unmerged lower layer and the top layer edits the skill, the top layer's edit is a rule-file edit with no split, the adoption is the lower layer's, and the eval still applies to the top layer's path.
- **The top layer of a stack.** The lower layer, the comparison, renamed a script. The top layer changes product code and corrects the rubric row that named the script. The fact was already untrue where the top layer starts, so its correction is handed back as upkeep, not ridden. Counting from the policy revision instead would credit the lower layer's rename to this change and let the correction ride.
- **A baseline beside other edits.** The baseline edit is classified on its own: tightening rides with the code that earned it; loosening, both, or anything you can't show only tightens gets the split finding. A rubric edit beside it is classified separately.
- **A first rubric.** The same two kinds: a first `REVIEW.md` alone, or with its enforcement or documents that only explain it, is a rule-only proposal; one that arrives with anything else, such as product code, gets the split finding.

- **Bad:** a change deletes the rule that requires a migration test and ships a migration without one. The reviewer reads the rubric from the checkout, finds no such rule, and passes it.
- **Bad:** the reviewer grades by the old rule and also reviews the deletion as policy, beside the product finding, in the same run.
- **Good:** the reviewer grades the product change by the rubric at the policy revision, raises the missing migration test, and adds one finding: the rule deletion is a changed requirement and belongs in its own pull request.

## A first rubric

When the policy revision holds no rubric, none governs the product change. Say so. Review the product under the repository's instructions, read from the policy revision, and the procedure your caller supplies, or the checks you select when there is none. A rubric the change adds is a rule file, handled as above.

This is a different result from a trust gap. There, nothing is graded by a rubric because no policy revision was named. Here, the revision was named and holds no rubric yet.

- **Bad:** "Reviewed against `REVIEW.md`" on the change that adds `REVIEW.md`.
- **Good:** "No rubric at the policy revision. Product reviewed under `AGENTS.md` at that revision. The added `REVIEW.md` arrives with product code: one finding, it belongs in its own pull request."

## Whether and where a tool may run

Decide this for each tool before running it. Your caller's procedure selects the checks when there is one; with none, you select the checks the rubric's applicable criteria call for, and the rule below applies to each one you choose to run.

The change's tree is a tree that matches the candidate, as the practice's rule on runs says: a clean checkout at that commit, or a separate copy of it. A tool run on any other tree, such as a working tree with uncommitted edits or a checkout at another commit, names that tree and what differed, and its result is not the candidate's. A tool read from the policy revision is trusted only when it treats the change's files as data. Look at what it can reach when it runs on the change's tree: a hook it calls, a dependency it resolves from the change's tree or lockfile, a configuration file it discovers there, or a search path that puts a file of the change ahead of its own. Any of these makes the run change-controlled, and so does a tool or configuration the change owns or has edited.

A change-controlled run gets no access the review would not hand to untrusted code: no credential, and no ambient file-system or service access beyond the change's tree and what the tool itself needs (the access rule is recommended, awaiting the owner; struck, the ceiling is credentials only). The access the repository's CI gives an untrusted pull request is the usual measure. When you can't establish such an environment, the tool does not run: do the check by reading, or return it uncovered. The return carries the evidence of each environment: what it was and what showed it lacked credentials and ambient access.

**A check whose rule data the policy revision doesn't pin earns no rubric judgment.** When one invocation combines pinned rule data with unpinned or change-supplied data and the parts can't be separated, nothing from that invocation is the rubric's result; report it as uncovered. Grade a pinned part only by an invocation that uses it alone and is shown to reach nothing unapproved. Where committed evidence decides a smaller claim by reading, name that claim and keep the missing execution in the return.

- **Bad:** the reviewer runs the change's edited review script with the review key because "it's the repository's own tool".
- **Bad:** one lint run loads a pinned rule package and a rule set fetched by URL, and its result is reported as the rubric's.
- **Good:** the reviewer runs the policy revision's wrapper, finds it calls a hook from the change's tree, runs it in a container with no credential and no host mounts, records the container's environment, and reports the result with that access.

## When to stop

Stop when the rubric that graded the product is named with its revision, each rule-file edit has its class, its evidence and what it reports, and each tool has its run decision with access, the tree it ran on and environment evidence, or its reading or uncovered result.
