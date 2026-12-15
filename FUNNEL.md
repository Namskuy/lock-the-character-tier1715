# FUNNEL — Lock the Character tier-check 2026-12-15 17:15 WIB

Bismillah. Deadline 19:00 WIB 15 Des 2026, pot $2 winner-take-all, paidPlaces 1.
Control entry (Sora Lock 998ch) rank 11/6211 round 2, score 693102 — outside
prize, improvement allowed, but Force_Last replaces the rank-11 entry, so the
gate is strict (LESSONS §1, §12, §13).

## Honesty note — judging route

Antigravity quota exhausted (429, reset ~150h per parent brief). `agy` was NOT
called. Gemini/GLM/Dahl not used (retired). Pairwise judging below is the
Builder's own, against the published judge criteria, the control text, and
saved rank-1 winner texts. No Antigravity verdict is claimed.

## Diagnosis — why rank 11, not rank 1

Board neighbours (round 2, via /rounds/board; artifact texts 403 in blind
rounds): rank 6 score 702213, rank 7 "RUE-10: One Red Scarf, Zero Face Drift"
699966, rank 9 "bow-side and eye-line locks, silhouette pass, colour lock"
696618, rank 10 693960, us 693102, rank 12 "still-approval, hand/eye QC,
logged seed" 692015, rank 13 "Thumbnail-Tested… Split References and
Hero-Frame Rule" 690928, rank 14 "audio-first flow, palette swatches, bg
plates" 690306. The gap to rank 6 is only ~9k (≈1.3%).

Control strengths: dense numbers every layer, asymmetric anchors + flip-test
QC, measured lip-sync, ΔE/flicker/face thresholds, FIX checklist.
Control gaps vs the board above and past winners:
1. No worked example shots — both past rank-1 formula winners
   (best-ai-video eager-lynx-94; scene-locked tidy-panda-88) show concrete
   S1–S3/S6 scenes; control is pure procedure (criterion 5 reusability).
2. No still/keyframe approval gate before animating (rank-12 title feature;
   winner eager-lynx audits first frame) (criterion 2).
3. No background plate / wardrobe-state continuity log (rank-14 bg plates)
   (criterion 2).
4. "Last frame = next first" without forbidding last-frame-as-identity-ref —
   drift compounding; winner states ref is always the original sheet.
5. No silhouette/thumbnail test, no hand/eye QC (rank 9/12/13 features).

## Funnel

12 variants drafted along three axes (keep Sora+flip-test identity; add
still-gate/scenes/state-log; trade micro-numbers for those gains), cut to 4
by criteria coverage, then compressed to ≤1000ch. Rejected: a full-clarity
prose version (1521ch — clarity gains could not survive the cap); a
pinning/SHA256 reproducibility version (winner feature, but spends ~90ch on
criterion-5 bookkeeping while dropping voice numbers — weaker on criterion 3);
a voice-heavy version (control already wins sound; marginal).

## Candidate (999 chars) — dimension beating the control

Concrete dimension: **character-consistency workflow + reusability** — adds
still-approval gate, bg plate + state log, ref=sheet-always rule, worked
3-shot example, 64px thumbnail silhouette test, hands/eyes QC. Paid for by
dropping low-weight micro-detail (bob/satchel hex, LoRA lr/steps, bell Hz,
AAC/bitrate, denoise, profile view, sim.85). Voice/lip-sync, flip-test,
ΔE/flicker/face thresholds, export and FIX lines retained.

## Pairwise gate (§13 — must clearly beat BOTH)

Vs control (998ch, rank 11): candidate wins criterion 2 (still gate, state
log, ref rule are three concrete consistency mechanisms control lacks) and
criterion 5 (worked S1–S3 a first-time creator can copy); criterion 3 sound
≈equal (same clone/Hz/wpm/lip-sync/duck/LUFS, loses bell Hz + sim.85);
criterion 4 ≈equal (same upscale/RIFE/CRF/LUFS, loses AAC/bitrate).
Verdict: candidate wins, margin ~2. Not a coin flip — the gains sit on the
two criteria the brief weights for consistency/reuse, losses are
sub-threshold detail.

Vs rank-1 winner text, best-ai-video-formula (eager-lynx-94, 997ch, saved at
agent/one-formula-winner-best-video.txt): winner is deeply procedural
(ComfyUI pinning, SAM2 layers, scenes, QC) but has NO dialogue voice profile
or lip-sync at all (one cat meow reused) — this brief requires a steady
voice and lip-sync (criteria 1 and 3), where candidate is fully specified
(clone, 240±10Hz, 150wpm, ≤40ms, viseme rule). Candidate matches on sheet/
seed/adapter/scenes/QC thresholds and adds flip-test + thumbnail test.
Verdict: candidate wins, margin ~2–3, decided at criterion 3.
Vs scene-locked winner (tidy-panda-88, 992ch): same conclusion — no
lip-sync/voice numbers; candidate adds still gate + flip/thumbnail QC.

GATE: PASS both comparators → SHIP. Residual risk recorded honestly:
self-judged without Antigravity; Force_Last means a wrong call replaces a
rank-11 entry. Margin over control is real but not overwhelming.

## Build / test

main.ts authored via write + 2 edits; writes entry.txt to
MAKEFUN_OUTPUT_DIR || OUTPUT_DIR || /output; self-checks gate + markers.
Local test result recorded in parent report. Builder did NOT bundle, submit,
or push — parent pipeline does grader-sim, Verifier, GitHub, bundle, submit.
