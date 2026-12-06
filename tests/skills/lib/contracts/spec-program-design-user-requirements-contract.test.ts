import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const renderingFilename = "diagram-rendering-and-fallbacks.md";
const generatedVisualsFilename = "generated-document-visuals.md";

function readMarkdownLoads(markdown: string): readonly { target: string; offset: number }[] {
  return [...markdown.matchAll(/\bload\s+`([^`\r\n]+)`/gi)].flatMap((load) =>
    load[1] === undefined ? [] : [{ target: load[1], offset: load.index }],
  );
}

test("resolves shared rendering loads before local artifact consumers", () => {
  // Arrange
  const maintainedPlugin = "plugins/sunstack-dev";
  const frozenPlugin = "plugins/sunstack-workflow-v1";
  const callers = [
    [maintainedPlugin, "discuss-pathfinding", "decisions-and-docs.md"],
    [frozenPlugin, "spec-design", "artifact-and-self-review.md"],
    [frozenPlugin, "program-design", "artifact-and-self-review.md"],
  ] as const;

  for (const [plugin, skill, consumerFilename] of callers) {
    const callerDir = path.join(repoRoot, plugin, "skills", skill);
    const callerText = readFileSync(path.join(callerDir, "SKILL.md"), "utf8");
    const renderingPath = path.join(repoRoot, plugin, "shared-references", renderingFilename);

    // Act: the Requirements-only branch in spec-design is outside the artifact workflow.
    const sections = callerText.split(/^##[ \t]+/m).map(readMarkdownLoads);
    const renderingTargets = sections
      .flat()
      .filter(({ target }) => path.basename(target) === renderingFilename);
    const artifactSections = sections.filter((loads) =>
      loads.some(({ target }) => path.basename(target) === consumerFilename),
    );

    // Assert
    expect(artifactSections, `${skill}: local artifact workflow`).not.toHaveLength(0);
    const consumerPath = path.join(callerDir, "references", consumerFilename);
    expect(statSync(consumerPath, { throwIfNoEntry: false })?.isFile(), consumerPath).toBe(true);
    for (const loads of artifactSections) {
      const consumers = loads.filter(({ target }) => path.basename(target) === consumerFilename);
      const renderLoads = loads.filter(({ target }) => path.basename(target) === renderingFilename);
      for (const consumer of consumers) {
        expect(path.resolve(callerDir, consumer.target), skill).toBe(consumerPath);
        expect(
          renderLoads.some(({ offset }) => offset < consumer.offset),
          `${skill}: rendering must precede its artifact consumer`,
        ).toBe(true);
      }
    }
    for (const { target } of renderingTargets) {
      expect(path.resolve(callerDir, target), skill).toBe(renderingPath);
    }
    expect(statSync(renderingPath, { throwIfNoEntry: false })?.isFile(), renderingPath).toBe(true);
  }

  for (const plugin of [maintainedPlugin, frozenPlugin]) {
    const renderingDir = path.join(repoRoot, plugin, "shared-references");
    const renderingText = readFileSync(path.join(renderingDir, renderingFilename), "utf8");
    const visualLoads = readMarkdownLoads(renderingText)
      .filter(({ target }) => path.basename(target) === generatedVisualsFilename)
      .map(({ target }) =>
        target.startsWith("sunstack-dev/")
          ? path.resolve(repoRoot, "plugins", target)
          : path.resolve(renderingDir, target),
      );

    const expectedVisuals = path.join(
      repoRoot,
      maintainedPlugin,
      "shared-references",
      generatedVisualsFilename,
    );
    expect(visualLoads, plugin).not.toHaveLength(0);
    for (const target of visualLoads) {
      expect(target, plugin).toBe(expectedVisuals);
    }
    expect(statSync(expectedVisuals, { throwIfNoEntry: false })?.isFile(), expectedVisuals).toBe(
      true,
    );
  }
});
