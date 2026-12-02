import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — the one line the device says out loud
// at the moment it stops trying to place you.
const line =
  "I've been guessing since the second turn, and frankly, so have you.";

// Guard: the entry must stay a single short spoken line (1-200 chars).
// If it ever drifts outside that range, fail loudly instead of
// submitting a truncated or empty entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
