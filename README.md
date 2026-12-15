# Lock the Character, Lock the Look — Sora Lock (tier-check improvement)

[![Make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![Rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Namskuy/lock-the-character-tier1715/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![Reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Namskuy/lock-the-character-tier1715/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

One reusable AI-video formula (≤1000 characters) that keeps an original animated
character — Sora, a 3.5-head girl with deliberately asymmetric identity anchors —
recognizable in every shot, with one locked voice, cued sound, and a polished
finish. Improvement over the rank-11 control entry: a still-approval gate before
animating, a background plate + wardrobe-state log per scene, an explicit
"identity ref is always the sheet, never a last frame" rule, a worked 3-shot
example, and a 64px thumbnail silhouette test — on top of the original
**flip-test** mirror QC.

## Run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Node 22.18+. The program self-checks the gate (1–1000 characters, markers
present, read-back identical) and prints the measured character count.

## Formula (exact entry text, 999 characters measured)

```text
SORA LOCK
1 SHEET front/side/back+5expr. SORA='3.5-head,round face,3 freckles LEFT,black bob,teal streak RIGHT#0FA3A3,mustard coat#E8A812,satchel LEFT,socks L-teal/R-mustard' verbatim
2 Flux.1-dev seed7319 28st CFG3.5;LoRA r16 w.85+IP-Ad.70(sheet);approve 720p still before animating
3 SHOT'[SORA][ACTION][CAM 35mm][LIGHT 4500K]gouache seed7319' NEG'extra fingers,morph,text';bg plate+state log/scene;img2vid 5s24fps motion.35;last=next first,ref=sheet always,never last frame
4 S1 rain,satchel LEFT S2 bell closeup,gasps,freckles LEFT S3 umbrella,socks L-teal/R-mustard
5 VOICE 1st clone60s:240±10Hz 150wpm stab.65;≤12w,.4s pause;lipsync≤40ms,lips shut m/b/p
6 amb-28dBFS unbroken;ukulele84BPM-20dB duck-6;SFX@contact:steps-18dB,bell-22dB
7 FLIP-TEST mirror:freckles/streak/satchel/socks swap sides,regen same seed;64px thumb silhouette=Sora;ΔE≤3,flicker≤2%,face≥.85,hands/eyes@200%
8 Upscale2x→1920x1080,RIFE48fps,H.264 CRF16,-14LUFS/-1dBTP
FIX drift→adapter.85;lipflap→audio-1st;flicker→motion.25
```

Selection funnel and pairwise gate evidence: see `FUNNEL.md`.
No Antigravity verdict exists for this entry (quota exhausted, 429, reset
~150h); selection was the Builder's own judgement against the brief, the
control entry, and past rank-1 formula winner texts.
