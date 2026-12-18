// One Line: The Fridge at Midnight
//
// Joke structure, beat by beat:
//   1. Setup — a specific, instantly recognisable scene: midnight, fridge door.
//   2. Escalation — the errand is framed as diplomacy, not snacking, which
//      raises the stakes absurdly for such a small domestic moment.
//   3. Twist — the food talks back, but instead of judging or staring (the
//      obvious gag), it negotiates like a seasoned diplomat.
//   4. Punchline — the treaty's real price is secrecy from a third party:
//      the morning version of the narrator, who will never know.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat 1 — setup: time and place, no wasted words.
const setup = "At midnight I opened the fridge";

// Beat 2 — escalation: a snack run recast as a peace negotiation,
// with the diet cast as the opposing side.
const mission = " to negotiate a ceasefire with my diet,";

// Beat 3 — twist: the leftover cake answers, calm and businesslike,
// offering terms rather than temptation.
const negotiator = " and the leftover cake offered generous terms:";

// Beat 4a — the first term is almost reasonable, which lulls the reader.
const firstTerm = " one slice now,";

// Beat 4b — punchline: the second term reveals the real conspiracy,
// and lands the joke on the split between night-me and morning-me.
const punchline = " and nobody tells the morning version of me.";

const line = setup + mission + negotiator + firstTerm + punchline;
const output = line + "\n";

// Gate: the entry file must hold 1-280 characters, newline included.
if (output.length < 1 || output.length > 280) {
  throw new Error(
    `entry.txt must be 1-280 characters including newline, got ${output.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
