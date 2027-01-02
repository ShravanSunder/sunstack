# Publish PR

This reference owns local branch and diff verification, Main-authored PR descriptions with Mermaid diagrams, and verified publication or update of a GitHub pull request.

Expected inputs: exact GitHub repository, branch and intended base, publication scope (open new PR, update existing PR body, or push branch), available grants, and verified delivery evidence or proof gaps.

Return: the verified branch, remote, base, head SHA, and scoped diff; the Main-authored public-safe PR body and Mermaid diagram; and the verified GitHub publication receipt (PR URL, number, base, head, and confirmed body match) or exact blocker.

Complete when: the branch and diff match the intended base and head, the body and Mermaid diagram pass the checks below, public-safe redaction holds, and any granted publication is confirmed by a live readback from GitHub.

## 1. Verify local branch and scoped diff

Before pushing or opening a PR from a local checkout:

1. Check current branch, tracking upstream, intended remote, intended base branch, and current `HEAD` SHA.
2. Inspect the decisive diff against the intended base (`git diff <base>...HEAD` and `git log <base>..HEAD --oneline`) so every claim in the PR body rests on current code.
3. Ignore unrelated dirty files unless they change the scope, proof, or commit being pushed; stop if tracked changes belonging to the PR are uncommitted or the target remote/base does not match the request.

## 2. Author the PR body and Mermaid diagram (Main owns authorship)

Main authors every new or rewritten PR description directly from the current diff and verified proof. Keep an existing PR body unchanged when it is still accurate and meets the request.

Cover four essentials concisely for reviewers:

- **Why:** the problem, trigger, or owner need the change addresses.
- **What changed and important effects:** key behavioral, contract, or boundary changes and anything reviewers must watch closely.
- **Proof and gaps:** exact commands, tests, or observations run on the current head, plus any unverified behavior named plainly.
- **Proportionate Mermaid diagram:** include one fenced `mermaid` block showing one actual changed relationship — such as a new decision branch, a moved ownership handoff, or a changed data/schema relationship. Use before-and-after when the contrast is the point. Keep node labels short and explain the consequence in adjacent prose.

Reject file-list flowcharts (`file A -> file B -> file C`) and generic PR-workflow boilerplate: a diagram that could sit unchanged on any other PR fails the description check.

Compact example (retry branch added in a worker):

```mermaid
flowchart LR
  Call["Upstream call"] -->|"5xx / timeout"| Retry["Exponential backoff (max 3)"]
  Call -->|"4xx"| Fail["Return error immediately"]
  Retry -->|"exhausted"| DeadLetter["Enqueue dead-letter item"]
```

Follow repository-specific PR templates when the repository requires one; otherwise do not add fixed boilerplate headings or empty receipt tables.

## 3. Check safety, publish via structured inputs, and read back

1. **Public-safe check:** verify the outgoing title, body, and diagram contain zero resolved secrets, raw vault references, credential paths, account UUIDs/emails, or private operational logs.
2. **Diagram preview:** preview Mermaid rendering where local tooling supports it; note plainly if no renderer was available rather than claiming visual verification.
3. **Structured publication:** pass the reviewed body through structured inputs (`gh pr create --body-file <file>` or `gh pr edit <PR> --body-file <file>`, or stdin `--body-file -`), never unescaped shell string interpolation of untrusted text. A delegated runner may collect named evidence or publish the exact reviewed body file when granted, without rewriting Main's prose or diagram.
4. **Live readback:** read back the published PR metadata (`gh pr view <PR> --repo <owner/repo> --json url,number,baseRefName,headRefName,headRefOid,body`) and confirm the published target, head SHA, and body match the reviewed content.

## 4. Stacked PRs

IF the change builds on one that has not landed, load `../../../shared-references/work-order.md` and return its base, or why it is not stacked. Building on an open pull request needs no separate approval; splitting one deliverable into several does.

Plain branches are enough: start from the lower branch, open the pull request against it (`gh pr create --base <lower-branch>`), and when the lower one lands, point the upper one at the main branch, merge the main branch into it, and check that it shows only its own part and still works.

Where the `gh stack` extension is installed, it does the same for a linear stack in one repository (each PR bases on the layer below, with trunk at the bottom). Worktrees own parallel independent tracks; `gh stack` owns one dependent chain, and parallel tracks use separate stacks.

- Lifecycle: `gh stack init` -> `gh stack add` per slice -> `gh stack submit`. Navigate with `view`, `up`, `down`, or `switch`. After editing a lower layer, run `gh stack rebase` then `gh stack submit` (reference: https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands).
- Draft state: `gh stack submit --auto` opens new PRs as drafts unless `--open` is passed. After submitting, check each PR's draft state and mark one ready with `gh pr ready` only when it is meant for review now; Main judges readiness.
