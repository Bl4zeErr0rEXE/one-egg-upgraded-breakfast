// One Egg, One Seriously Upgraded Breakfast
// Writes the single plain-text entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Fry one egg in a spoon of chili crisp: in 90 seconds its white frills into smoky, shattering lace, the yolk stays molten, and the garlicky red oil spoons over like sauce.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
