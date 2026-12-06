// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000
// Writes a single funny excuse sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Our final boss has unionized and refuses to fight anyone until we agree to weekends off, so the game is delayed again.";

// The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
