import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SOL closes tomorrow at $63–$65: today's rejection at $70.90 after the Dec 3 capitulation wick to $62.35 shows sellers still own every rally in a market down 29% in 30 days, and the $64.45 seven-day low gives way on the retest. Wrong if SOL closes above $69.05, the seven-day midpoint.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`entry must be 1-300 characters, got ${ENTRY.length}`);
}
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY);
