// The Best Meal You Ever Had — make.fun entry (program/v1).
//
// One job: write a single sentence, at most 200 characters, about the best
// meal ever had, to /output/entry.txt. The judge compares entries two at a
// time on concreteness, personal truth, clean single-sentence craft, fresh
// wording, and a landing image that stays with the reader.
//
// The sentence below was chosen against that brief:
//  - On subject: it opens with "The best meal I ever had".
//  - Concrete: a named dish (soto ayam), a place (a cart in a Jakarta
//    alley), a time (past midnight), a texture/smell (hot broth), and one
//    specific moment (the broth fogging my glasses).
//  - Personal: a first-person memory with a small true-feeling detail,
//    not a stock line — no grandmother, no "melted in my mouth".
//  - One clean sentence that reads aloud well, fresh wording, no cliche.
//  - It lands: "the whole tired city go quiet" — the meal stops the city.
//
// Deterministic: the same sentence is written on every run.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The best meal I ever had was soto ayam from a cart in a Jakarta alley past midnight, its broth so hot it fogged my glasses, and the first spoonful made the whole tired city go quiet.";

// The grader collects /output; a per-run override keeps parallel local
// runs from clobbering each other (see README).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // The gate: UTF-8 text of 1 to 200 characters, not only white space.
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > 200 || SENTENCE.trim().length === 0) {
    console.error(`entry is ${chars} characters, must be 1-200`);
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the sentence, so the gate
  // counts precisely the characters the judge reads.
  writeFileSync(outFile, SENTENCE, "utf8");
  // The grader collects outputs as another user: leave them world-readable.
  chmodSync(outDir, 0o755);
  chmodSync(outFile, 0o644);

  console.log(`wrote ${outFile} (${chars} characters):`);
  console.log(SENTENCE);
}

main();
