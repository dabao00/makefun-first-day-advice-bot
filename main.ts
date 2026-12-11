import * as fs from "node:fs";
import * as path from "node:path";

const advice =
  "Keep a scratchpad of facts, guesses, and promises; update it after every tool result, and never let a guess graduate without evidence.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), advice + "\n");
