# Design Rules Run and Warning Interpretation

This reference owns the design-rules lint command for file-backed v2 projects and the interpretation of its known engine gaps. Expected inputs: the project root, the project folder, a scratch directory outside the workspace, and the calling phase (`design-specification`, `design-program`, `design-verification`, or `design-review` with its mode). Return: each warning fixed, answered, dismissed as a named engine or phase gap, or recorded as a candidate finding, plus any refusal or `incomplete` coverage gap.

## Command

Run read-only, keeping reports outside the workspace. Reviewers pass `<the project folder>`; authors pass `<the project folder>` for a whole-project check, or the specific edited design page when scoping tightly:

```sh
pnpm dlx @sunstack/cli@0.11.0 lint --config <this plugin's root>/skills/design-review/rules/design-documents.config.json --root <the project's root> --report <scratch>/design-lint.json <the project folder>
```

## Interpreting Warnings and Known Engine Gaps

The design rules check that each entity defined on a page has a row under `id="bindings"` on that same page, and that each link's `#fragment` resolves to an HTML `id`.

- **Record-placement links (engine gap):** the link rule cannot yet see a record placement (`data-design-record` or `ex-section-item record`) as an anchor, though Demistify generates one there. For each link warning, open the linked page: if it holds `data-design-record="<the fragment>"` or `ex-section-item record="<the fragment>"`, dismiss the warning as this known engine gap and never add an `id`; otherwise the record is not placed there and the link is broken.
- **Cross-page entity bindings (engine gap):** whenever the scan includes a Specification page and a registered Program Design page exists (across `design-program`, `design-verification`, post-Program `design-specification`, and `design-review` modes), the binding rule cannot yet read across pages. Check each entity the Specification page defines against the registered Program Design page's `bindings`: if a row exists there, dismiss the Specification-page warning as this known gap and never add a second binding table; if no row exists there, treat it as a finding even if a Specification-page row made the rule pass. A second binding row for an entity on the Specification page is a duplicate binding home and is always a finding. If the Program Design page cannot be read, record an input gap.
- **Expected pre-Program warning (`design-specification` / `specification-only`):** before Program Design exists, a binding-row warning on the Specification page is expected; set it aside without adding binding rows there.
- **Other warnings and incomplete runs:** every other warning is actionable (authors fix or answer it before returning; reviewers treat it as a candidate finding anchored on its rule's standard and verified at its anchor in `design-review` step 8). A pass says only that the row or link exists; the binding or link itself is still judged semantically. A run that is refused, `incomplete`, or cannot start is a coverage gap for those rules and cannot support `ready`.

Complete when every reported warning has been fixed, answered, dismissed with its opened placement/binding anchor, or recorded as a finding, and any unrun/incomplete rule is named as a coverage gap.
