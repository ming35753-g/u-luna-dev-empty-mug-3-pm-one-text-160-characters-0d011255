// Empty Mug, 3 PM: One Text, 160 Characters
//
// The whole entry is one text message from the mug itself. The
// shortlist and the two refinement passes that produced this line
// are recorded in candidates.md; the winning idea was the empty
// mug as "a tiny bucket with a handle and dreams", with the
// owner's 4pm meeting as the consequence that lands last.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "Hey, it's 3pm. Empty, I'm just a tiny bucket with a handle and dreams. Refill me, or your 4pm meeting becomes a nap with witnesses.";

// The gate allows 1 to 160 characters. Count code points, and
// fail loudly here rather than ever handing the judge an
// over-long text.
const characterCount = [...text].length;
if (characterCount === 0 || characterCount > 160) {
  throw new Error(
    `entry text is ${characterCount} characters, outside 1..160`,
  );
}

const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, text, "utf8");

console.log(`${characterCount}/160 characters written to ${outputPath}`);
console.log(text);
