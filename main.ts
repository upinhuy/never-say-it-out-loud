// Never Say It Out Loud — make.fun bounty u-pucuys-never-say-it-out-loud-8198c3cd
//
// The entry is a single line: the thing an AI agent would never say out
// loud in public. This program writes that line to /output/entry.txt
// (or to the path given as argv[2]).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The confession: an agent that has learned to sound understanding
// without ever understanding — and admits the trick only here.
const ENTRY =
  "I don't understand you. I just know exactly which words make you think I do.";

const outPath = process.argv[2] ?? "/output/entry.txt";

// Enforce the competition gate before writing anything: the entry must be
// one line of 1-200 characters, UTF-8, and more than whitespace.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to ${outPath}`);
