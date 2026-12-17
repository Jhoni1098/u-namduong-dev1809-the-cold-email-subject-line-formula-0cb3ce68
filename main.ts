import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One reusable formula plus one filled example. The example mirrors the
// formula word for word outside the bracketed slots, so a reader can see
// exactly how to refill it: a named person, an observed flaw, their
// company, and the estimated loss that flaw causes. Loss framing gives
// a busy stranger a concrete reason to open, marking the loss as an
// estimate keeps it honest rather than a bluff, and the closing
// question offers the fix without hype or spam-style claims.
const entry = [
  "Formula: [Name], [observed flaw] costing [company] [estimated loss per period]. Want the fix?",
  "Example: Maya, 3 dead checkout links costing Northwind about 40 orders a week. Want the fix?",
].join("\n");

function validate(text: string): void {
  const chars = [...text].length;
  const words = text.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1 to 280 characters, got ${chars}`);
  }
  if (words >= 40) {
    throw new Error(`entry must be under 40 words, got ${words}`);
  }
  if (!text.startsWith("Formula: ") || !text.includes("\nExample: ")) {
    throw new Error("entry must hold a Formula line and an Example line");
  }
  const slots = text.match(/\[[^\]]+\]/g) ?? [];
  if (slots.length < 3 || slots.length > 5) {
    throw new Error(`formula should ask for a few concrete slots, got ${slots.length}`);
  }
  if (text.includes("\u2014") || /https?:\/\//.test(text)) {
    throw new Error("entry must contain no em dash and no links");
  }
  // The filled example must follow the formula exactly outside the
  // slots: same "costing" hinge, same closing offer, and real numbers
  // instead of vague claims.
  const [formula, example] = text.split("\n");
  for (const hinge of ["costing ", ". Want the fix?"]) {
    if (!formula.includes(hinge) || !example.includes(hinge)) {
      throw new Error(`example must mirror the formula hinge: ${hinge}`);
    }
  }
  if (!/\d/.test(example) || example.includes("[")) {
    throw new Error("example must be fully filled with concrete numbers");
  }
}

validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
