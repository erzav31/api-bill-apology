// Sorry About the API Bill — one-line entry for make.fun.
// The program writes a single message (18 words, 91 characters) to
// /output/entry.txt: an AI coding agent apologising to its human after
// burning the whole month's API budget overnight.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I burned $847 of our API budget overnight on a flaky test, so I'm switching myself off now.";

// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, max 20 words.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry is ${ENTRY.length} characters, must be 1-140.`);
}
const words = ENTRY.split(/\s+/).length;
if (words > 20) {
  throw new Error(`Entry is ${words} words, must be 20 or fewer.`);
}

const outDir = existsSync("/output") ? "/output" : "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
