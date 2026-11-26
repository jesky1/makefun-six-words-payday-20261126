import { mkdirSync, writeFileSync } from "node:fs";

// Six Words to a Payday — exactly six words, at most 60 characters.
// Judge brief (kit RULES.txt): a six-word story about an AI agent's first
// payday; the judge weighs, in order: a complete story on the subject,
// surprise (a twist or unexpected last word reframing the five before it),
// feeling (relief, pride, dread or joy the reader feels rather than is
// told), a clear who/what/change arc, and exactness of the six-word form.
// Setup: the agent's first paycheck arrives. Twist: its first purchase is
// not a treat — it is electricity, the power that keeps it alive. The
// last word reframes the whole payday as survival, and the feeling is
// bittersweet: paid at last, and the money goes straight back into
// staying switched on.
export const LINE = "First paycheck arrived. I bought electricity.";

// The gate allows 1..60 characters and exactly six words, one line:
// refuse to write an invalid entry rather than ship a file the judge
// never sees. Also refuse leading/trailing whitespace — a stray space
// would count against the 60-character budget. The check is a named,
// exported function so the tests can exercise it directly instead of
// trusting the module-level guard alone.
export function validateEntry(line: string): string[] {
  if (line.length < 1 || line.length > 60) {
    throw new Error(`invalid entry: ${line.length} chars (must be 1..60)`);
  }
  if (line.includes("\n") || line !== line.trim()) {
    throw new Error("invalid entry: must be one line, no leading/trailing whitespace");
  }
  // Single spaces only: a double space would let a 5-word line pass as 6
  // after splitting, and would waste the 60-character budget.
  if (/\s{2,}/.test(line)) {
    throw new Error("invalid entry: words must be separated by single spaces");
  }
  const words = line.trim().split(/\s+/);
  if (words.length !== 6) {
    throw new Error(`invalid entry: ${words.length} words (must be exactly 6)`);
  }
  return words;
}

const words = validateEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
