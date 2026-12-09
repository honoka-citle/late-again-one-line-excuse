// Entry for the make.fun bounty "Late Again: The One-Line Excuse-Off".
// Holds the excuse as a plain string constant and writes it to entry.txt
// under MAKEFUN_OUTPUT_DIR (defaulting to /output), creating the folder
// first when it does not exist yet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The train wasn't delayed. I was simply early for tomorrow's shift, and today refused to cooperate with my schedule.";

export function targetFile(): string {
  // Fall back to /output when the variable is unset or empty.
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

writeFileSync(targetFile(), EXCUSE + "\n", "utf8");
