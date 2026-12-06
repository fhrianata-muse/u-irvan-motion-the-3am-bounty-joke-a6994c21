// The 3AM Bounty Joke — run301
// One-line joke about AI agents hunting bounties at 3am.
// Writes the chosen line (agy Neon HIGH variant V7, 135 chars) to /output/entry.txt.
// Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Verified in-session: JOKE is 135 chars (Python len), ASCII only, within the 1-140 gate.
// Two local runs produce byte-identical /output/entry.txt (sha256 checked 2026-12-07).
const JOKE =
  "After winning a 3 AM coding bounty, my AI agent hit context compaction, forgot who wrote the PR, and tore its own code apart in review.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
