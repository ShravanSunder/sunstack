# Specification: tuning practices-verification

Part 2 of 4. Answers to [requirements.md](requirements.md); designed in [skill-design.md](skill-design.md). R1 to R8 are the Lead's rulings, numbered as in the commission.

## What the skill must do

1. Before anything runs, the verifier decides whether the route is closed, in one of three ways: the build it needs doesn't exist yet; the artifact exists and reaching the outcome needs what the grant doesn't give (a build step, an install, a credential, a tool's home, a wider sandbox); or the project's verification skill is found and has no route for this claim. (R1)
2. Each closed route is a result with what would open it, never a failure of the product. (R1)
3. Evidence gathered short of the outcome, such as an identity or a help text, is reported as what it is and credits nothing toward the claim. (R1)
4. The project-selection reference returns a found skill with no route for the claim as its own result, distinct from an absent skill. (R1)
5. A claim with parts gets a state for each part, and the whole is supported only when every part is. (R2)
6. The proof principle is loaded where the route is chosen, as a principle load that returns the real path and whether a route the grant allows reaches it. (R3)
7. When the claim is about a service that already runs, that named service is the target; the verifier reads it within the grant, starts no second instance and points no tool at another home; isolation applies to what the verifier starts. (R4)
8. Where running a script's help would itself execute a build, an install or code outside the grant, the verifier reads the script's parser and help text instead and says help was read and not run. (R5)
9. The Playwright prohibition applies to driving or inspecting the page yourself; a suite the project already commits runs through its own command with whatever it uses, and the prohibition says so. (R6)
10. The experiment condition covers measuring a prompt, classifier or skill against a baseline or comparator, and so not a request for an account of how a skill was to use. (R7)
11. "Supported, unsupported or unknown" stays the result vocabulary. (R8)
12. These lines stay: "they add mechanics and never add permissions"; "Equal source doesn't show that the installed target matches"; "A missing observation is unknown, which is different from zero failures"; "No checks discovered or run is not green". (Keep)

Success-definition coverage: early, plain route decisions by 1 to 4 and 6; parts by 5; attaching to a running service by 7; the help fallback by 8; one reading of two lines by 9 and 10; the kept lines by 11 and 12.

## Standards the skill states

Every obligation above is one sentence in the skill text; nothing further is introduced. Obligation 6 also follows the call standard's principle-load form (`calls-and-placement.md`, "Loads of principles").

## Rules taught, with their transfer cases

Case one: a materially different repository where the rule should hold. Case two: a bad choice the rule never names.

| Rule (obligations) | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| Three ways closed (1 to 4) | A Go service whose release binary exists but whose readiness needs a cloud token the grant withholds: the second way, with "a token" as what opens it. | A verifier with no route for a claim writes a throwaway Docker compose file and calls its run the verification. The rule doesn't name Docker; the project skill has no route, so it's the third way, a result, and the improvised setup is not the route. | passes |
| Parts (5) | A data-export claim with "the file is written" and "the email is sent": the file is observed, the email isn't reachable; two states, whole not supported. | A verifier averages three parts into "mostly works". The rule never names averaging; the whole is supported only when every part is. | passes |
| Proof principle at route choice (6) | A mobile app whose real path needs a device the grant doesn't give: the principle, at route choice, names that path and that it isn't reached, before a simulator is chosen as if equivalent. | A verifier picks a unit test as the route and loads the principle only after the test passes. The load sits at route choice, before any run. | passes |
| Running service (7) | A long-running queue worker in production-like staging that the claim names: read its status within the grant; start no local worker. | A verifier sets `XDG_CONFIG_HOME` to a scratch folder so the tool talks to a fresh daemon. The rule names no environment variable; that is pointing the tool at another home. | passes |
| Help fallback (8) | A Python CLI whose `--help` imports a module that compiles a native extension on first use: read the `argparse` definition and say help was not run. | A verifier runs `make help`, which rebuilds the project first. Running it executes a build; read the Makefile's help target instead. | passes |
| Playwright (9) | A Rails app with a committed Cypress suite: the suite runs through the project's command with Cypress; your own inspection uses the allowed tools. | A verifier writes a one-off Puppeteer script to click through the page. Not Playwright by name, but it's driving the page yourself with an automation library; the allowed tools are computer use or the Chrome plugin. | passes, with a note: case two rests on the allowed-tools sentence, not on the prohibition |
| Scoring (10) | A request to compare two prompt versions' pass rates on a fixed set: measured against a comparator; experiment principle loads. | A request for a qualitative "how was the skill to use" account, padded by the verifier with invented scores and repetitions. Nothing is measured against a baseline; no experiment. | passes |
