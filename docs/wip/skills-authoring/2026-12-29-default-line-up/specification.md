# Specification

## What must be true afterwards

- **O1.** The first row of each role table is the default for new Leads: Lead Gemini Neon high, Builder OpenAI Astra medium, Verifier Gemini Neon high, Reviewer Claude Opus high.
- **O2.** A Sidekick that is already assigned keeps its model and effort.
- **O3.** The rule on families comes before the default, as it does today.
- **O4.** The first paragraph of the catalog states the same rules as before, as a list.
- **O5.** Where the text said "the Sidekick rule", it says what that means.

## The rules, each in two cases

| Rule | Where it should hold | A bad choice it never names | Verdict |
| --- | --- | --- | --- |
| The first row is the default for new Leads | A documentation project with one Builder: Astra medium. | A Lead that takes the Opus row because "it is stronger for this task", with no reason from the job. Refused: that is not the first row and nobody asked for it. | Passes. The line-up itself is the owner's adopted choice for their own projects, not a general truth. |
| A waiver covers only what it names, for one task | The owner allows Terra for one browser-heavy Builder task: the family rule still holds. | "They let me use Opus on Monday, so I use it for this one." Refused. | Passes |

The other bullets of the paragraph state rules that already stood there. Each was compared with the old text:

| Old | New | Same rule? |
| --- | --- | --- |
| rows for both Sidekicks and native tasks, by responsibility and span, within grant and host | the first sentence | yes |
| only models in the role tables without asking; Lead's model owner-chosen | "Allowed without asking" | yes |
| assigned Sidekick keeps model and effort | "Default" | yes |
| lineage means provider family | "Lineage" | yes |
| nothing fits: stop, report, don't substitute | "When nothing fits" | yes |
| waiver relaxes only lineage or authorizes a named model for that task; "the owner may name an override" | "Owner waiver" | yes, after two corrections: the first draft lost the owner's right to set another effort, the second their right to name a model that is listed only for another role |
| Astra means 6.3 or later | its own quoted line | yes |

## What went back to the text on `main`

- **The commission sentence and the stop rule** in `role-lead/references/working-with-builder.md`.
- **The line on browser checks.** The sentence before it already requires another family than the Builder's, so the preference never applies when it would break that. No gap was found.
- **The exception for Claude as Reviewer** in the plugin's `AGENTS.md`. It described one week.
