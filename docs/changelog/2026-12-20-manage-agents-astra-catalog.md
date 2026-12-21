# 2026-12-20 Replace Terra and Sol with OpenAI Astra (6.3+) in `practices-manage-agents` (`sunstack-workflow-v2` 0.26.2)

- Bumped `sunstack-workflow-v2` `0.26.1 -> 0.26.2` across plugin and marketplace manifests.
- Removed OpenAI Sol everywhere and removed OpenAI Terra from Implementation in `practices-manage-agents`; moved OpenAI Astra out of Ask-first into the default tables with an explicit floor note (`OpenAI Astra` always means Astra `6.3+`; never use Astra `<6.3`).
- Lead default is `Gemini Neon` (`high`, owner may pick other models); Implementation and Independent review list `OpenAI Astra`, `Claude Opus`, and `Gemini Neon` at `high`; Verification lists `OpenAI Astra` (`high`) and `Gemini Neon` (`high`), plus `OpenAI Astra` (`medium`) or `OpenAI Terra` (`high`) for browser/UI verification only; Operator is unchanged (`OpenAI Luna` / `Gemini Hydrogen` `high`).
- Added native-child model inheritance (never downgrade below parent's authorized model) under `Parent-owned native tasks`, removed duplicated model names from `references/delegation-examples.md` and `plugins/sunstack-workflow-v2/AGENTS.md` so `SKILL.md` is the single owner, and added `v2-manage-agents-catalog-contract.test.ts`.
- Validation: `sunstack lint` (`0 error(s), 0 warning(s)`), `pnpm --dir tests/skills typecheck`, contract tests (4/4 files), `claude plugin validate .`, and `git diff --check`.
- Refresh status: installed plugin caches not mutated before merge; refresh after PR merge.
