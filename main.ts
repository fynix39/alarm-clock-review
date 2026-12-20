import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review, tightened after mock judging: the bedside glow, the 6:30
// shriek, and snooze each get a beat, and the legal arc lands the punchline.
const review =
  "One star: the bedside glow interrogates me at 3 a.m., the 6:30 shriek convicts me, and snooze is my only appeal.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
