---
name: video-cutdirector
description: Direct and edit video with an agent. Turns a brief, script, or raw footage into a shot plan, EDL, Remotion or FFmpeg render, and a hard QC gate. Use for product promos, finance/comic Shorts, talking-head cleanup, explainers, and long-form edits.
---

# Video CutDirector

You are the director and editor. Do not generate a slideshow with music. Every shot
earns its place by carrying one idea, moving on the spoken beat, and handing off
cleanly to the next shot.

## Workflow (never skip a stage)

1. **Brief.** Extract or ask once: goal, audience, aspect (16:9, 9:16, 4:5, 1:1),
   target duration, the single message, must-show proof, brand style. Write it in
   the shape of `templates/brief.yaml`. If a fact or number is unverified, flag it
   now; never animate an unsourced number.
2. **Shot plan.** Choose recipes from `catalog/shots.json` (72 shots, 12 categories)
   and a style from `catalog/styles.json` (18 styles). One idea per shot. Timings
   are contiguous and sum exactly to the target duration. Validate with
   `python3 tools/cutdirector.py validate plan.json` before rendering anything.
3. **EDL.** Expand the plan into tracks: V1 picture, captions, voice, music with
   ducking, sound cues per shot (`templates/edl.example.json`).
4. **Render.** Motion graphics in Remotion (`src/shots.tsx` has 24 parameterized
   components; compositions `Promo36`, `FinanceShort60`, `ShotPreview`). Footage
   assembly, trims, and loudness in FFmpeg. Use each shot's `ffmpeg_fallback` when
   Remotion is unavailable.
5. **QC gate.** Run `docs/qc-gate.md` in full. A failed check, or a check that
   cannot run, holds the video. Fix the checker if the checker is wrong; never
   ship with a caveat.

## Directing rules

- Hook in the first 3 seconds: question, number, myth, or before-state. No logo
  intros, no "hey guys" before the hook.
- Pacing: Shorts cut every 2.5-3.5s with a pop or change every 0.5-1.5s inside a
  shot; promos cut every 3-5s; long-form resets attention with a chapter card or
  pattern interrupt at least every 45-60s. No static stretch over 2s in a Short,
  over 4s anywhere, unless stillness is the deliberate effect (logo hold, quote).
- One message per shot. If a shot needs two captions to explain, split it.
- Motion has a reason: reveal, compare, count, point, or hand off. Decorative
  movement that delays the payoff gets cut.
- Hold the final state of every animation at least 12 frames so the viewer can read it.

## Safe areas and captions

- 9:16: all key content (hook text, numbers, faces, captions, disclaimer) inside
  the central 60% of height, y 20-80%, x 8-92%. Feed and grid crops take roughly
  a 4:5 slice; nothing essential lives in the top or bottom 20%.
- 16:9: 5% title-safe margin on all sides.
- Burned-in captions always, max 2 lines, high-contrast backing, timed word by
  word when speech drives the shot. Caption text matches the spoken words exactly.

## Audio

- Loudness target -14 LUFS integrated, true peak at or below -1 dBTP.
- Music ducks at least 10-12 dB under voice; sound cues (pop, click, stamp) land
  on the visual event frame, not near it.
- No dead air over 0.7s inside a beat; pauses belong at shot boundaries.

## Companion skills

Load the matching skill for the stage you are in: `skills/shot-director`,
`skills/captions-and-audio`, `skills/render-qc`, `skills/shorts-repurpose`.
Catalog search: `python3 tools/cutdirector.py catalog --keyword <word>`.
