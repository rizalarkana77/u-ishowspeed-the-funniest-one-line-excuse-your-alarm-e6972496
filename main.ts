// The Funniest One-Line Excuse Your Alarm Clock Gave — make.fun entry.
// Writes ONE funny line (1-200 UTF-8 characters) in the alarm clock's own
// voice to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.
// Node stdlib only, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You hit snooze nine times, so I took it as a resignation letter and went back to sleep too.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (!LINE.toLowerCase().includes("snooze")) {
    throw new Error("line must speak as the snoozed alarm clock itself");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = chars + 1 <= 200 ? LINE + "\n" : LINE;
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
