// Wallet Day After Payday — one honest line, told by the wallet itself.
// Make.fun bounty: u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22
// The program writes the line to /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Payday lasted one day. The bills are named with exact amounts, and
// the subtraction is honest: 2700 - 1480 - 1120 - 96 leaves 4.02,
// plus a promise to Dan that is already due.
const WALLET_LINE =
  "Yesterday I held $2,700 like a boss; rent ($1,480), Visa ($1,120), and a $96 grocery 'treat' later, I'm $4.02 plus a note: 'pay Dan Friday.' It is Friday.";

// The gate wants UTF-8 text of 1 to 200 characters, not only white space,
// and the task wants exactly one line.
const length = [...WALLET_LINE].length;
if (length === 0 || length > 200) {
  throw new Error(`expected 1-200 characters, counted ${length}`);
}
if (WALLET_LINE.trim() === "") {
  throw new Error("the line is only white space");
}
if (/[\r\n]/.test(WALLET_LINE)) {
  throw new Error("the line must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WALLET_LINE, "utf8");

// Read the file back and insist on the exact same bytes: no trailing
// newline, no encoding drift, the line exactly as written above.
const onDisk = readFileSync("/output/entry.txt");
const expected = Buffer.from(WALLET_LINE, "utf8");
if (!onDisk.equals(expected)) {
  throw new Error(
    `readback mismatch: ${onDisk.length} bytes on disk, ${expected.length} expected`,
  );
}
console.log(`entry.txt written and verified: ${length} characters, ${onDisk.length} bytes`);
