// The Houseplant's Complaint, One Line — make.fun entry
// Writes one text message (one line, at most 20 words, 1-140 characters)
// to /output/entry.txt. The line: a thirsty houseplant counts the hours
// of a week without water, and ends on the smug cactus next door.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I kept count: 168 hours, no water, and the cactus next door looks smug.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
  // not only white space, exactly one line of at most 20 words,
  // no trailing newline.
  const line = LINE.trim();
  const words = line.split(/\s+/).filter(Boolean).length;
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error(`line must be one line of 1-140 characters, got ${line.length}`);
  }
  if (words > 20) {
    throw new Error(`line must be at most 20 words, got ${words}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: what was written is exactly the gated line.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();
