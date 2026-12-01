import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sir, this cube isn't ice — it's a south-facing waterfront lot, and your igloo just became beachfront property with a seal for a neighbour and a rent cheque that never thaws.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The bounty gate: one line, 1-199 characters, never blank. Fail loudly
// instead of shipping an entry the judge would reject.
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  LINE.includes("\n") ||
  LINE.trim() === ""
) {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
