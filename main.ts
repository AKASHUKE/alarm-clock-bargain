import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line You Say to Your Alarm Clock — one line, limit 160 characters.
// A half-asleep bargain: five minutes in exchange for becoming a better, forgiving person.
const line = "Five more minutes and I swear I will become the kind of person who lays out clothes and forgives you for existing.";
if (line.length > 160) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
