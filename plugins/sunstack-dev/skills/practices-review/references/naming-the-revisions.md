# Naming the Revisions

This reference owns how the practice names the commit the rules are read from, whether that commit may grade the diff under review, the comparison when none was given, and the source receipt. Expected inputs: step 1's candidate ID and comparison ID (or "none given"), and the checkout with the guard already established. Every command here takes the form step 1 gives, written short as `git <command>`. Return: the policy revision's ID, the comparison step 4 uses, and the source receipt; or a trust gap saying which case it was, with the receipt as far as it was reached; or unsupported input naming the command and its exit.

The rules are never read from the change, and the run names where it read them. That is the whole promise; its limits are stated once, in the practice's opening.

## Two steps: choose the commit, then decide whether it may grade this diff

The policy revision is chosen by one rule: the one best common commit Git finds between the candidate and the default branch's remote-tracking ref, in the history this working copy holds. That is their single merge base; the two usually share many older commits, and the merge base is the newest of them that both reach. It is not always where the branch began: when the branch's early commits are already in the held default branch, the merge base is the newest of them. Nothing your caller says enters that choice: no commit, default branch, remote, destination, stack bottom or arrival. The comparison is never used to choose it either.

Then one check links the two: the policy revision grades only a diff that starts at it or after it. It must be the comparison, or an ancestor of the comparison. When it isn't, the reviewed range holds the policy revision, so the rules would come from inside the change: that is the trust gap "the rules' commit is inside the reviewed change". Commits the change merged in from the default branch count as inside the range too. The touched paths are still listed and the change is still investigated. The return may name the narrower range that would grade: a comparison at the policy revision or after it. It says plainly that the range asked for was not graded.

With no comparison given, the comparison is the policy revision and the check holds. The return then says the review covered `<policy revision ID>..<candidate ID>` only, and that earlier work on the branch already in the held default branch is not covered by this run.

Why one rule is enough for the cases that matter: every unmerged layer beneath a stacked change is outside the default branch, so the merge base sits below the whole stack, and no stack bottom needs naming. A change squash-landed but reviewed by its original commit still resolves to the commit before the squash. A change bound for another branch is graded by the rules at its merge base with the default branch, which may be old; the receipt says how the commit was chosen.

## The outcomes, in the order they are tested

Test in this order and stop at the first row that decides. Every row that continues, or counts what a command printed, names exit 0 as its condition. Any exit a row doesn't name is unsupported input naming the command and its exit, never a "no".

| # | Test | Result | Outcome |
| --- | --- | --- | --- |
| 1 | `git config --get remote.origin.url`, reading only its exit | exit 0 | go to 2 |
| | | exit 1 | trust gap: no URL is configured for `origin` |
| 2 | `git symbolic-ref -q refs/remotes/origin/HEAD` | exit 0, printing a target | go to 3 with that target |
| | | exit 1 (not a symbolic ref, or absent) | go to 4 |
| 3 | the target begins `refs/remotes/origin/` and is not `refs/remotes/origin/HEAD` | no | trust gap: `origin/HEAD` points outside `origin` |
| | `git rev-parse --verify --quiet --end-of-options <target>^{commit}` | exit 0, printing a full ID | the default tip is that ID, named by `origin/HEAD`; go to 6 |
| | | exit 1 | trust gap: `origin/HEAD` does not resolve. No fallback |
| 4 | `git show-ref --verify --quiet refs/remotes/origin/HEAD` | exit 0 | trust gap: `origin/HEAD` is not a symbolic ref. No fallback |
| | | exit 1 | absent: go to 5 |
| 5 | `git show-ref --verify --quiet refs/remotes/origin/main`, then the same for `refs/remotes/origin/master` | both exit 0 | trust gap: both `origin/main` and `origin/master` exist |
| | | both exit 1 | trust gap: neither exists |
| | | one exits 0 and the other exits 1 | resolve the one that exists with row 3's `rev-parse` command: exit 0 makes that full ID the default tip, assumed from its name; go to 6. Exit 1 is the trust gap "`refs/remotes/origin/main` does not resolve" (or `master`), naming the exact ref |
| 6 | `git merge-base --all <default tip ID> <candidate ID>` | exit 1 with no output | trust gap: no common commit found in the history this working copy holds. That is not a claim that the published histories are unrelated |
| | | exit 0, more than one line | trust gap: more than one merge base |
| | | exit 0, one line equal to the candidate ID | trust gap: the held default branch already contains the candidate commit |
| | | exit 0, one other line | the policy revision is that full ID; go to 7 |
| 7 | with a comparison: `git merge-base --is-ancestor <policy revision ID> <comparison ID>`; with none: the comparison is the policy revision | exit 0, or no comparison given | the policy revision grades this diff |
| | | exit 1 | trust gap: the rules' commit is inside the reviewed change |

Row 1's command prints the remote's address. Read only its exit: the receipt, the return and any error text never carry that address.

Compare IDs only as full commit IDs: the candidate's, the default tip's and the policy revision's, each resolved once and used everywhere after, in the merge base, the equality test, every read and the receipt.

For a trust gap in rows 1 to 5, say what would close it outside this run: a URL for `origin`, or `origin/HEAD` set in the checkout (for example `git remote set-head origin <branch>`). This practice never runs it.

On any trust gap the review still runs: the rubric is not listed or applied, the touched paths are listed when there is a comparison, and the change is investigated.

## The source receipt

The receipt holds only what was used:

- the default branch's remote-tracking ref and the full ID of its tip as the working copy holds it;
- how the default branch was named: by `origin/HEAD`, or assumed from the name `main` or `master`;
- the policy revision's full ID;
- "worked out by merge base";
- "read with `--no-lazy-fetch --no-replace-objects`";
- "not refreshed in this run; may be out of date".

On a trust gap it holds what was reached and names the row. Unsupported input returns no receipt and says why.

## Examples

- **Bad:** the top layer of a stack is reviewed at its merge base with the layer below, which weakened a rule. **Good:** the merge base with `origin/main` sits below both layers, so the weakened rule grades nothing; the comparison, the layer below, limits the diff to the top layer, and the policy revision is its ancestor.
- **Bad:** `B → C1 → C2`, where `C1` weakens a rule and has already reached `origin/main`; the review covers `B..C2` and reads the rules at `C1`, the merge base. **Good:** `C1` is not an ancestor of the comparison `B`, so it is the trust gap "the rules' commit is inside the reviewed change"; the touched paths of `B..C2` are listed and investigated, and none of it is graded. The return may say a comparison at `C1` would grade `C1..C2`. A review of `C1..C2` grades that range.
- **Bad:** the same history with no comparison given, and the return says the whole branch was reviewed. **Good:** the return says the review covered `C1..C2` only, and that `C1`, already in the held default branch, is not covered by this run.
- **Bad:** the candidate is given as `HEAD`, which is the tip of `origin/main`, and the merge base's hexadecimal ID is compared with the text `HEAD`. **Good:** both are resolved to full IDs first; they are equal, so it is the trust gap "the held default branch already contains the candidate commit".
- **Bad:** `origin/HEAD` names `origin/trunk`, which the clone doesn't hold, and the review falls back to `origin/main`. **Good:** a trust gap, "`origin/HEAD` does not resolve", with no fallback.

## When to stop

Stop when the policy revision is named by its full ID, the check in row 7 has passed, the comparison is named and the receipt is written; or when a trust gap is returned naming its row, with the receipt as far as it was reached; or when unsupported input is returned naming the command. Nothing that grades has been read yet.
