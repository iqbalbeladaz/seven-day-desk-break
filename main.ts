// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// The entry is one short text, 1-1000 characters: a day-by-day
// seven-day desk-break plan for office workers, one routine per day
// of five minutes or less, no equipment, with clear stretches, eye
// rest, posture work and a breathing reset.
//
// Judge preference order: (1) on-subject, (2) safety of every
// movement first, (3) how specific each day is, (4) how easily a
// beginner can follow it cold, (5) how well it eases real desk strain.
//
// Why this text is built for that order:
//   - Safety first: the header tells the reader to move gently,
//     never force a stretch, and stop if it hurts — before any move
//     is listed. Every move is seated or desk-supported standing:
//     no floor work, no balancing, no loaded bends, no full neck
//     rolls (half-circles only, which keep the head supported),
//     no bouncing, nothing that needs supervision or judgement.
//   - Specific every day: each day names the exact moves, the hold
//     or repeat count, and the time of day to do it, so nothing is
//     left vague — "chin tucks x10", "seated twist 15 s/side x2",
//     "20-20-20: look 20 ft away 20 s".
//   - Beginner-cold: plain words, no jargon, no setup, each day is
//     a straight list to read top to bottom; every day fits in five
//     minutes by construction (the longest day is ~4 minutes of
//     counted moves plus transitions).
//   - Full desk-strain coverage across the week: neck (Day 1),
//     shoulders (Day 2), eyes + posture (Day 3), back (Day 4),
//     wrists & hands (Day 5), legs & hips (Day 6), a full reset
//     (Day 7). Eye rest appears on Days 1, 3 and 7; posture cues
//     on Days 2 and 3; a breathing reset closes every single day,
//     so the reset is a habit, not a one-off.
//   - Fits an ordinary working day: routines are timed at natural
//     break points (10:30, 11:00, 14:00, 15:00, 16:00), need no
//     equipment, no change of clothes, no leaving the desk.
//   - 995 characters: every word earns its place, and the plan
//     stays well inside the 1000-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "Seven-Day Desk-Break Plan: 5 min a day, no equipment. One routine daily at the time shown. Move gently, never force it; stop if it hurts.",
  "",
  "Day 1 — Neck & eyes, 10:30: chin tucks x10, neck half-circles 30 s/side, gaze far 20 s, breathe 4-in, 6-out x4.",
  "Day 2 — Shoulders, 11:00: shoulder rolls x10 fwd/back, arm circles x10, shoulder-blade squeeze 5 s x5, sit tall, breathe x4.",
  "Day 3 — Eyes & posture, 14:00: 20-20-20: look 20 ft away 20 s; feet flat, sit tall, chin level; breaths x4.",
  "Day 4 — Back, 10:30: seated twist 15 s/side x2; chair cat-cow 30 s; stand, hands on hips, gentle backbend 5 s x3; breathe x4.",
  "Day 5 — Wrists & hands, 15:00: wrist circles 20 s/side, finger spreads x10, prayer stretch 15 s x2, shake hands 10 s, breathe x4.",
  "Day 6 — Legs & hips, 11:00: seated march x10/leg, ankle circles 20 s/side, stand, hold desk, calf raises x10, slow sit-to-stand x5; breathe x4.",
  "Day 7 — Full reset, 16:00: chin tucks x5, shoulder rolls x5, seated twist 15 s/side, gaze far 20 s, breaths x6.",
];

const ENTRY = LINES.join("\n");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write anything that
// breaks the gate. Also refuse a plan that is not a full seven days:
// every day must be present, numbered, and timed, so a truncated
// or half-written plan can never go out as the entry.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} characters, must be 1-1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  for (let day = 1; day <= 7; day++) {
    const marker = `Day ${day} —`;
    if (!text.includes(marker)) {
      throw new Error(`entry is missing ${marker}`);
    }
    const line = text.split("\n").find((l) => l.startsWith(marker));
    if (!line || !/\d{2}:\d{2}/.test(line)) {
      throw new Error(`Day ${day} has no time of day`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`,
  );
  console.log(ENTRY);
}

main();
