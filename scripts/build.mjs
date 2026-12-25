// Builds the content-hashed puzzle bundle in site/ and updates site/index.html.
// Run with --check in CI to verify site/ matches puzzles/puzzles.json.
import { createHash } from "node:crypto";
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifyAllPuzzles } from "./verify-puzzles.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const siteDir = path.join(root, "site");
const indexPath = path.join(siteDir, "index.html");
const checkOnly = process.argv.includes("--check");

const puzzles = await verifyAllPuzzles();
const payload = `window.AURORA_PUZZLES=${JSON.stringify(puzzles)};\n`;
const hash = createHash("sha256").update(payload).digest("hex").slice(0, 12);
const bundleName = `puzzles-${hash}.js`;
const bundlePath = path.join(siteDir, bundleName);
const tagRegex = /<script src="puzzles-[a-f0-9]+\.js"><\/script>/;
const expectedTag = `<script src="${bundleName}"></script>`;

const html = await readFile(indexPath, "utf8");
const existingBundles = (await readdir(siteDir)).filter((f) => /^puzzles-[a-f0-9]+\.js$/.test(f));

if (checkOnly) {
  if (!existingBundles.includes(bundleName) || existingBundles.length !== 1) {
    throw new Error(`Expected only ${bundleName} in site/, found: ${existingBundles.join(", ") || "none"}`);
  }
  const current = await readFile(bundlePath, "utf8");
  if (current !== payload) throw new Error(`${bundleName} content is out of date; run npm run build`);
  if (!html.includes(expectedTag)) throw new Error(`site/index.html does not reference ${bundleName}; run npm run build`);
  console.log(`✓ Build stamp verified (${bundleName})`);
  process.exit(0);
}

for (const old of existingBundles) {
  if (old !== bundleName) await rm(path.join(siteDir, old), { force: true });
}
await writeFile(bundlePath, payload, "utf8");

if (!tagRegex.test(html)) {
  throw new Error('Missing <script src="puzzles-<hash>.js"></script> placeholder in site/index.html');
}
const updatedHtml = html.replace(tagRegex, expectedTag);
if (updatedHtml !== html) await writeFile(indexPath, updatedHtml, "utf8");
console.log(`✓ Built site/${bundleName} (${Buffer.byteLength(payload)} bytes)`);
