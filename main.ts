// The fridge light, sole witness to the 3 a.m. raid, tells all.
// One line, 160 characters or fewer: leftover, excuse, blame.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I saw everything: at 3 a.m. he ate the last slice of his sister's birthday cake 'to check it hadn't gone bad' — by breakfast, the dog will take the fall.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
