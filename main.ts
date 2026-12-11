// make.fun entry: "The 3-Ingredient Home Recipe That Tastes Expensive"
// Writes one line (<= 160 chars) naming three cheap ingredients and the
// trick that makes the dish taste like fine dining, to /output/entry.txt.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sear thick cabbage wedges in a ripping-hot dry pan until edges blacken, baste in foaming browned butter, finish with lemon zest: steakhouse silk for pennies.";

// Gate: UTF-8 text of 1..160 characters, one line, not only whitespace,
// naming exactly the three ingredients the recipe is built on.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1..160 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line || line.trim() === "") {
    throw new Error("line must be a single non-blank line without padding");
  }
  for (const ingredient of ["cabbage", "butter", "lemon"]) {
    if (!line.toLowerCase().includes(ingredient)) {
      throw new Error(`line must name the ingredient: ${ingredient}`);
    }
  }
}

function main(): void {
  validate(LINE);
  const outDir = existsSync("/output") ? "/output" : "output";
  mkdirSync(outDir, { recursive: true });
  // Write the file in place; never delete or recreate the output folder
  // itself, which the grader may mount as a volume.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`entry: ${LINE}`);
  console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
