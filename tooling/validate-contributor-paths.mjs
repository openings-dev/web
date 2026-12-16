import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [roadmap, contributing, communityKit, maintainers, featureForm, issueConfig] =
  await Promise.all([
    readFile("docs/ROADMAP.md", "utf8"),
    readFile("docs/contributing/CONTRIBUTING.en.md", "utf8"),
    readFile("docs/COMMUNITY_KIT.md", "utf8"),
    readFile("docs/maintainers/MAINTAINERS.en.md", "utf8"),
    readFile(".github/ISSUE_TEMPLATE/feature_request.yml", "utf8"),
    readFile(".github/ISSUE_TEMPLATE/config.yml", "utf8"),
  ]);

assert.match(roadmap, /## Now/u);
assert.match(roadmap, /## Next/u);
assert.match(roadmap, /## Later/u);
assert.match(roadmap, /GitHub Discussions/u);
assert.match(contributing, /good first issue/u);
assert.match(contributing, /Source repository request/u);
assert.match(communityKit, /Listed on openings\.dev/u);
assert.match(communityKit, /communities\/OWNER\/REPOSITORY/u);
assert.match(communityKit, /img\.shields\.io/u);
assert.match(communityKit, /Request indexing/u);
const docsUrl = "https://github.com/openings-dev/web/blob/main/docs";
assert.ok(maintainers.includes(`](${docsUrl}/COMMUNITY_KIT.md)`));
assert.ok(contributing.includes(`](${docsUrl}/ROADMAP.md)`));
for (const locale of ["en", "pt", "es", "it", "fr", "de"]) {
  const path = `docs/contributing/CONTRIBUTING.${locale}.md`;
  const guide = await readFile(path, "utf8");
  const removal = await readFile(`docs/copyright/COPYRIGHT.${locale}.md`, "utf8");
  assert.ok(removal.includes("mailto:support@openings.dev"));
  assert.ok(guide.includes(`](${docsUrl}/CODE_OF_CONDUCT.md)`), path);
}
assert.match(featureForm, /labels:\s*\["enhancement"\]/u);
assert.match(featureForm, /Problem to solve/u);
assert.ok(issueConfig.includes("https://openings.dev/copyright/"));
assert.match(issueConfig, /Join the discussion/u);
assert.match(issueConfig, /Pick a first issue/u);

console.log("Contributor paths contract is valid.");
