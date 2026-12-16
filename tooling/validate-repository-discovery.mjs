import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [readme, socialImage] = await Promise.all([
  readFile("README.md", "utf8"),
  readFile("app/opengraph-image.tsx", "utf8"),
]);

assert.match(readme, /href="https:\/\/openings\.dev\/#opportunity-results"/u);
assert.match(readme, /href="https:\/\/openings\.dev\/communities"/u);
assert.match(readme, /issues\/new\?template=source_repository\.yml/u);
assert.match(readme, /href="\.\/docs\/"/u);

for (const [, path] of readme.matchAll(/href="\.\/(docs\/[^"]*\.md)"/gu)) {
  await readFile(path, "utf8");
}

assert.match(socialImage, /loadOpportunityManifest/u);
assert.match(socialImage, /async function OpenGraphImage/u);
assert.match(socialImage, /label:\s*"Open jobs"/u);
assert.match(socialImage, /label:\s*"Communities"/u);
assert.match(socialImage, /label:\s*"Countries"/u);
assert.match(socialImage, /manifest\.totals\.openOpportunities/u);
assert.match(socialImage, /manifest\.totals\.communities/u);
assert.match(socialImage, /manifest\.totals\.countries/u);

console.log("Repository discovery contract is valid.");
