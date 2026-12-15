// Lock the Character, Lock the Look — tier-check improvement entry.
// Original character "Sora"; twists: flip-test QC, still-approval gate,
// bg plate + state log, thumbnail silhouette test, worked 3-shot example.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "SORA LOCK",
  "1 SHEET front/side/back+5expr. SORA='3.5-head,round face,3 freckles LEFT,black bob,teal streak RIGHT#0FA3A3,mustard coat#E8A812,satchel LEFT,socks L-teal/R-mustard' verbatim",
  "2 Flux.1-dev seed7319 28st CFG3.5;LoRA r16 w.85+IP-Ad.70(sheet);approve 720p still before animating",
  "3 SHOT'[SORA][ACTION][CAM 35mm][LIGHT 4500K]gouache seed7319' NEG'extra fingers,morph,text';bg plate+state log/scene;img2vid 5s24fps motion.35;last=next first,ref=sheet always,never last frame",
  "4 S1 rain,satchel LEFT S2 bell closeup,gasps,freckles LEFT S3 umbrella,socks L-teal/R-mustard",
  "5 VOICE 1st clone60s:240±10Hz 150wpm stab.65;≤12w,.4s pause;lipsync≤40ms,lips shut m/b/p",
  "6 amb-28dBFS unbroken;ukulele84BPM-20dB duck-6;SFX@contact:steps-18dB,bell-22dB",
  "7 FLIP-TEST mirror:freckles/streak/satchel/socks swap sides,regen same seed;64px thumb silhouette=Sora;ΔE≤3,flicker≤2%,face≥.85,hands/eyes@200%",
  "8 Upscale2x→1920x1080,RIFE48fps,H.264 CRF16,-14LUFS/-1dBTP",
  "FIX drift→adapter.85;lipflap→audio-1st;flicker→motion.25",
].join("\n");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");

// Self-check the gate: 1..1000 characters, read-back identical.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 1000) throw new Error(`gate: ${chars} chars`);
if (written !== FORMULA) throw new Error("gate: read-back mismatch");
if (!written.includes("FLIP-TEST")) throw new Error("gate: marker missing");
if (!written.includes("approve 720p still")) throw new Error("gate: still gate missing");
console.log(`entry.txt written: ${chars} chars`);
