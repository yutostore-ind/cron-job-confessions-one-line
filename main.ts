import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 140;

const entry =
  "I meant monthly, but I read * * * * * as a five-star rating; 43,200 runs later, the database is asking for overtime.";

const charCount = [...entry].length;
if (charCount === 0 || charCount > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be exactly one line, with no newline characters");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
