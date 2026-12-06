# Write Tests That Can Fail: example scenarios

Each scenario is a real or realistic case: what happened, the move it teaches, and the better design. They run from the simplest to the hardest. Read them for one whose failure class is your case's, and return one of two outcomes: that scenario, with the assertion or probe its move gives you that decides your test; or that no scenario applies, with the assertion or probe still to be found named as the open question. A scenario that only resembles your case on the surface is not a match, and is not to be forced onto it.

## The test that slept

**What happened.** A test started a background job, slept two seconds, then checked the result. It passed locally and flaked in CI whenever the machine was busy. The owner wanted no more tests that depend on the clock.

**The move.** Wait on a signal, not the clock.

**Better.** Control time with an injected clock where the logic depends on time, and wait for the job's completion event with a bound where it depends on another process. The test now fails only when the job is wrong, and fails fast when it hangs.

## The rejection nobody tested

**What happened.** A feature was reported green for rejecting malformed markers and wrong descriptors. Reading the tests showed only positive scenarios: nothing ever sent a malformed marker.

**The move.** Rejections are scenarios too.

**Better.** One test per rejection the claim names, each sending the bad input and asserting the refusal the caller sees. "The test file passes" was never coverage of the cases it didn't contain.

## The formatter text

**What happened.** Telemetry tests matched the formatted log line. On a different CI host the formatting changed and two tests failed, while the structured fields the contract required were correct all along.

**The move.** Assert the contract, not a representation of it.

**Better.** Capture the emitted fields with a typed test recorder and assert the fields. The test now fails when a required field is missing, and only then.

## The red that wasn't

**What happened.** Several "red before green" runs were red because the test file wasn't discovered, a test was skipped, or setup threw an unrelated error. None of them failed because of the behavior under test.

**The move.** Read the failure before counting it.

**Better.** A valid red fails because of the intended wrong behavior (the old code, the fix removed, or a deliberate break at the owner), whether that shows as a failed assertion or the subject throwing. A red caused by anything else is a broken test run, and says nothing about the test.

## Setup-red, green, break, restore

**What happened.** The first run failed to import the subject. After setup was repaired, the existing behavior passed. A deliberate owner-local break then produced the intended assertion failure; restoring it returned green. The report called that tests-first proof of a fixed defect.

**The move.** Report what each run showed, in the order it ran.

**Better.** Report what occurred: setup failure, existing green, deliberate break caught, restored green. Only the break run shows sensitivity to the named wrong behavior. Without a red observed against the pre-fix code, a pre-existing defect and tests-first order stay unobserved; the import failure is not that red.

## The tax helper on both sides

**What happened.** An invoice test computed its expected total by calling the production tax helper, then compared it with the invoice's total. A bug in the helper's rate changed both numbers the same way, and the test stayed green. Moving the same comparison into an end-to-end test changed nothing.

**The move.** Take the expected value from somewhere independent.

**Better.** Assert a literal from the published tax table for a few representative amounts, or a property the rule implies. Then apply a deliberately wrong rate once and watch the test fail.

## Per-pane order versus global order

**What happened.** A delivery contract preserves order inside each pane. The test expected `A1, B1, A2, B2` across both panes, so a correct scheduler delivering `B1, B2, A1, A2` failed. Reversing `A1, A2` inside pane A was the defect the test needed to catch.

**The move.** Check both sides of the assertion: reject the forbidden order and allow a different permitted schedule.

**Better.** Observe real arrivals and compare each pane's sequence with its exact contracted sequence. The reversed A sequence fails; either cross-pane schedule passes. If the contract instead promises a global sequence, assert that sequence exactly. The contract decides which order matters, not whichever order the first run happened to produce.

## The wrong first responder

**What happened.** A native Escape test expected the text field itself to become the window's first responder, and failed. AppKit correctly makes the text field's field editor the responder.

**The move.** A wrong oracle is its own bug.

**Better.** Assert what the platform does: the text field's current editor holds focus. Check an expected value against the real boundary's documented behavior before "fixing" code to match it.

## The expectation that moved with the code

**What happened.** A change made cancellation stop refunding the unused part of a month. The same change edited the test: the expected refund went from `12.50` to `0.00`, under the message "update test". Nothing in the pricing policy had changed; the author had misread a ticket about a different plan. The test went from catching the defect to certifying it.

