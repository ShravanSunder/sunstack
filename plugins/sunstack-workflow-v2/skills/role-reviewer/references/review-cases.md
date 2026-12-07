# Review calibration cases

Illustrative defect vs style cases across design/spec and skill targets. The code case moved to `sunstack-dev:practices-review`, which reviews code changes and diffs.

Expected inputs: a candidate finding whose defect-versus-style or false-positive boundary needs calibration.

Return: the matching case's distinction and how it classifies the current candidate.

## Design or spec case

**Defect:** a spec moves a policy into a new home and rewords it. The moved rule says the Reviewer you start differs in model lineage from the author; the policy kept elsewhere says at least one reviewer per review differs from the author or the Lead. A target written in one lineage and reviewed by that lineage and one other passes the kept policy and fails the moved one. Report both anchors and that input.

**Clean case:** the spec says the owner deferred behavior tests for this delivery and names the proof gap that leaves. Your method expects a proof route, and the spec states one at the strength the owner chose, so there is no finding.

## Skill case

**Defect:** a debugging skill now makes every hypothesis carry one of two labels, "confirmed in source" or "observed causing this failure". Its own earlier steps describe an unreproduced failure whose decisive trace is missing. That hypothesis fits neither label, so the agent must overstate it or invent a third label. Report the label list and the case the skill describes, each at its line.

**Clean case:** a later step mentions the proof check an earlier step makes. Opening both shows the later step only points to that one decision, so nothing is taught twice and there is no duplicate-home finding.
