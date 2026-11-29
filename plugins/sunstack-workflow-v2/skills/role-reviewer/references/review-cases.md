# Review calibration cases

Illustrative defect vs style cases across code, design/spec, and skill targets.

Expected inputs: a candidate finding whose defect-versus-style or false-positive boundary needs calibration.

Return: the matching case's distinction and how it classifies the current candidate.

## Code case

**Defect:** a function may return any valid ordering, but the test accepts one exact order, so the suite is brittle against valid behavior. Separately, a mock manufactures the expected response and the test only repeats it, so the defect can stay green. These are different failures and need different fixes.

**Clean case:** the assertions exercise the behavioral contract, cover a meaningful wrong outcome and allow legitimate variation. Keep them even if their structure is not your favorite.

## Design or spec case

**Defect:** a spec moves a policy into a new home and rewords it. The moved rule says the Reviewer you start differs in model lineage from the author; the policy kept elsewhere says at least one reviewer per review differs from the author or the Lead. A target written in one lineage and reviewed by that lineage and one other passes the kept policy and fails the moved one. Report both anchors and that input.

**Clean case:** the spec says the owner deferred behavior tests for this delivery and names the proof gap that leaves. Your method expects a proof route, and the spec states one at the strength the owner chose, so there is no finding.

## Skill case

**Defect:** a debugging skill now makes every hypothesis carry one of two labels, "confirmed in source" or "observed causing this failure". Its own earlier steps describe an unreproduced failure whose decisive trace is missing. That hypothesis fits neither label, so the agent must overstate it or invent a third label. Report the label list and the case the skill describes, each at its line.

**Clean case:** a later step mentions the proof check an earlier step makes. Opening both shows the later step only points to that one decision, so nothing is taught twice and there is no duplicate-home finding.
