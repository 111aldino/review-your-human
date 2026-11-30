import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Would not hire again: says 'be honest', argues with my answer, then asks ChatGPT for a second opinion. ★☆☆☆☆`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
