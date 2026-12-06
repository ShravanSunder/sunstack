# Specification: tuning practices-verification

Part 2 of 4. Answers to [requirements.md](requirements.md); designed in [skill-design.md](skill-design.md).

**Revision 2.** These obligations replace revision 1's list. Revision 1's obligations 1 to 4 (three ways a route is closed; "credits nothing") and 6 (an all-run proof load) are withdrawn by V1, V3 and V4. Rulings: R1 to R8 from the commission, V1 to V8 from steer 2.

**Revision 3.** Obligation 17 is added (V9). Obligations 11 and 12 are now one sentence in the skill (S3-3); their meaning is unchanged.

**Revision 4.** Rulings W1 to W9 from steer 4. Obligations 4, 6, 7, 8, 10, 11, 12, 13 and 17 are restated below; obligation 18 is added. Obligation 17 replaces V9's wording (W4); the old wording made the expected outcome the verifier's and is withdrawn.

**Revision 5.** Rulings Y1 and Y2 from steer 5 restate obligations 9 and 13, and obligation 19 is added; Y3 corrects only the other parts.

## What the skill must do

1. The claim is written part by part where it has several, with the wrong behavior and the allowed alternative for each part that needs its own. (R2, V3)
2. The route is chosen for each part. (V3)
3. A project skill with no route for the claim is a selection result handled like an absent skill: the gap is kept, and the bounded check the grant permits is made. An observation request never writes a project skill or starts `practices-verification-maintenance`. (V1, W7)
4. Before starting, building or driving anything, the verifier checks each part's route against its grant on the named target, using the proof principle's return when that principle loaded. Where a route isn't allowed, it says what the route lacks and what would open it, and describes no future observation as if it ran. Examples of what a route can lack: a build not yet made; a build step, install, credential or tool's home outside the grant; an unnamed target. These are examples, not a set to choose from. (V1, V2, W5, W7)
5. A route the grant doesn't allow is a result that claims nothing about the feature; a refusal met while running stays step 4's named stop and step 6's setup result. (V1)
6. IF the claim is about an outcome a user or caller would see through a real entry point, the proof principle is loaded at route choice and returns the real path and whether a route the grant allows reaches it. A library's public call is a real entry point; a focused internal rule or a structural check has none and does not load it. (V4, W5)
7. A closer route through the same entry point, such as a fixture, counts only for the part and dependencies it reaches, as that narrower thing. (V4, W5)
8. A part is driven only when it still needs a run, its route, exact invocation and what that invocation starts are inside the grant, and its named target shows readiness. Otherwise a reused or handed-back result still faces step 5's challenge, and a missing-route result or setup gap goes to step 6. Separately commissioned driver work keeps its own branch. (V2, W1, W6)
9. A running service the request names as the target is read under step 4's drive gate: only when a part still needs that read, inside the grant, on a ready target. The verifier starts no second instance and repoints no tool to another home. A service the request names for another reason, such as a comparison, an example or something forbidden, is not selected by this. A part with an adequate reused result is not read again. A service described and not named goes back to the caller as the question. (R4, V2, W7, Y1)
10. A script's `--help` is invoked only where the grant covers that invocation and what it starts; a general allowance to run the script is not that. Otherwise the verifier reads its parser and help text and says help was not run. (R5, V2, W1)
11. Evidence credits only the part it decides: a help text decides what the help says, not what the tool does. This is a contrast, not a ban: an identity or a version is credited when the claim is about identity or version. (V3, W2)
12. The whole is supported when every required part is, unsupported when any required part is, whether or not its cause is known, and otherwise unknown. (V3, W2)
13. A browser suite the project already commits runs through its own command inside a grant covering what that command starts. Driving or inspecting the page yourself uses computer use or the Chrome plugin, never Playwright, and only that branch returns "neither tool can reach the page" as a gap. (R6, V5; W3's effect line moved to obligation 19 by Y2)
14. The experiment condition covers measuring a prompt, classifier or skill against a comparator, and not a request for an account of how a skill was to use. (R7)
15. "Supported, unsupported or unknown" stays. (R8)
16. The kept lines stay: "they add mechanics and never add permissions"; "Equal source doesn't show that the installed target matches"; "A missing observation is unknown, which is different from zero failures"; "No checks discovered or run is not green". (Keep)
17. The choice of probe and the judgment are the verifier's, whoever makes the run; the expected outcome stays with its source. Access the route needs and the verifier doesn't hold is a setup gap, returned with the exact command and what must be kept. If the caller has it run by someone it authorizes, the verifier judges what comes back as a helper's evidence, credited to that target, route and caller only, and names what the packet doesn't show. The verifier never asks another seat to make a run its own grant denies; holding access is not authority to run, and the caller decides. (W4, replacing V9)
18. Describe no future observation as if it ran. (Keep, W7)
19. On any surface, an effect outside the grant observed during a run is returned in step 6 with the limit it crossed, apart from the feature result, and that run is not described as inside the grant. A known effect outside the grant still means the command is not run (obligation 8). No monitoring duty or dependency list is added. (W3, Y2)

## Standards the skill states

Every obligation is one sentence or a short list under one sentence in the skill. Obligation 6 follows the call standard's conditional principle-load form. Obligation 17's limit on the verifier (never asking another seat) is carried by "return … the exact command" with no instruction to request a run; the skill names no way to arrange one.

## Rules taught, with their transfer cases

Case one: a materially different repository where the rule should hold. Case two: a bad choice the rule never names. Several cases are the reviewers'.

| Rule (obligations) | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| No-route is a selection result (3) | A CSV command-line tool whose project skill has no journey for its export: the generic method runs the installed tool on a scratch file within the grant and observes the CSV. | A verifier with no project route invents a private daemon and calls its run the target. The rule never names daemons, but the bounded check is on the target the request names, and a target the verifier invents is not that. | passes |
| Check before starting (4, 5, 18) | A mobile app whose real path needs a device the grant doesn't give: the verifier says the route lacks a device and what would open it, and starts nothing. | A verifier declares a browser route closed on a guess that the sandbox will deny the launch. The sandbox isn't among the before-you-start examples; a refusal met while running is step 4's stop, so no guess is reported as a closure. | passes |
| Proof principle, conditional (6, 7) | A Rust library whose claim is about its public parse call: the principle loads and the public call is the real path. A focused check of an internal helper doesn't load it. | A verifier uses a fixture that stubs the database and credits the persistence dependency. The fixture counts only for the part and dependencies it reaches. | passes |
| Drive gate at the act (8, 10) | A ready service whose claim is already closed by a matching reused integration run: nothing is driven, and the reuse still faces step 5's challenge. | A grant allows "running the project's scripts"; the verifier runs `make help`, which rebuilds first. The general allowance doesn't cover what that invocation starts; read the Makefile target. | passes |
| Running service (9) | A queue worker the request names as the target: read its status within the grant; start no local worker. | "The running local service", unnamed, with the tool's default home forbidden: the verifier attaches through the default home. Rejected: unnamed goes back as a question. A request names service B as the target and service A as the old behavior to compare against, under a broad read grant: the verifier reads A as well. Rejected: only the named target is selected (Y1). | passes |
| Credit and the whole (11, 12) | The CLI manual: help supported, live reads not run, so the whole is unknown. In round 2, live reads refused, so the whole is unsupported with the cause unknown. | A claim that the installed binary is version 2.4: the verifier refuses to credit the version string because "a version decides nothing". The help contrast isn't a ban; the version decides this claim. | passes |
| Browser branches (13) | A Rails app's committed Cypress suite with neither direct tool available: it runs through the project command inside the grant. | A scratch Playwright spec run through the project's config: that is driving the page yourself with Playwright; rejected. | passes |
| Who judges, who runs (17) | A mobile verifier with no device: it returns the exact device test command as a setup gap; its caller has a device seat run it and hands back the log. The verifier judges it and credits that device, build and caller only. | A verifier messages a teammate who holds the credential and asks them to run the denied command. The rule never names messaging: requesting the run is not the verifier's, and the caller decides. | passes |
| Observed effect outside the grant (19) | A Rails app's committed Cypress suite opens an external socket the grant forbade: the feature result is reported, and beside it the socket with that limit. | A terminal fixture limited to loopback whose subprocess makes an update lookup while the narrow feature output holds. The browser reference is never loaded, and the rule never names update lookups. Step 6 still returns the lookup with its limit, and the run isn't called in-grant. | passes |
| Scoring (14) | Comparing two prompt versions' pass rates on a fixed set: experiment loads. | A usage account padded with invented scores: nothing measured; no experiment. | passes |
