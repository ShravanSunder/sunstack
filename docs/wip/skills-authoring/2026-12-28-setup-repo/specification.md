# Specification

## What the skill must do

- **O1.** `AGENTS.md` names every file of the set with who reads it and when, in one table near its top.
- **O2.** The check runs in both directions: every file is named, and every named file exists.
- **O3.** Claude Code receives `AGENTS.md`: the root `CLAUDE.md` is a link to it or imports it.
- **O4.** Each file is written by the practice that owns it, from this repository's own sources.
- **O5.** A rule that stands twice gets one home. A removed rule has a new home or an owner decision.
- **O6.** The merge rule is read from both places the host keeps it and compared with the jobs of a recent pull request. It is changed only when the request covers it.
- **O7.** The run changes nothing before the whole check is written down, and it stays off branches with product code.
- **O8.** `docs-maintain` says what `VERIFICATION.md`, `RELEASE.md` and `AUTOMATIONS.md` hold, where their facts come from, and that unwritten approval and rollback rules are the owner's.
- **O9.** A review or verify skill is there only where its own practice calls for one.

## The rules it teaches, in two other cases

| Rule | Where it should hold | A bad choice it never names | Verdict |
| --- | --- | --- | --- |
| A file `AGENTS.md` does not name counts as missing | A Python service with a careful `RELEASE.md` that nobody linked: found and named. | A link only from the README. Refused: agents don't always read that. | Passes |
| Does the rule hold everywhere, or only here? | A data team's "never load on Mondays": only here, so it stays in the file. | A `VERIFICATION.md` that explains what a good test is. Refused: true everywhere. | Passes |
| Every repository has the five root files | A library that is never deployed: `RELEASE.md` says so in one line. | Leaving `AUTOMATIONS.md` out because CI is "obvious". Refused. | Passes, for repositories whose owner adopts this set; other homes named by a repository's instructions stay |
| Facts come from this repository | A second mobile app: its steps come from its own workflow file. | The Router's release steps pasted and renamed. Refused. | Passes |

## The text

- `setup-repo/SKILL.md`: about 970 words, no references. The full text goes to the owner and the reviewers with this design.
- `docs-maintain/references/doc-roles.md`: four rows in the role map and one section of 280 words. Its `SKILL.md` lists the files in its inventory.
- The plugin descriptions and the README row gain the words "repository setup".
