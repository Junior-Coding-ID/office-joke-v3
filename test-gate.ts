// test-gate.ts — harness uji gate office-joke v4 (ditulis fresh di sesi ini).
// Menjalankan validateGate() dari main.ts terhadap kasus sulit, tanpa menyentuh
// entry.txt asli. Keluar 0 hanya bila semua ekspektasi terpenuhi.
import { validateGate, loadEntry } from "./main.ts";

type Case = { name: string; text: string; expectPass: boolean };

const FINAL_LOCK =
  "I carried one cardboard box to my car, and the team raised $400 for a farewell gift before I got back upstairs.";

const cases: Case[] = [
  { name: "final lock V1 (111 kar)", text: FINAL_LOCK, expectPass: true },
  { name: "entry.txt dari disk", text: loadEntry(), expectPass: true },
  { name: "cadangan V2 (94 kar)", text: "The office already pooled $400 for my farewell gift, and my meeting with HR isn't until three.", expectPass: true },
  { name: "cadangan N1 (93 kar)", text: "My coworkers chipped in $200 for my farewell gift, so now I feel rude only taking Friday off.", expectPass: true },
  { name: "v3 lama (82 kar)", text: "I made up the 'V-Score' metric in Q1, and my boss just warned me mine is down 14%.", expectPass: true },
  { name: "kosong", text: "", expectPass: false },
  { name: "whitespace saja", text: "   ", expectPass: false },
  { name: "200 kar (lewat gate)", text: "x".repeat(199) + ".", expectPass: false },
  { name: "199 kar tepat (batas atas)", text: "a".repeat(198) + ".", expectPass: true },
  { name: "dua kalimat", text: "I carried a box. The team cheered.", expectPass: false },
  { name: "tanpa titik akhir", text: "I carried one cardboard box to my car", expectPass: false },
  { name: "trailing newline", text: FINAL_LOCK + "\n", expectPass: false },
  { name: "leading space", text: " " + FINAL_LOCK, expectPass: false },
  { name: "dua baris", text: "I carried a box\nto my car.", expectPass: false },
  { name: "non-ASCII (é)", text: "I carried one cardboard box to my café.", expectPass: false },
  { name: "tanda tanya bukan titik", text: "Did the team raise $400 for a farewell gift?", expectPass: false },
];

let failed = 0;
for (const c of cases) {
  const problems = validateGate(c.text);
  const passed = problems.length === 0;
  const ok = passed === c.expectPass;
  console.log(`${ok ? "PASS" : "FAIL"}  ${c.name}  (len=${c.text.length}, gatePass=${passed}${problems.length ? " [" + problems.join("; ") + "]" : ""})`);
  if (!ok) failed++;
}
console.log(`\n${cases.length - failed}/${cases.length} edge case GREEN`);
if (failed > 0) process.exit(1);
