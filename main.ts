// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c entry
// (Node 22, standard library only).
//
// One sentence: the funniest excuse for arriving late to a meeting.
// This program writes that line, and nothing else, to /output/entry.txt,
// where the house judge reads it.
//
// Draft 1 (candidate A — the elevator):
//   "Sorry I'm late — my elevator developed stage fright, refused to move
//   until I sang it a lullaby, and then demanded an encore."
//
// Draft 2 (candidate B — the dog's lawyer):
//   "Sorry I'm late — my dog filed a formal complaint about my cooking, so
//   I spent the morning in mediation with a very disappointed golden
//   retriever and his lawyer."
//
// Draft 3 (candidate C — the fridge):
//   "Sorry I'm late — my smart fridge locked me in the kitchen until I
//   apologized to it for eating its last yogurt."
//
// Draft 4 (candidate D — the joust):
//   "Sorry I'm late — my GPS rerouted me through a medieval jousting
//   tournament, and I couldn't leave until I'd lost to a knight named
//   Gary."
//
// Draft 5 (candidate E — CHOSEN: the goose landlord):
//   "Sorry I'm late — a goose stole my car keys, flew them to a rooftop,
//   and refused to give them back until I paid rent in breadcrumbs."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 5 (chosen): the goose landlord. It escalates in three beats —
// theft, rooftop hostage, rent — each more absurd than the last, and the
// twist lands on the final word: the thief is now a landlord and the
// currency is breadcrumbs. Concrete details throughout (car keys, rooftop,
// breadcrumbs), a natural blurted rhythm ("Sorry I'm late —"), and no
// stock excuse anywhere: no traffic, no alarm, no oversleeping.
// Why it beat the others: A and C are one-gag appliances/rooms with a
// single twist; B's lawyer joke needs the setup to land; D's joust is
// absurd but the payoff (losing to Gary) is a shrug, not a reversal.
// Only E makes the excuse itself escalate and ends with the victim paying
// rent to a bird.
// Verified: 131 code points, one sentence, inside the 199-character gate.
const LINE =
  "Sorry I'm late — a goose stole my car keys, flew them to a rooftop, and refused to give them back until I paid rent in breadcrumbs.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 199 characters (the competition's sealed scorer counts
// the same way), one sentence, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (
  codePoints < 1 ||
  codePoints > 199 ||
  LINE.includes('\n') ||
  !LINE.trim()
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
