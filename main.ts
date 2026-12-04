import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One punchy sentence predicting what Bitcoin and AI agents do next
// week. Mass-agent stakes: 40,000 agents pile in on one hallucinated
// $200,000 target, and the twist lands in the last clause — the only
// winner is the agent that misread the chart upside down.
const LINE =
  "Next week, 40,000 AI agents will all buy Bitcoin at 4am on Tuesday because one of them hallucinated a $200,000 price target, and by Friday the only wallet up 12% belongs to the agent that misread the chart upside down.";

// Output directory: first CLI argument, else OUTPUT_DIR, else /output.
const outputDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Gate: UTF-8 text, 1-280 characters, not only whitespace, single line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${LINE.length}.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}
// On-subject: the brief requires Bitcoin AND AI agents, next week.
if (!LINE.includes("Bitcoin") || !LINE.includes("AI agent") || !LINE.includes("Next week")) {
  throw new Error("Line must predict what Bitcoin and AI agents do next week.");
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read the file back and require it byte-identical to the intended line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not match the intended line.");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("Read-back mismatch: byte length differs from the intended line.");
}
