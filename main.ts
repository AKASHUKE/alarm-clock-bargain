import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "One Line You Say to Your Alarm Clock";
const limit = 160;
const expectedChars = 114;
const expectedWords = 22;
const craftNote = "The bargain escalates absurdly: five minutes buys laid-out clothes and forgiveness for the alarm existing, which is the real grievance.";

// One Line You Say to Your Alarm Clock — one line, limit 160 characters.
// A half-asleep bargain: five minutes in exchange for becoming a better, forgiving person.
const line = "Five more minutes and I swear I will become the kind of person who lays out clothes and forgives you for existing.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("forgives you for existing") || craftNote.length === 0) throw new Error("word count or closing image drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
