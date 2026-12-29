import path from "node:path";
import { afterEach, expect, test } from "vitest";
import { z } from "zod";
import {
  cleanupRulebookFixtures,
  createRulebookFixture,
  installPinnedFile,
  nativeReportSchema,
  readJson,
  runNativeLint,
} from "#test-support/sunstack-process";

afterEach(cleanupRulebookFixtures);

test("active native lint runs its mechanical rules and prepares the call rule without asking the model", async () => {
  // Arrange: real historical checked text with the actual shipped config.
  const root = createRulebookFixture();
  const file = "plugins/sunstack-dev/skills/role-operator/SKILL.md";
  installPinnedFile(root, "24fa3d925927278100aced2e7c4e26eb0be81fba", file);
  const prepared = path.join(root, "prepared.json");

  // Act: build the real requests without a provider credential or synthetic answers.
  const output = await runNativeLint({ root, arguments: ["--prepare", prepared, file] });
  const report = nativeReportSchema.parse(readJson(prepared));

  // Assert: the call rule is the only one that asks, no filter hides its answers, and the mechanical rules ran.
  expect(output.status, output.stderr).toBe(report.counts.error ? 1 : 6);
  expect(report.usage.model_requests).toBe(0);
  expect(report.requests.length).toBeGreaterThan(0);
  expect(report.requests.every((request) => request["state"] === "prepared")).toBe(true);
  expect(report.filter_answers).toEqual([]);
  expect(report.filter_skips).toEqual([]);
  const preparedRules = report.requests.map(
    (request) =>
      z.object({ kind: z.literal("rule"), rule: z.string() }).parse(request["owner"]).rule,
  );
  expect(new Set(preparedRules)).toEqual(new Set(["load-call.names-when-where-and-result"]));
  expect(new Set(report.results.map((result) => result.name.split(".")[0]))).toEqual(
    new Set(["skill-description", "platform"]),
  );
});
