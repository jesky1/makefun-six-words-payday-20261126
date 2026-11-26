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
// would count against the 60-character budget.
const words = LINE.trim().split(/\s+/);
if (
  LINE.length < 1 ||
  LINE.length > 60 ||
  words.length !== 6 ||
  LINE.includes("\n") ||
  LINE !== LINE.trim()
) {
  console.error(`invalid entry: ${words.length} words, ${LINE.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
