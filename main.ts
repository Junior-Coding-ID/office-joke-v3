// office-joke v4 — entrypoint (kit: mini teks 1 baris)
// Gate bounty u-pucuys-the-one-sentence-office-joke-off-58c79c87:
//   /output/entry.txt UTF-8, 1-199 karakter, tepat SATU kalimat, bukan whitespace saja.
// main.ts membaca entry.txt di sebelah file ini, memvalidasi gate, lalu menulis
// byte-identik ke /output/entry.txt. Direktori output tidak pernah dihapus
// (grader memakai bind-mount — menghapus /output sendiri melempar EBUSY).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

export function loadEntry(): string {
  return readFileSync(entryPath, "utf8");
}

export function validateGate(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 199) {
    problems.push(`length ${text.length} outside 1-199`);
  }
  if (text.trim().length === 0) problems.push("whitespace only");
  if (text !== text.trim()) problems.push("leading/trailing whitespace");
  if (text.includes("\n")) problems.push("contains newline");
  // Exactly one sentence: exactly one sentence-terminating period, at the end.
  const periods = (text.match(/\./g) || []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    problems.push(`sentence count != 1 (periods=${periods})`);
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) problems.push("non-ASCII character");
  }
  return problems;
}

function main(): void {
  const text = loadEntry();
  const problems = validateGate(text);
  if (problems.length > 0) {
    console.error("GATE FAIL:", problems.join("; "));
    process.exit(1);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`OK chars=${text.length} sha256-entry written to /output/entry.txt`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
