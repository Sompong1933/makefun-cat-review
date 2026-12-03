// main.ts — writes the cat's one-star review to the output entry.txt.
// Entry for make.fun bounty "One-Star Review, Written by the Cat".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry.txt must be 1-130 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const words = text.split(/\s+/).filter(Boolean).length;
if (words > 30) {
  throw new Error(`review should stay short, got ${words} words`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters).`);
console.log(`Preview: ${text}`);