**The move.** An oracle changes when its source changes, with the source as evidence.

**Better.** The expected refund comes from the policy's worked example. When the test goes red, find out which is wrong: the code, or the expectation's reading of the policy. Change the expectation only with the changed policy line, or the proof it had been misread, cited in the same change. Here there was neither, so the red was the code's.

## The field the schema didn't know

**What happened.** The Swift side added an optional field to an event. The web side's strict schema didn't declare it, so the worker rejected the frame and broke the recovered stream. Unit tests on each side passed, because each side tested its own types.

**The move.** The wrong behavior sets what must stay real.

**Better.** "The consumer rejects what the producer sends" can only fail a test that feeds the real producer's serialized event to the real consumer's schema. Update both schemas together and keep that test. Because recovering the stream was also part of this feature, its transport and recovery tests stayed as well; a field change alone wouldn't need them.

## The suite that ran everything through the browser

**What happened.** Team invitations had forty end-to-end tests: every rule (an invite expires after seven days, a member can't invite an admin, a second invite to the same address replaces the first) was driven through a browser against the full stack. The suite took twenty minutes, flaked weekly, and when a rule broke, the failure said only that a page didn't show the expected text.

**The move.** Above the floor, choose the cheapest honest layer: no layer has a quota.

**Better.** Lay the same claims out by what each one needs to stay real:

- **Where a rule alone can be wrong** (p95 under 25 ms, ideally under 10): the rules as functions over invitation values with a controlled clock and literal dates. Expiry at the boundary, role limits, replacement, malformed addresses. Each failure names the rule.
- **Where storage, the queue or a transaction can be wrong** (p95 under 250 ms, ideally under 100): an invite is stored and its email job enqueued through the real database and queue; accepting a link adds the member in one transaction. The email provider is a double that honors its real contract, including a rejected address.
- **Where only the whole stack can be wrong**: an admin invites someone, the invitee follows the link, and lands in the workspace with the right role. These journeys prove the wiring only the whole stack shows, not the rules again.

Forty browser tests became about thirty unit tests, five integration tests, and two journeys. Nobody aimed at those numbers; they are what the claims needed. The suite runs in under a minute, and a broken rule fails at the unit test that names it.

## The run that never reached the boundary

**What happened.** A store was reported covered by a generated campaign: thousands of operation sequences, all green, cited as proof that a write at the size limit is refused. A literal test beside it asserted that the limit constant was 1,024, and it was green too. When someone counted, the generator had drawn payloads of up to 256 bytes, so no sequence had ever offered a write at the limit. A write of exactly the limit was accepted and truncated, and that shipped.

**The move.** Pin the boundary, and count what ran after the assertion that judges it.

**Better.** One pinned case writes one byte under the limit and asserts it is stored whole; another writes exactly the limit and asserts the refusal the caller sees. The generated test counts "refused at the limit" right after that assertion and fails when its generated count is zero; widening the payload range past the limit gave it hundreds. The report gives the pinned and the generated counts apart. The test of the constant leaves only as redundant: with the limit moved down the first pinned case fails, and with it moved up the second does, and both were seen to. Until that is shown, it stays.

## The reset link that worked twice

**What happened.** A password-reset link was meant to work once. Its test used the link, then used it again, and asserted the second use was refused; it passed. In production, two near-simultaneous requests both succeeded, because the code checked "unused" and then marked it used in two steps.

**The move.** When the wrong behavior is a race, the interleaving has to stay real.

**Better.** Force the bad order through a seam you control: hold the first request after its check, start the second, and wait, with a bound, until the second has read the link's state or is blocked behind the first. Then release the first without waiting for the second to finish. Await both with a bound, and assert exactly one success and one refusal. On the two-step code both read "unused" and both succeed, so the test fails. Once the check and the write are one atomic update, the second is blocked until the first finishes and then sees "used": one success, and no deadlock, because the test never waits on a request that correct locking is holding. If the fix removes the gap the seam held, move the seam to where the two requests still overlap, and confirm it still fails the old code. A sequential test can't see the race, and a stress loop that fires many requests at once finds it only by luck.
