import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One honest line, in the wallet's own voice, the day after payday.
// The exact bills are named (rent, Visa, the grocery "treat") and the
// amounts add up: $2,700 - $1,480 - $1,120 - $96 = $4.02 left, plus
// the unpaid promise to Dan that makes the collapse land.
const ENTRY =
  "Yesterday I held $2,700 like a boss; rent ($1,480), Visa ($1,120), and a $96 grocery 'treat' later, I'm $4.02 plus a note: 'pay Dan Friday.' It is Friday.";

// Gate guard: UTF-8 text of 1-200 characters, not only white space.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the exact bytes landed.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("readback mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote ${charCount} characters to /output/entry.txt`);
