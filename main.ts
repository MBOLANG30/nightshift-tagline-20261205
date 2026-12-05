// Nightshift tagline entry — program/v1, Node 22+, stdlib only, no network.
//
// Writes exactly one tagline to $MAKEFUN_OUTPUT_DIR/entry.txt
// ("/output" when the variable is unset, as in the grader's container).
// The sealed gate requires 1–100 characters, UTF-8, not only whitespace,
// so the tagline is checked here before anything is written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain \u2014 and corrects it publicly.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${TAGLINE.length}`);
}
// Count code points, not UTF-16 units, so a non-BMP character can never
// slip past the 100-character gate by hiding inside a surrogate pair.
const codePoints = Array.from(TAGLINE).length;
if (codePoints < 1 || codePoints > 100) {
  throw new Error(`tagline must be 1-100 code points, got ${codePoints}`);
}
if (TAGLINE.trim().length === 0) {
  throw new Error("tagline must not be only whitespace");
}
if (TAGLINE.includes("\n") || TAGLINE.includes("\r")) {
  throw new Error("tagline must be a single line");
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, TAGLINE, "utf8");
// Read back and confirm the file holds exactly the tagline: no trailing
// newline, no encoding surprise, nothing appended.
if (readFileSync(outPath, "utf8") !== TAGLINE) {
  throw new Error("entry.txt does not match the tagline exactly");
}
