// Drama Queen Houseplant — make.fun entry #388
// Writes one original one-line complaint in the voice of a neglected
// houseplant to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same
// line on every run, no network, no input files, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: the plant catches its owner watering the plastic
// plant on the shelf — twice — while the living one dries out.
// Betrayal, wounded dignity and a deadpan turn at the end.
const LINE =
  "You watered the plastic plant on the shelf twice this week. The plastic one. I am alive, and I am dying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
