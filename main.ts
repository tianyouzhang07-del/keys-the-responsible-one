import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The keys speak for themselves: one sentence, written to /output/entry.txt.
const parts = [
  "We locked ourselves in because you keep calling ",
  "the spare key 'the responsible one' ",
  "in front of us.",
];

// Joining the parts keeps the excuse to exactly one sentence (99 characters).
const line = parts.join("");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
