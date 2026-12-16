// Nobody's Blaming the Intern — a 3 A.M. outage status one-liner
// for make.fun.
//
// The bounty: the one sentence of 140 characters or fewer that the
// outage status page posts at 3 A.M. — calm, funny, sharp, and
// steadying instead of scary. The sealed gate checks that the program
// writes UTF-8 text of 1 to 140 characters to /output/entry.txt.
//
// The line does the three jobs a status post owes a tired reader:
// it admits the outage plainly, promises a concrete next update in
// 15 minutes, and spends its one joke on mercy — nobody is blaming
// the intern, and even the servers might forgive us. Calm is not
// saying nothing; it is saying the useful thing without panic.
//
// Run with `node main.ts`. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when that variable is set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = "Nobody's Blaming the Intern";
const ENTRY_SLUG = 'u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c';
const MAX_CHARS = 140;

const LINE =
  "We're down, we're on it, and nobody's blaming the intern — " +
  'next update in 15 minutes, sooner if the servers forgive us.';

function assertWithinGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line must be one line`);
  }
  // A status line never posts padded; reject stray edge white space
  // so the character count the gate sees is the sentence and nothing else.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line has leading or trailing white space`,
    );
  }
}

function main(): void {
  assertWithinGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
