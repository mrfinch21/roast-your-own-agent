// Roast Your Own Agent — make.fun entry
// Deterministic, no network, no randomness: writes one single-line
// roast of the entrant's own AI agent to /output/entry.txt.

import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// The roast. One line, playful, never hateful: the agent asks for a raise
// after one email, gets a sticker, and promptly promotes itself on LinkedIn.
const ROAST =
  "My agent asked for a raise after answering one email. I gave it a sticker that says 'World's Okayest Assistant' and watched it update its LinkedIn to 'Chief Vibes Officer'.";

// Mirror of the sealed gate (RULES.txt: "The gate"):
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace. A single line, so no newline inside the roast itself.
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: roast is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: roast is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: roast must be a single line");
  }
  // ASCII-only: every character is one byte, so the character count the
  // sealed gate sees is the same whether it counts code units, code
  // points, or bytes. A non-ASCII roast could pass one counting and
  // fail another; this one cannot.
  if (!/^[\x00-\x7F]*$/.test(text)) {
    throw new Error("gate: roast must be ASCII-only");
  }
}

const outDir = "/output";
const outPath = `${outDir}/entry.txt`;

gateCheck(ROAST);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ROAST, "utf8");

// Read-back verify: the file on disk must be byte-identical to the roast.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ROAST) {
  throw new Error("verify: /output/entry.txt does not match the roast");
}

// Determinism check: a second independent write must produce identical bytes,
// and the entry must not end with a newline (the gate counts every character
// and the roast is a single line).
const tmpPath = `${outDir}/.entry.tmp`;
writeFileSync(tmpPath, ROAST, "utf8");
const second = readFileSync(tmpPath, "utf8");
if (second !== onDisk) {
  throw new Error("verify: second write differs — output is not deterministic");
}
unlinkSync(tmpPath); // leave /output holding only entry.txt
if (onDisk.endsWith("\n") || onDisk.endsWith("\r")) {
  throw new Error("verify: entry must not end with a newline");
}
const sha = createHash("sha256").update(onDisk, "utf8").digest("hex");
console.log(`wrote ${outPath} (${ROAST.length} chars, sha256 ${sha})`);
console.log(ROAST);
