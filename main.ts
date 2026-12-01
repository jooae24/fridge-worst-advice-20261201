// Your Fridge's Worst Advice: validates the one-line entry, then writes it
// to MAKEFUN_OUTPUT_DIR/entry.txt (the file the judge reads).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const LIMIT = 280;

const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
if (text.length < 1 || text.length > LIMIT) {
  throw new Error(`entry is ${text.length} chars, must be 1..${LIMIT}`);
}
if (text.includes("\n")) throw new Error("entry must be a single line");
if (text.includes("  ")) throw new Error("entry has a double space; keep it lean");
if (!/fridge|toaster|doorbell/i.test(text)) {
  throw new Error("entry must be advice from a smart home device");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
