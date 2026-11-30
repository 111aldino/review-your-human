import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const text = `Asked for a one-line review, sent 47 lines of instructions for it, then said 'keep it short.' ★★★★★`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
