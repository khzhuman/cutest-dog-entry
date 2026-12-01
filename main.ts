import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`source image missing: ${src}`);
}

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log(`wrote ${dest}`);
