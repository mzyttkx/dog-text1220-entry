import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: believable dog priorities in dog time — an empty
// bowl is an ancient tragedy, twenty minutes is eternity, and the
// mailman incident is reported as a job already handled.
const line =
  "human. the bowl is empty. it has been empty since the beginning of time (20 minutes). also the mailman is back and i have handled it. you're welcome";
if (line.length > 160) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
