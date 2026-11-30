# Merge and Verify

This reference owns fresh merge-readiness assessment, owner-condition matching, Main's exact-head execution go-ahead, head-guarded merge or merge-queue execution, uncertain-response reconciliation, and distinct terminal handbacks.

Expected inputs: exact GitHub repository, PR number, base and observed head SHA, owner's explicit merge or queue grant and conditions (if any), approved merge method (when merging), delivery and review evidence, and runner identity.

Return: current gate evidence on the live head, material risk and worst plausible break, authorization status, any verified execution receipt (method, head SHA, merge commit SHA or queue state, timestamp), exact gaps, and one terminal handback label.

Complete when: live GitHub state matches the reported head and base, every owner condition is accounted for on fresh evidence, any granted mutation used a server-side head guard and live post-action readback, and the handback carries one exact terminal label with evidence and gaps.

## 1. Verify fresh readiness on the live head

Immediately before any readiness claim or execution go-ahead, re-read live GitHub state for the exact repository and PR (`baseRefName`, `headRefOid`, `isDraft`, `mergeable`, `mergeStateStatus`, required status checks, review decision and individual reviews, paginated unresolved `PullRequestReviewThread` count, and current PR body).

Check every gate against the live head SHA:

- **Checks:** every required check succeeded on the current `headRefOid`. A declared repository policy with zero required checks can satisfy this gate; unknown check policy or missing evidence stays open.
- **Reviews and feedback:** required approvals hold on the current head, no unresolved actionable review threads remain, and no request for changes is open.
- **Delivery and body accuracy:** PR is not draft, mergeability is not conflicted or blocked, the PR body still reflects the current head's diff, and any assignment-required independent review or proof gate is satisfied.
- **Risk statement:** before claiming ready or authorizing execution, state the material risk, the worst plausible thing that could break if merged now, and any unverified gaps.

Any new commit, base change, reopened thread, or newly failing check invalidates prior readiness and requires reassessment.

## 2. Match owner conditions and issue an exact-head go-ahead

Readiness never grants merge authority. Reject the rationalization `"CI is green and the owner wants this shipped, so I'll merge or enable auto-merge"`: without explicit owner merge or queue authority for this PR, stop at `ready and unmerged`.

When the owner has granted merge or queue authority (including conditional grants such as `"merge when Ada approves and preview passes"`):

1. Match every condition in the owner's grant against fresh live evidence at the current `headRefOid`.
2. If any condition is unmet, stale, or unknown, hold the action (`blocked` or `ready and unmerged`) and name the exact missing evidence.
3. Once all conditions hold on fresh evidence, Main issues an **exact-head execution go-ahead** pinning: exact `owner/repo`, PR number, `base`, `headRefOid`, operation (`direct-merge` or `enqueue`), and approved `merge_method` (`merge`, `squash`, or `rebase` for direct merge).
4. A later head may carry the same work-wide owner grant, but requires fresh readiness evidence and a new exact-head go-ahead from Main.

## 3. Execute with a server-side head guard

The runner rechecks the pinned head and conditions immediately before mutating. If any gate or the head SHA changed, abort the mutation and return to Main. Never bypass branch protection (`--admin`), delete branches as an unrequested side effect, or arm auto-merge implicitly.

- **Direct merge:** use GitHub's explicit REST merge endpoint with the verified head SHA and approved merge method:
  ```sh
  gh api -X PUT "repos/${owner}/${repo}/pulls/${pr}/merge" \
    -f sha="${head_sha}" \
    -f merge_method="${merge_method}"
  ```
  Apply public-safe redaction to any custom commit title or message. A direct merge failure returns to Main; never convert a failed direct merge into a queue submission or an auto-merge request.
- **Merge queue (distinct authorization):** when the repository uses a merge queue and Main authorized queue submission explicitly, use GitHub's GraphQL `enqueuePullRequest` mutation with the PR node ID and `expectedHeadOid` (avoiding `gh pr merge`'s documented behavior of enabling auto-merge on queue-backed PRs with pending checks):
  ```sh
  gh api graphql \
    -f query='mutation($prId: ID!, $headOid: GitObjectID!) { enqueuePullRequest(input: { pullRequestId: $prId, expectedHeadOid: $headOid }) { mergeQueueEntry { id state position headCommit { oid } } } }' \
    -f prId="${pr_node_id}" \
    -f headOid="${head_sha}"
  ```
  Queue admission is its own outcome (`queued`). When commissioned to watch until landed, continue observing until the PR merges, is evicted from the queue, or is cancelled.

Never claim a server-side head guard locks live comments or approvals; report the time-of-check window honestly when late feedback could arrive between the pre-action read and the API call.

## 4. Reconcile uncertain outcomes and read back

- **Never retry blindly on timeout or transport error:** if a merge or enqueue call loses its response or returns a 5xx/timeout, re-read live PR state (`state`, `mergedAt`, `mergeCommit.oid`, `headRefOid`, and GraphQL `mergeQueueEntry` when queued) from GitHub first. A lost response where live state shows `MERGED` with a recorded `mergeCommit.oid` is `merged`, not a failure to retry.
- **Post-action receipt:** after a direct merge, confirm `state == MERGED`, `mergedAt`, reported head SHA, and resulting `mergeCommit.oid` from a fresh GitHub read. After enqueue, confirm the queue entry ID/state (and final merge or eviction when watching until landed).
- **Handback:** end every readiness, merge, or queue handback with the shared fields and applicable outcome label (`ready and unmerged`, `queued`, `merged`, `cancelled`, `timed out`, or `blocked`) defined in `SKILL.md` Step 5, including the risk statement and merge/queue receipts.
