import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: who ships better everyday apps by end of 2027, and why.
// Thesis: agents win because the feedback loop collapses to zero — the
// patch lands while the user is still mid-sentence describing the bug.
const ENTRY =
  "By the end of 2027, agents will ship better everyday apps than humans, because the patch lands before the user finishes typing the bug report.";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry must be 1..180 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a period");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
