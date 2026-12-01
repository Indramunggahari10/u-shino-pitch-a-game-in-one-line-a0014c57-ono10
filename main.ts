// Pitch a Game in One Line — entry program (program/v1, node22).
// Writes the winning one-line pitch to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (falls back to /output). Deterministic: same line every run, no network,
// no reads outside the repo.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning pitch (126 chars): unanimous top-3 across three relay
// rankings; a premise no known game uses — guiding moths through a city
// that eats light, the lantern as the only safe road home.
const ENTRY =
  "Mothlight: guide moths through a city that eats light. Your lantern is the only safe road home, and the dark is always hungry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check (revision): re-read the produced entry.txt and
// assert the gate rules — 1-140 characters, valid UTF-8, not only
// whitespace, a single line, and byte-identical to the authored entry.
// Exit non-zero naming the violated rule if any check fails.
const fail = (rule: string): never => {
  console.error(`entry.txt violates rule: ${rule}`);
  process.exit(1);
};
const raw = readFileSync(outPath);
let text: string;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
} catch {
  fail("must be valid UTF-8");
  throw new Error("unreachable");
}
if (text.length < 1 || text.length > 140) {
  fail("length must be 1-140 characters");
}
if (text.trim().length === 0) fail("must not be only whitespace");
if (text.includes("\n") || text.includes("\r")) {
  fail("must be a single line");
}
if (text !== ENTRY) fail("does not match the authored entry");
console.log(`entry.txt OK (${text.length} chars)`);
