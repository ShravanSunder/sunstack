# False Confidence

This reference owns eight ways a green test proves less than it seems. Each is a reason to look harder at one test and never a verdict on it. Expected input: one candidate test and the failure its assertions were found to detect. Return: the way it matches with the line that shows it, or none.

## Eight ways

- **It marks its own homework.** The expected value is produced by the code being tested: the same function called again, a value read back from the object under test, a snapshot nobody compared with the contract. Ask where an expectation could come from that the code didn't write.
- **The stand-in is what passed.** A mock returns the very result the test is named for, or the test asserts on something only the double does. Take the double away in your head: is there anything left to fail?
- **It is refused at the wrong door.** A rejection case fails an earlier check than the one it names, or one row of a table never reaches the branch it is listed under. Confirm which condition refused it.
- **It checks the label and not the contents.** The assertion is about what the code declares (an export exists, a flag is set, a call has a certain shape), and the path that declaration promises is never run.
- **It is the same case told again.** One scenario appears once per layer, host or provider, and the copies differ in nothing that could fail differently. Tests that differ in transport, storage or lifecycle are not copies.
- **The test is the only caller.** A function, export or hook exists because a test uses it. The proof belongs where real callers enter. The unused piece is a candidate to retire, once nothing outside the repository is found to call it and no published contract names it.
- **It compares text as text.** Wording, class names or layout are matched as strings, so it breaks on a rewording and passes on a broken screen.
- **It restates a type.** It can fail only if the compiler has already failed.

## What still earns its place

Some tests look static and guard a real promise: bytes on the wire, a stored format, a migration, a default that others rely on, a security rule, a boundary between modules. An exact value can be the whole contract. Ask whether the test would keep passing through a rename inside the code and still fail when a promise to someone outside it is broken. Resembling the implementation is no ground for removal.

## A finding, badly and well

Badly: "`rejects_expired` and `rejects_expired_token` are obviously the same test." Neither was opened. One of them might be the only test that goes through token refresh.

Well: "Both call `authorize` with a token past its expiry and assert `Expired`. The second goes through the request handler, which passes that error through unchanged (handler line 40), so it can't fail in any way the first doesn't. It has one case the first lacks, a token with no expiry field. Recommend: combine, carrying that case into the first."

## When to stop

Stop when the candidate has one of the eight with its line, or none, and say which. A match feeds the recommendation in the main path and settles nothing alone.
