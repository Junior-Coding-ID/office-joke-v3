import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const ENTRY = readFileSync(entryPath, "utf8");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error("entry fails the gate: must be 1-200 chars, got " + ENTRY.length);
}

function isValidGate(text) {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) return false;
  return true;
}

if (!isValidGate(ENTRY)) {
  throw new Error("entry fails the gate: must be 1-200 chars, one line, one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(OUT_DIR, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: output entry.txt differs from entry text");
}
