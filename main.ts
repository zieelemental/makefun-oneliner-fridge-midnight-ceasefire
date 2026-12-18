// One Line: The Fridge at Midnight
//
// Craft notes — why this line is built the way it is:
//
// The comedy runs on a single sustained metaphor: a midnight snack run
// treated with the gravity of an international peace negotiation. Every
// clause has to serve that metaphor or the joke deflates into a plain
// "I ate cake at night" confession, so the line is assembled from five
// named fragments, one per beat:
//
//   1. The scene. Midnight and an open fridge need no explanation —
//      anyone who has dieted has stood in that cold light. Starting
//      here buys instant recognition before a single joke lands.
//   2. The ceasefire framing. The narrator is not "getting a snack";
//      they have come to negotiate, which casts the diet as an enemy
//      state and the narrator as its exhausted envoy. That absurd
//      escalation is what makes the rest of the line possible.
//   3. The cake's terms. Instead of the obvious gag — food staring,
//      judging, or tempting — the leftover cake behaves like a seasoned
//      diplomat tabling a generous offer. "Generous terms" keeps the
//      treaty language alive and sets up the colon: terms are about
//      to be listed, and the reader leans in to hear them.
//   4. The first term. One slice, right now. It is almost reasonable,
//      and that reasonableness is deliberate — it lulls the reader
//      into expecting a modest, sensible treaty.
//   5. The conspiracy clause. The real price was never the slice; it
//      is secrecy. Night-me and the cake form an alliance against a
//      third party — the morning version of the narrator, who keeps
//      the diet, does the regretting, and must never be told. Ending
//      on "morning version of me" lands the punchline on the split
//      self every dieter recognises, rather than on the cake itself.
//
// The whole thing stays one sentence on purpose: a single unbroken
// breath mirrors a negotiation that never pauses, and it keeps the
// punchline arriving as the final clause with nothing after it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat 1 — the scene: midnight, fridge door, cold light, no preamble.
const fridgeDoorMoment = "At midnight I opened the fridge";

// Beat 2 — the ceasefire: snacking recast as diplomacy, diet as foe.
const diplomaticErrand = " to negotiate a ceasefire with my diet,";

// Beat 3 — the counterparty speaks: the cake tables generous terms.
const cakeCounteroffer = " and the leftover cake offered generous terms:";

// Beat 4 — first term of the treaty: modest, immediate, reasonable.
const sliceClause = " one slice now,";

// Beat 5 — secrecy clause: the conspiracy against morning-me.
const secrecyClause = " and nobody tells the morning version of me.";

const treatyClauses: readonly string[] = [
  fridgeDoorMoment,
  diplomaticErrand,
  cakeCounteroffer,
  sliceClause,
  secrecyClause,
];

/**
 * Validate the assembled entry before anything touches disk.
 *
 * Rules enforced:
 *   - every fragment must be non-empty (a blank beat would silently
 *     break the joke's rhythm and could hide an editing mistake);
 *   - the rendered line must be exactly one sentence — a single
 *     terminal full stop, no other sentence-ending punctuation, and
 *     no embedded newline — because the punchline depends on the
 *     line arriving as one unbroken breath;
 *   - the file content (line plus its trailing newline) must fit the
 *     1-280 character gate, newline included.
 */
function assertTreatyIsSound(
  clauses: readonly string[],
  renderedLine: string,
): void {
  for (const clause of clauses) {
    if (clause.trim().length === 0) {
      throw new Error("entry fragments must not be empty");
    }
  }

  if (renderedLine.includes("\n") || renderedLine.includes("\r")) {
    throw new Error("entry must be a single line with no embedded newline");
  }

  const sentenceEnders = renderedLine.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !renderedLine.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence ending in a full stop, ` +
        `found ${sentenceEnders.length} sentence-ending marks`,
    );
  }

  const fileContentLength = renderedLine.length + 1; // trailing newline
  if (fileContentLength < 1 || fileContentLength > 280) {
    throw new Error(
      `entry.txt must be 1-280 characters including newline, ` +
        `got ${fileContentLength}`,
    );
  }
}

const negotiatedLine = treatyClauses.join("");
assertTreatyIsSound(treatyClauses, negotiatedLine);

const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destinationDir, { recursive: true });
writeFileSync(join(destinationDir, "entry.txt"), negotiatedLine + "\n", "utf8");
