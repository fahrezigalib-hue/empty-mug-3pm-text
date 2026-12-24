import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Empty Mug, 3 PM: One Text, 160 Characters — make.fun one-liner entry.
const entry =
  "3:00 PM. Still empty. The intern's oat latte just walked past and I felt something. Come back and fill me before I settle.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
