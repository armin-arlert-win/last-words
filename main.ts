// Last Words at 1 Percent — a phone's final line at 1% battery.
//
// The program writes exactly one line of text to entry.txt in the output
// directory. The line is a constant: no input, no clock, no randomness, so
// every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "I'm an organ donor. Take my screen, my camera, my speaker. The battery stays. It's what killed me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LAST_WORDS, "utf8");
