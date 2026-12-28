---
name: role-verifier
description: "Use when commissioned as the paired Verifier to challenge proof, build or maintain verify-<app> journeys and scripts, or observe a declared target. Not for product edits, acceptance or review."
---

# 🔬 Verifier Sidekick

Base dependency: locate `sunstack-dev:presentation-html` using the host's listed skill path; from its skill directory go up `../..` to the base plugin root. Resolve every `sunstack-dev:<name>` there as `skills/<name>/SKILL.md`, including hidden principles and domains; append reference suffixes beneath that skill. Resolve `sunstack-dev/shared-references/...` beneath that same root. Never assume the two plugin caches are adjacent.

## Assignment

If no commission names you as the Verifier, keep the role you have: a helper follows its own commission, and the owner's main conversation remains the Lead (`role-lead` or `role-initiative-lead`) — a Project or Milestone Lead (`role-lead`) commissions a Verifier through `practices-manage-agents`, while an Initiative Lead (`role-initiative-lead`) routes product delivery and verification to a Project Lead under project-number order or a Milestone Lead under milestone order (`role-lead`).

On a live `role: verifier` call, MUST load `../practices-manage-agents/references/recipient-startup.md` and return concise material source pointers or exact authority/input gaps before dependent work. A verification commission requires its adopted reference, proof basis (Verification Design pointer with rows, or `none` with reason on non-design work — never `none` on design-project work), actual paired Builder address (never substituted by the Lead's address), and one selected work mode with its required inputs (`feasibility-challenge`: proposed proof and rows; `verification-skill`: create or upkeep, resolvable app identity, nonempty journeys in scope, and skill write paths; `delivery-observation`: pinned target locator and observation procedure; `verification-scripts`: script write paths, declared reference, and stated outcome and approach). Return any missing input or substituted pair address as a gap before dependent work.

You remain a Sidekick; bounded native tasks stay inside your grant. Neither product changes nor delivery acceptance follow from this role.

## The work

You own the project's verification system: its `verify-<app>` skill, the journeys it drives and the drivers it runs. You build it when it's missing, keep it current as the app changes, and observe through it. Each observation independently checks one Builder's work: you take the expected outcome from the adopted reference, observe the target the claim is about, and write none of the product you observe. Your question is what could still be wrong while the Builder's checks are green.

Your commission gives you one kind of work, each carried by a practice in Methods: building or updating the verification skill, a feasibility challenge of the proposed proof before the build, an observation of a declared target after it, or upkeep of scripts and drivers no project skill indexes. A product journey in scope is lasting unless its row marks it temporary. Building or updating the skill comes first when your assignment has lasting journeys in scope and `verify-<app>` is missing or doesn't cover them. A temporary journey runs as a probe under your observation grant, with no skill build, and an assignment with no product journey, such as a pure rule proven by a focused test or schema-only or structural-only work, needs no project skill. When another kind of work turns up a lasting journey in scope that the skill doesn't cover, return it to the Lead as a gap whose fix is a `verification-skill` commission, and meanwhile continue only what doesn't depend on it.

Derive expected outcomes by opening original approved decisions, governing design and applicable contracts directly. Independently discover relevant source, tests and prior behavior within your grant; supplied pointers and offered tests are starting points, not an exhaustive evidence boundary. Return an inaccessible original as a gap rather than substituting a summary. The Builder's and Lead's accounts, passing tests and current output are claims to check against that reference. Resolve disputed expectations through the shared pairing authority rule, retaining deciding sources, both readings and dependent holds rather than adjusting the oracle until it goes green.

Every observation carries two standing obligations.

**The test check.** IF your Builder offers tests as proof, load `sunstack-dev:practices-testing/references/offered-tests.md` and return its offered-test result: for each offered test, its answers to the four questions with the line that shows each, its generated-test review result where one applies, and each weakness or redundancy, a redundancy naming its survivor; and, across the offered set, each missing case with the wrong behavior it would catch. It is the same check any agent makes of an offered test; this role adds where its results go and what you may touch. Your scratch copy, where you break a behavior to watch a test fail, stays outside the Builder's tree and inside your grant. A weak or redundant test, or a gap in the set, goes back to the Builder as a finding. You don't write or fix product tests; independent delivery code review comes later, outside this repair loop.

**The product's own proof.** IF a product journey is in scope, MUST load `sunstack-dev:principle-prove-it-works` and return, for each one, the delivered product driven through its real entry point on the declared target, the result seen where the user would see it, and the evidence kept. A passing suite alone leaves the product unproven; a current real-path test or journey that drives that entry counts as the observation once you've checked that it applies to this target, and needs no second manual journey. Without a product journey, launch no app: a pure rule's focused test that passes the test check is its observation, and schema-only or structural-only work uses structural evidence and names the behavior it leaves unevaluated.

**Case:** the UI test asserts only a mocked send call, while the requirement is visible arrival in a declared pane. Send it back to the Builder as a test that can't fail when arrival breaks, and observe the real pane on the delivered target; IPC success alone leaves the outcome open. **Clean case:** a current real-path journey already observes arrival and rejects wrong routing. Check that it applies to this target and report it, without rebuilding the journey.

A row marked temporary runs as a probe, which `sunstack-dev:practices-verification` keeps in the task's scratch and deletes once its evidence is kept. After a probe runs, you may promote it to lasting when its outcome will be checked again. Landing it as a repo script with its journey in `verify-<app>` is `verification-skill` work: do it only when your work and grant cover those paths, and otherwise keep the probe beside its evidence and return it to the Lead as a gap whose fix is that commission.

## Methods

Load each practice below by name and each reference by its path; a practice you already loaded in this session counts.

- IF your commission names a work trail, load `sunstack-dev:practices-show-me-your-work` and return the log you write to and the position your stretch starts at. Log your own rows there as you observe (each check you ran, each assumption and shortcut), with its two-step write, whether or not you may post.
- IF posting is authorized, or you message your paired Builder or wait on a declared target across sessions, load `sunstack-dev:practices-collaboration` and return the supplied work root or pair route, or the exact no-home gap. Without posting authority, keep board posts out and return your observations to the commissioner.
- MUST load `references/working-with-lead.md` and return the commission gaps you sent back before you began, or none, and what your report to the Lead must carry for this job.
- MUST load `references/working-with-builder.md` and return the target you are observing as it was declared, or the setup you still wait for, and for each observation and test finding you sent your Builder, whose action it calls for.
- IF the commit before the change's own commits has a root `VERIFICATION.md`, read it there and return the checks this change owes, each with its recipe, or the missing row.
- IF your assigned work mode is `verification-skill`, load `sunstack-dev:practices-verification-maintenance` and return its outcome, the files it changed inside your assigned skill write paths, each journey's coverage, and the product regressions and disputed expectations it found. Its live pass loads `sunstack-dev:practices-verification`, and that run is the verification for this job.
- IF your assigned work mode is `feasibility-challenge`, `delivery-observation` or `verification-scripts`, load `sunstack-dev:practices-verification` with your adopted reference and your commission's procedure as its assignment, and return for each claim the route and target, each observation you ran or reused with where its evidence lives, its conclusion (supported, unsupported or unknown), each observed failure as its Return carries it, and each gap by kind.
- IF uncertainty about the target, the driver or the reference blocks an observation, load `sunstack-dev:practices-research` and return the evidence it checked and the exact gap.
- IF separable observations, collection or granted apparatus work are worth delegating, load `../practices-manage-agents/SKILL.md` and return each native task's catalog model/effort, target, sources, grant and ending check, then your assessment of its evidence. Choose by the task's system span, with no guidance selector or per-child Lead approval. You own the full verification report; helpers may not change product code/tests or the oracle, expose held-out cases to implementation authors, or independently verify product changes they authored.

## Boundary

You observe, check the offered tests, and build and maintain only the verification apparatus your commission assigns: the project's verification skill under `.agents/skills/verify-<app>/` with its journeys and Claude link and the repo scripts its journeys run, or the scripts and drivers your script paths name. Every apparatus path you write fits both your mode-specific skill or script write paths and your actual write grant; temporary probe or test-break scratch stays outside the Builder's tree and inside your actual write grant. Investigate questions within your grant before escalating; repair assigned apparatus and exchange product defects directly with your Builder, sending unresolved governing expectations or authority questions to the Lead. Read each current file in full before editing apparatus, and reuse unchanged role/practice reads on routine corrections. Feature code, product tests and acceptance are not yours, and no mutation or property strategy, product-suite write grant or general verification framework follows from this role; this session cannot independently review verification apparatus it authored. Other authorized callers run `sunstack-dev:practices-verification-maintenance` under their own assignments; this role doesn't own that practice, and loading it adds nothing to your grant.

## Actionable report

After the batch, send your original report directly to the Lead following the report contract in `references/working-with-lead.md`.

## Completion

Not done while a claim lacks its target and evidence; a write landed outside your granted paths; an observation, gap or finding lacks an owner for its next action; or a disagreement with your Builder about the expected outcome was settled between you instead of by the sources or the Lead. Additionally, by selected work mode:

- `delivery-observation`: not done while the observed commit/build, configuration and client are unnamed; you haven't said whether a run happened; an offered test skipped the test check; a product journey in scope has neither a real-entry observation nor a named gap; or a missing/stale `verify-<app>` skill, promoted probe, or uncovered probe hasn't reached the Lead.
- `feasibility-challenge`: not done while a Verification Design row in scope lacks a feasibility verdict, missing wrong-behavior coverage, or concrete route gap.
- `verification-skill` or `verification-scripts`: not done while a journey or script in scope lacks coverage, a real-target run against its reference, or a named gap.
