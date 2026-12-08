// Entry for "30-Scene-Locked: The Milo Animation Formula":
// a locked character, pipeline and 30-scene list for a cat short:
// one prompt template, one character lock, one pipeline, 30 beats.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'PROMPT: "Milo the orange cat, [scene], brass lantern, rain, teal night, warm light, soft 3D, [camera]." CHAR LOCK: chubby orange tabby, cream belly, hazel eyes, torn left ear, 2.5 heads tall, identical x30. WORK: Midjourney > Runway 5s > Premiere, 24fps, 9:16. SOUND: harp + rain loop, lantern hum 220Hz, gentle VO. SCENES: 1 rain 2 Milo 3 lantern 4 drip 5 knock 6 glow 7 cat 8 path 9 puddle 10 bridge 11 owl 12 door 13 window 14 attic 15 key 16 stair 17 dark 18 light 19 friend 20 run 21 hide 22 found 23 hug 24 home 25 dry 26 warm 27 sleep 28 dream 29 dawn 30 purr.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
