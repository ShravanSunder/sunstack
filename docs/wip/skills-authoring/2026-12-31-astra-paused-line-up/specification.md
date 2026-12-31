# Specification

## What must be true afterwards

- **O1.** The first row of each role table is the owner's choice: Lead Gemini Neon high, Operator Gemini Helium high, Builder Gemini Neon high, Verifier Claude Opus 5.5 medium, Reviewer Claude Opus high.
- **O2.** Every Astra row says on the row itself that it is paused, and one line in the catalog says what paused means and why Astra is.
- **O3.** The Astra rows stay, so a Sidekick that already runs on Astra still has a row in the catalog when its work is accepted.
- **O4.** No sentence in the skill steers new work to a paused row, and none denies a row that now exists.
- **O5.** Hydrogen is no longer named as an Operator model.
- **O6.** Browser and UI checks have the same default as every other check, Claude Opus 5.5 medium, and no sentence steers them elsewhere. OpenAI Terra stays an allowed row for that work.

## The rule it adds, in two cases

"A row marked `paused` takes no new work until the owner lifts the pause."

| Case | What the rule says | Right? |
| --- | --- | --- |
| Where it should hold: another team's catalog pauses its cheapest model during an outage | Leads skip that row and take the next one that fits; the row is still there afterwards | Yes |
| A bad choice it never names: a Lead has a five-minute check and takes the paused model "because it is so small" | Refused: small new work is still new work | Yes |

**Verdict:** passes. That Astra is the paused model is the owner's current choice, not part of the rule.

## What follows from rules that stay

- The Verifier and the Reviewer are both Claude. That is allowed: each must differ from the Builder's family, not from each other.
- With a Gemini Builder and Astra paused, Claude is the only family left for a check outside the browser; for a browser check, Terra is allowed too. If no allowed row can be reached, the existing rule applies: the Lead stops that work and reports it.
- The owner can still name Astra for one task. The existing waiver covers it.
