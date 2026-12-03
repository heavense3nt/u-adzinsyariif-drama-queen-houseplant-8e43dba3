// Drama Queen Houseplant — make.fun entry #388
// Writes one original one-line complaint in the voice of a neglected
// houseplant to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same
// line on every run, no network, no input files, no randomness.
//
// Revision (reviser pass): the setup keeps the plastic-plant betrayal
// that tested well, but the ending is sharpened — "The fake one." lands
// the accusation, and the triple "real roots, real thirst, and a real
// funeral to plan" turns the complaint into deadpan doom. The line is
// now assembled from a setup and a punchline part so each half can be
// read and judged on its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the betrayal — the owner waters the plastic plant, twice.
// Punch: the plant answers with wounded dignity and a funeral plan.
const SETUP =
  "You watered the plastic plant twice this week. The fake one.";
const PUNCH =
  "I have real roots, real thirst, and a real funeral to plan.";

const LINE = `${SETUP} ${PUNCH}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
