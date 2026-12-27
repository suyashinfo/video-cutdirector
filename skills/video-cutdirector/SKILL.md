---
name: video-cutdirector
description: Direct and edit video end to end - brief, shot plan, EDL, Remotion/FFmpeg render, QC gate. Use for promos, Shorts, talking-head cleanup, explainers, and long-form.
---

# Video CutDirector (director)

## Triggers
"Make a promo", "edit this footage", "turn this script into a video", "cut a
Short from this", "why does this video feel slow".

## Workflow
1. Brief first (`templates/brief.yaml`): goal, audience, aspect, duration, one
   message, proof, one CTA. Unverified numbers are flagged, never animated.
2. Shot plan from `catalog/shots.json` ids and one style from
   `catalog/styles.json`. One idea per shot, contiguous timings, exact sum.
   Validate: `python3 tools/cutdirector.py validate plan.json`.
3. EDL with tracks, transitions, ducking, captions, per-shot sound cues.
4. Render: Remotion components in `src/shots.tsx`, or FFmpeg fallbacks per shot.
5. QC gate (`docs/qc-gate.md`) in full. Failed or unrunnable check = hold.

## Hard rules
- Hook inside 3s; no logo intro before the hook.
- Shorts: cut every 2.5-3.5s, internal change every 0.5-1.5s, no static
  stretch over 2s. Promo: cut every 3-5s. Long-form: pattern interrupt or
  chapter reset at least every 45-60s.
- 9:16 key content in central 60% height (y 20-80%, x 8-92%) for 4:5 crops.
- Burned-in captions, max 2 lines, exact words. Loudness -14 LUFS, peak -1 dBTP.
- Hold every animation's final state at least 12 frames.
- Rendering is not publishing. Never post without an explicit instruction.
