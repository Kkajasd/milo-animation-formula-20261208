// Milo Animation Formula — make.fun entry (program/v1, Node 22 stdlib only).
// Writes the scene-locked animation formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Part 1: title + locked character/sound blocks + reusable prompt template.
const PART1 =
  "MILO FORMULA \u2014 Scene-Locked Animation Bible. " +
  "CHARACTER LOCK (paste verbatim every shot): Milo, round orange tabby kitten, short legs, big amber eyes, pink nose, cream belly, no collar, Pixar-style fur, head:body 1:1.2. " +
  "SOUND LOCK: music-box piano, 72 BPM; rain -18 dB; lantern hum 120 Hz -30 dB; no dialogue; whisper S1/S5 only. " +
  "TEMPLATE: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[LIGHT]+[SOUND]. ";

// Part 2: scene-by-scene application (rainy street -> lantern glow) + workflow.
const PART2 =
  "S1 Rainy street: Milo shakes off rain under an awning; wide; teal-blue night, cobbles mirror neon. " +
  "S2 Alley: Milo follows the glow; dolly-in; amber rim light. " +
  "S3 Lantern found: Milo touches the lantern; close-up; gold bloom, hum swells. " +
  "S4 Lantern lights the street: Milo carries it home; crane rising; rain eases, gold-vs-teal. " +
  "S5 Finale: Milo sleeps beside the lantern; static wide; dawn pink, music-box resolves. " +
  "WORKFLOW: 1) 3-ref character sheet 2) 5s clips Runway Gen-4/Kling 2.1, 24fps, 16:9, fixed seed 3) Topaz 4K 4) DaVinci teal-gold LUT, -16 LUFS 5) QC: same cat every frame; rain/hum never drop.";

const ENTRY = PART1 + PART2;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
