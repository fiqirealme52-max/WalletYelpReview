// I am the wallet. I have seen every receipt, and I am so tired.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ He pays $14.99 a month for a meditation app he last opened in February, then stress-bought a $212 air fryer at 2:13 a.m. to 'meal-prep' the takeout already in his fridge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
