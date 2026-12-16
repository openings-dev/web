import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [readme, socialImage] = await Promise.all([
  readFile("README.md", "utf8"),
  readFile("app/opengraph-image.tsx", "utf8"),
]);

assert.match(readme, /Find tech jobs shared by GitHub communities\./u);
assert.match(readme, /Search open jobs/u);
assert.match(readme, /Add your community/u);
assert.match(readme, /href="https:\/\/openings\.dev\/#opportunity-results"/u);
assert.match(readme, /href="https:\/\/openings\.dev\/communities"/u);
assert.match(readme, /issues\/new\?template=source_repository\.yml/u);
assert.match(readme, /href="\.\/MAINTAINERS\.md"/u);
assert.match(readme, /href="\.\/CONTRIBUTING\.md"/u);
assert.match(readme, /href="\.\/SUPPORT\.md"/u);
assert.doesNotMatch(readme, />\s*794\s*</u);

assert.match(socialImage, /loadOpportunityManifest/u);
assert.match(socialImage, /async function OpenGraphImage/u);
assert.match(socialImage, /label:\s*"Open jobs"/u);
assert.match(socialImage, /label:\s*"Communities"/u);
assert.match(socialImage, /label:\s*"Countries"/u);
assert.match(socialImage, /manifest\.totals\.openOpportunities/u);
assert.match(socialImage, /manifest\.totals\.communities/u);
assert.match(socialImage, /manifest\.totals\.countries/u);

console.log("Repository discovery contract is valid.");
