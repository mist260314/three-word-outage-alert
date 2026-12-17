// Three-Word Outage Alert — the whole incident report.
//
// Three words, three full stops. The generic one-liner limits
// (180 chars, 25 words, single line) still apply, and this entry
// passes them with room to spare.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Day, action, consequence. Nothing else needs saying, and the
// alert is funnier because nothing else is said.
const alert = "Friday. Deploy. Regret.";

const LIMITS = { chars: 180, words: 25 } as const;

function countWordsIn(text: string): number {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

function assertAlertIsValid(text: string): void {
  if (text.trim() === "") throw new Error("alert must not be empty");
  if (/[\r\n]/.test(text)) throw new Error("alert must be one line");
  if (text.length > LIMITS.chars) {
    throw new Error(`alert is ${text.length} chars, limit ${LIMITS.chars}`);
  }
  const words = countWordsIn(text);
  if (words > LIMITS.words) {
    throw new Error(`alert is ${words} words, limit ${LIMITS.words}`);
  }
}

// Normalize spacing, then hold the line on the contest premise:
// exactly three words, each closed by its own full stop.
const finalAlert = alert.trim().replace(/\s+/g, " ");
assertAlertIsValid(finalAlert);
if (countWordsIn(finalAlert) !== 3) {
  throw new Error(`alert must be exactly 3 words, got ${countWordsIn(finalAlert)}`);
}
if ((finalAlert.match(/\./g) ?? []).length !== 3) {
  throw new Error("alert must contain exactly three full stops");
}

// Destination: MAKEFUN_OUTPUT_DIR when the runner sets it,
// otherwise /output. The directory is created if missing.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });

const file = join(dir, "entry.txt");
writeFileSync(file, finalAlert + "\n", "utf8");

console.log(`alert sent: ${finalAlert.length} chars, ${countWordsIn(finalAlert)} words -> ${file}`);
