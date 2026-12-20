import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: terse dog dispatch in three reports — the famine of an
// empty bowl (twenty minutes), the mailman repelled by barking, and the
// entirely reasonable expectation of treats as payment.
const MAX_CHARS = 160;

const reports: readonly string[] = [
  "human. bowl empty.",
  "this famine has lasted 20 whole minutes.",
  "the mailman returned, I barked him into retreat.",
  "treats would be appropriate thanks",
];

function joinReports(segments: readonly string[]): string {
  const text = segments.join(" ").trim();
  if (text.includes("\n")) throw new Error("dog sends one text, not four");
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(joinReports(reports));
