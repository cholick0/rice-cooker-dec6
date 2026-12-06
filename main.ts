// What Your Rice Cooker Has Been Waiting to Say — make.fun entry
// Writes one line, in the voice of a rice cooker, to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, default /output).
// The output directory is provided by the grader; this program never
// creates or removes it.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I clicked to Warm at 6 p.m. and held your rice for six hours; you came home and made instant noodles in front of me.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const line = ENTRY.trim();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
