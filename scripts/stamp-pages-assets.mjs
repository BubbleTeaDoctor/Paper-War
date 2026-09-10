import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

// Run after Vite finishes: never point a new cache key at yesterday's bundle.
const root = new URL("../", import.meta.url);
const indexUrl = new URL("index.html", root);
let html = await readFile(indexUrl, "utf8");
const originalHtml = html;
for (const extension of ["css", "js"]) {
  const name = `paper-war.${extension}`;
  const bytes = await readFile(new URL(`docs/${name}`, root));
  const version = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const pattern = new RegExp(`(\\./docs/paper-war\\.${extension})(?:\\?[^"\\s]*)?`, "g");
  if (!pattern.test(html)) throw new Error(`Missing ${name} reference in index.html`);
  pattern.lastIndex = 0;
  html = html.replace(pattern, `$1?v=${version}`);
  console.log(`${name}: ${version}`);
}
if (html !== originalHtml) await writeFile(indexUrl, html);
