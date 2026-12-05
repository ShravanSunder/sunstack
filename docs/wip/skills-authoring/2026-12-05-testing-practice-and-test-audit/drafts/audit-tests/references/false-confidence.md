# False Confidence

This reference owns the patterns that make a test look like proof when it is not. Each is a reason to investigate one test, never a rule that removes it. Expected input: one candidate test and what its assertions were found to detect. Return: the pattern it matches with the line that shows it, or none.

## The patterns

- **The expected value comes from the code under test.** The assertion compares the result with the same helper's output, a fixture copied from production data, or a value with itself. Look for an expectation that comes from the contract instead.
- **The harness does the job.** A mock supplies the behavior the test is named after, a fixture provides the ordering or acknowledgement production must generate, or the assertion reads a store the real path never writes.
- **The wrong cause goes red.** A rejection case is refused by a different guard than the one it names, or a row in a parameter table never reaches the branch it is about. Check the condition that failed, and not only that something was refused.
- **A declaration posing as behavior.** A search of the source, a list of exports, a capability flag or the shape of an internal call is asserted, while the path the declaration promises is never driven.
- **One proof repeated.** The same scenario runs through a private helper and its caller, or once per provider, host or adapter with nothing specific to each. Distinct transport, storage and lifecycle risks are different proofs; the same case under another file name is the same one.
- **A test keeping code alive.** A helper, an export or an injection point exists only because tests call it. The proof belongs at the real entry point, and the abandoned mechanism goes with the test.
- **Presentation as strings.** Wording, class names or layout are asserted as text. The test breaks on every edit and passes when the screen is wrong.
- **A type restated.** The assertion can fail only if the compiler failed first.

## What still earns its place

A test of bytes on the wire, a stored format, a migration, a default others rely on, a security rule or an architectural boundary protects a contract even when it looks static, and an exact value can be the whole point of a protocol. Ask whether the test would survive a rename inside the code and still catch a broken promise to someone outside it. Looking like the implementation is no reason for removal on its own.

## Good and bad

Bad: "These two tests have nearly the same name, so one is a duplicate." Nothing was opened, and one of them may be the only test that reaches the retry path.

Good: "Both tests drive `submit` with an expired token and assert the same refusal. The second runs through the HTTP layer and adds nothing the first can't show, because the layer passes the error through unchanged at line 40. Keep the first; move the second's one unique case, the missing header, into it."

## When to stop

Stop when the candidate has a pattern with its line, or none, and say which. A pattern found is an input to the decision in the main path; it decides nothing by itself.
