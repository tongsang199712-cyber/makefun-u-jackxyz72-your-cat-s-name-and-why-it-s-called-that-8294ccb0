// make.fun entry: "Your Cat's Name and Why It's Called That: One Line"
// Writes exactly one line of plain text to /output/entry.txt.
// Gate: UTF-8 text of 1 to 280 characters, not only white space.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My cat is called Toast because on his first night home, he fell asleep on top of the toaster.";

// Self-check against the kit's gate: 1-280 UTF-8 characters, one line only.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// The grader reads /output as another user: force world-readable even if
// the file already existed with a stricter mode.
chmodSync("/output/entry.txt", 0o644);
