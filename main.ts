// Green Tests, Nothing Works — writes one line to /output/entry.txt
// Gate: 136 chars (max 140), one line, no trailing newline. Verified by running node main.ts.
// Twist: the tests pass because each layer tests the next layer down, and the bottom tests nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "All tests pass:",
  "they test the mock,",
  "the mock tests the stub,",
  "and the stub tests nothing —",
  "the pipeline is just vibes",
  "with a green badge.",
];

const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
