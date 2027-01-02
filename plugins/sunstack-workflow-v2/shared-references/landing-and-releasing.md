# Landing and releasing

This reference owns the last look before a change lands, is deployed or is released. Whoever lands it uses it: the Lead for its own job, or somebody who lands for several Leads.

Expected input: the change with its exact commit, the Lead's acceptance, and the target.
Return: the permission that covers it; what you saw in the change and in the real thing; then the verified result, or what is missing and who supplies it.

## Permission

The owner allows landing, deploying and releasing: with a standing permission, with a release process they approved, or for this one. Green checks are no permission, and neither is the number of pieces that wait. A permission covers what it names; for that, don't ask again. "Finish it" or "carry on" names no release.

Before production, the change has been tried on a target where nobody is harmed. Trying it there is your work once the owner's permission or the repository's `RELEASE.md` covers that target.

## Look at it yourself

MUST load `sunstack-dev:principle-verify-before-accepting` and return each claim with what you opened:

- **The change.** Is it built the way this repository and the owner want it? Read the repository's rules from its main branch now.
- **The real thing.** Somebody used it on a real target at this commit. For a screen, look at the screen; the Lead's two verdicts on it both pass for this commit, or the owner accepted the gap.
- **The Lead's completed acceptance and the clean independent review,** both for exactly this commit.
- **Who built, checked and reviewed it.** MUST load `../skills/practices-manage-agents/SKILL.md` (`### Sidekick provenance`) and return each seat's session, model and lineage check, or the owner's waiver.
- **Nothing quietly left out.** Anything deferred was already a separate piece in the plan, or the owner decided it. A change that was narrowed on the way and renamed goes back.

## Order across repositories

First the side that receives learns to understand the change and goes live; then the side that sends it. When something goes away, first nobody uses it any more. Numbers that only one change can have are given now, at landing. That makes a new commit: the Lead and the Reviewer look at the difference, so that both stand for the commit that lands.

## Do it

- IF it is a pull request, load `sunstack-dev:practices-wrapup` and return its fresh gate evidence, the authorization and the verified outcome.
- IF it is a deploy or a release and the repository has a `RELEASE.md`, read it at the commit you release and return the last gate passed, or the one that stopped you.

**Complete when** the result is seen where it should be, or the one thing that is missing has gone to whoever can supply it, and the other work goes on.
