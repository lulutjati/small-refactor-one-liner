// Small Refactor, 214 Files, One Line — entry point (Node 22, stdlib only).
//
// A commit message that insists nothing much happened, while its own
// diff statistics quietly confess otherwise. This program writes that
// single line, exactly as written below, to entry.txt in the output
// directory: the grader uses /output, locally set MAKEFUN_OUTPUT_DIR.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, same line every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Three fragments: the innocent intention, the absurd scale, the shrug.
// Revision pass: tightened "9,000" to a rounder, more deadpan diff stat
// and kept the sign-off short so no word is wasted.
const INTENT = 'refactor: renamed one variable for clarity';
const SCALE = '214 files changed, 9,000 lines moved';
const SHRUG = 'clarity is a team sport';
const LINE = `${INTENT}; ${SCALE} — ${SHRUG}`;

if (LINE.length < 1 || LINE.length > 140 || LINE.includes('\n')) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');

console.log(`wrote entry.txt (${LINE.length} characters)`);
