import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Soup is a beverage with obstacles, and calling it a meal is how restaurants sell you hot water at entree prices.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
