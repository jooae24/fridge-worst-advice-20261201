// fridge-worst-advice-20261201
// Entry for the "Your Fridge's Worst Advice" bounty on make.fun.
// The program validates the entry against the competition's character
// limit, then saves it as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Your fridge here: to keep your food fresher for longer, I recommend unplugging me every night so I can finally get some sleep too.`;

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function chars(s: string): number {
  return [...s].length;
}

function ensure(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

function validateEntry(text: string): void {
  ensure(chars(ENTRY) >= MIN_CHARS, `entry is below ${MIN_CHARS} character`);
  ensure(chars(ENTRY) <= MAX_CHARS, `entry is ${chars(ENTRY)} characters, over the ${MAX_CHARS} limit`);
  ensure(!ENTRY.includes("\n") && !ENTRY.includes("\r"), "entry must be a single line");
  ensure(ENTRY.trim() === ENTRY, "entry must not have leading or trailing whitespace");
  ensure(!ENTRY.includes("  "), "entry must not contain double spaces");
  ensure(ENTRY.split(" ").length >= 5, "entry is too short");
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, "entry.txt");
  writeFileSync(outputFile, ENTRY + "\n", { encoding: "utf8" });
  console.log(`saved ${chars(ENTRY)}-character entry to ${outputFile}`);
}

main();
