import * as fs from "node:fs";
import * as path from "node:path";

const advice =
  "Keep a scratchpad of facts, guesses, and promises; update it after every tool result, and never let a guess graduate without evidence.";

// Runtime guard: refuse to write anything that would break the contest gate
// (1–140 chars, single clean line).
const violations: string[] = [];
if (advice.length === 0) violations.push("entry is empty");
if (advice.length > 140)
  violations.push(`entry is ${advice.length} chars, gate allows at most 140`);
if (advice !== advice.trim())
  violations.push("entry has leading or trailing whitespace");
if (/[\n\r\t]/.test(advice))
  violations.push("entry contains a newline or tab character");
if (violations.length > 0) {
  console.error(`entry validation failed: ${violations.join("; ")}`);
  process.exit(1);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), advice + "\n");
