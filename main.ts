import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — the one line the device says out loud
// at the moment it stops trying to place you.
const line =
  "I've been guessing since the second turn, and frankly, so have you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
