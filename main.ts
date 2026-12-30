import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "We locked ourselves in because you keep calling the spare key 'the responsible one' in front of us.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
