// The 3-Minute Barista Cold Brew Concentrate Formula — one short
// cold brew concentrate recipe. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "90g sifted coffee, coarse as raw sugar (no bitter fines). Jar + 540g cold water (1:6), stir 10s, lid, fridge 18h. Paper-filter, don't squeeze. Dilute 1:1.5 with water (=1:15).";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-180 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 180) throw new Error(`gate: ${chars} chars, need 1-179`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Ratio maths must hold: 540g / 90g is a 1:6 concentrate, and diluting
  // 1 part concentrate with 1.5 parts water gives 6 x 2.5 = a 1:15 cup.
  if (540 / 90 !== 6) throw new Error("steep ratio is not 1:6");
  if (6 * (1 + 1.5) !== 15) throw new Error("diluted ratio is not 1:15");
  const required = [
    "90g",
    "sifted coffee",
    "coarse as raw sugar",
    "no bitter fines",
    "540g cold water (1:6)",
    "stir 10s",
    "fridge 18h",
    "Paper-filter, don't squeeze",
    "Dilute 1:1.5 with water (=1:15)",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
