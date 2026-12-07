# Classifying an Edit to Review Rules

This reference owns what a rule file is, what makes a branch one that also changes product code, how an edit to a repository's review rules is classified, and where each class lands: a kept fact, a changed requirement, a baseline that only tightens, and an edit whose kind can't be shown. It is read by whoever writes review rules on a branch that may also change product code, and by whoever reviews a change that touches them. Both ask it the same question about the same files. Expected inputs: the commit the change starts from; the change's own diff from there, with every path it changes; and, from a writer, each edit it has planned. Return: the rule files among those paths and planned edits, with what made each one a rule file; whether the branch also changes product code, with the paths that decided it; each rule-file edit's class with the evidence that decided it; and, for a kept fact, whether this change made it untrue.

## What a rule file is

A **rule file** is one the repository is reviewed or verified by. (That reading of the owner's words "agents.md, review.md skills, or baselines" is the Lead's.) It is any of these:

- the agent instructions: `AGENTS.md`, `CLAUDE.md` and the files they name as instructions;
- the review file and everything the rubric loads;
- the repository's own review and verification skills: under the convention, `.agents/skills/review-*` and `.agents/skills/verify-*`, or their `.claude/skills/` twins, and any other skill the review file or instructions adopt to govern the repository's own review or verification;
- a baseline that a check the rubric names compares against;
- a new file presenting itself as review rules.

A skill the repository ships to others as its product is product, not a rule file, even when it is about review: a toolkit's edit to the code-review skill it publishes, beside that skill's tests, is a product change. It becomes a rule file only where the review file or instructions adopt it to govern the repository's own review; a mention, or a link for background, is not adoption. A path that exists at the commit the change starts from has the status it has there, and its adoption is read there. The change's own adopting edit decides only for a path the change adds outside what the repository ships. A path the change adds under what the repository ships at that commit, decided as above for a shipped skill, is product whether adopted or not, so adopting it in the same change is a changed requirement beside product. (That reading of the owner's words is the Lead's.)

This answer says how an edit is treated as a proposal and whether it is split. It says nothing about which pinned checks apply to a path: `practices-review` applies those in its step 6, by the pinned rules' own terms, whatever this answer is.

This section decides membership for every path the change touches, whoever asks. What a caller may write is that caller's own check and changes no file's membership: a branch that already changes an adopted verification skill counts it as a rule file even for a writer that would never write it.

## Whether the branch also changes product code

A branch **also changes product code** when it changes anything outside its rule files and the rules' own enforcement (a rule's check, that check's wiring, its baseline, tests of the check): code, product tests, documents that change a product obligation, or other wiring. Documents that only explain a proposed rule don't count. A branch that edits only rule files, with or without their enforcement and explaining documents, does not also change product code, whichever rule files they are.

## How the fix lands

How the fix lands depends on what the edit does, and, on a branch that also changes product code, on what caused it. Decide both for each edit: a writer before the first write there, a reviewer before grading.

- **A kept fact** keeps a restated fact true while who owes what, on which paths and for which claim, is the same after the edit as before. That is what makes it a fact, whenever it went stale. On a branch of its own, such as an upkeep branch, it is written like any correction. On a branch that also changes product code, it may ride only when that change made it untrue: the fact held at the commit the change starts from, and the change's own diff altered what it describes. Those two reads are the whole comparison, made for the edits already planned and no others. A kept fact this change didn't make untrue, or whose cause those reads can't show, is handed back as upkeep of its own; it is still a fact.
- **A changed requirement** is its own pull request: a rule added, dropped, narrowed or widened; a route that asks for different proof, or for the same proof over different paths or claims; a changed severity.
- **A baseline edit** that only makes its check stricter may ride with the code that earned it. One that loosens the check, or does both, is its own pull request. This exception is for baselines only: a rubric edit that makes a rule stricter is a changed requirement.
- **An edit whose kind can't be shown** from the diff and the sources counts as a changed requirement.

Cases, all invented:

- **An instruction file alone.** A change adds one instruction to `AGENTS.md` and touches nothing else; another edits that line together with the matching `REVIEW.md` row. Neither branch also changes product code: each is a rule change on a branch of its own.
- **An adopted verification skill.** `AGENTS.md` names `tools/verify-release/` as how a release is verified, and the rubric doesn't load it. A branch changes a journey there and the `REVIEW.md` row that owes it. Both are rule files, so the branch does not also change product code, for a reviewer and for a writer that may write only the review file.
- **A shipped skill adopted in the change.** Where the change starts, the repository ships `skills/code-review/` to its users and nothing adopts it. A change rewrites part of the skill's behavior and adds an `AGENTS.md` line adopting it for the repository's own review. The skill keeps the status it had where the change starts, so its edit is product beside a changed requirement: the branch also changes product code. The adoption alone, with no edit to the skill, is a rule change on a branch of its own. A new local verification skill added with its adoption is a rule proposal with no split. A new skill added under `skills/`, which the repository ships, with a line adopting it, is product beside a changed requirement, as the edited one is, and so is any other shipped path, such as a template added and adopted under a `templates/` the repository ships.
- **An adoption in a lower layer.** An unmerged lower layer adds the `AGENTS.md` line, and the top layer, compared with it, edits the skill. Where the top layer starts the skill is adopted, so the top layer's edit is a rule-file edit; the adoption is the lower layer's change, not the top layer's.
- **A product skill the review file only mentions.** The repository ships `skills/code-review/` to its users, and `REVIEW.md` links to it for background. A branch edits it and its tests. Nothing adopts it to govern this repository's review, so it is product, for every caller.
- **A kept fact.** A change renames the `test:unit` script to `test:fast` in the manifest and leaves its body alone. The `src/` row named `test:unit`, which was true where the change starts. Renaming it in the row leaves the row owing the same suite for the same claim on the same paths, so it rides.
- **A rename that changes what is owed.** The same rename also drops `src/legacy/` from what the script runs. The row's proof now covers fewer paths, so the edit is a changed requirement and its own pull request, however much it looks like a name.
- **A count that adds an obligation.** A change adds a fourth CI job, and the row says the author shows "all three CI jobs" passing. Changing three to four adds a receipt the author owes, so it is a changed requirement.
- **Older drift.** A feature change under `api/` meets a "three CI jobs" line that has been wrong since a workflow change last month. Correcting it is a kept fact, but this change didn't make it untrue, so it doesn't ride: it is handed back, and on its own upkeep branch it is written as a fact.
- **A changed requirement.** A change edits the `src/` row to owe `test:all` instead. What an author owes changed, so that edit leaves this change for its own pull request, and this change is graded by the row as it stood.
- **A baseline that only tightens.** A lint baseline allows 14 violations; the change fixes two and lowers it to 12, with the same check, paths and units. A case it allowed before can now fail and none it rejected can pass, so it rides.
- **A baseline whose kind can't be shown.** The same baseline goes to 12 while one exemption's path pattern also changes. Whether a case it rejected before now passes can't be shown from the diff, so it counts as a changed requirement and is its own pull request.

## When to stop

Stop when every changed path and planned edit is placed as a rule file or not, with what decided it; whether the branch also changes product code is decided with its paths; and each edit has its class, the evidence that decided it, and, for a kept fact on a branch that also changes product code, whether this change made it untrue from the two reads above.
