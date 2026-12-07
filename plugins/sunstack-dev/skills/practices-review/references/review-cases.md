# Review calibration cases: code

Illustrative defect-versus-style cases for code findings. The design, specification and skill cases stay with the reviews that judge those targets.

Expected inputs: a candidate finding on a code change whose defect-versus-style or false-positive boundary needs calibration.

Return: the matching case's distinction and how it classifies the current candidate.

## Code case

**Defect:** a function may return any valid ordering, but the test accepts one exact order, so the suite is brittle against valid behavior. Separately, a mock manufactures the expected response and the test only repeats it, so the defect can stay green. These are different failures and need different fixes.

**Clean case:** the assertions exercise the behavioral contract, cover a meaningful wrong outcome and allow legitimate variation. Keep them even if their structure is not your favorite.
