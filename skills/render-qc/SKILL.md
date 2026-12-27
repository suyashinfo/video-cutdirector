---
name: render-qc
description: Render Remotion or FFmpeg video and run the CutDirector QC gate - probe, transcript, numbers, dead air, static stretches, safe areas, crops, loudness. Use before calling any video done.
---

# Render and QC

## Triggers
"Render it", "export the video", "check this render", "is it ready to post".

## Render
- Remotion: `npm install`, then `npm run render:promo` or `npm run render:short`.
  Preview single shots with the `ShotPreview` composition in `npm run studio`.
- FFmpeg: assemble per the EDL, apply each shot's `ffmpeg_fallback`, burn
  captions, two-pass `loudnorm` to -14 LUFS.
- Name outputs with format and duration, e.g. `promo36-16x9.mp4`,
  `finance-short60-9x16.mp4`. Keep renders out of version control.

## QC gate (all must pass; see docs/qc-gate.md)
1. Probe: `python3 tools/cutdirector.py qc <file> --expect-duration <s>
   --expect-width <w> --expect-height <h>` - duration, resolution, fps, audio.
2. Transcript of the render matches the script word by word; every number
   spoken matches the verified figure.
3. No dead air over 0.7s inside a beat; no clipped sentence endings.
4. Frame check: sample frames across the full duration; longest near-static
   stretch within limits; no glitches, no text outside safe areas.
5. Crop check: view the 4:5 center crop of 9:16 masters and the cover frame at
   phone size. Hook, numbers, faces, captions must survive.
6. Loudness measured, not assumed: -14 LUFS, peak at or below -1 dBTP.

## Hard rules
- A check that cannot run is a failed check. Fix the checker if it is wrong;
  never ship with a caveat.
- Report results per check with the exact file path. "Looks good" is not QC.
