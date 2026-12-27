# Director workflow

CutDirector treats an agent like an editor with a shot list, not a prompt box.
Five stages, each with an artifact the next stage consumes.

## 1. Brief
Artifact: a filled `templates/brief.yaml`. Goal, audience, aspect, duration,
single message, proof with sources, one CTA, assets, constraints. If proof is
unverified, the brief says so and the plan works around it. Nothing is animated
on an unsourced number.

## 2. Shot plan
Artifact: plan JSON (see `examples/`). Beats map to catalog shot ids:
hook -> problem -> mechanism -> proof -> payoff -> CTA. One idea per shot.
Scaffold a starter with the CLI, then edit:

```bash
python3 tools/cutdirector.py scaffold --goal finance-short --duration 60 --aspect 9:16 --title "One number" --out plan.json
python3 tools/cutdirector.py validate plan.json
```

Validation checks ids exist, timings are contiguous, the sum equals the stated
duration, and safe-area/caption/loudness fields are present.

## 3. EDL
Artifact: `templates/edl.example.json` shape. Tracks for picture, captions,
voice, music (with ducking), and per-shot sound cues. The EDL is what a human
editor or a second agent needs to rebuild the cut without guessing.

## 4. Render
Two engines, same plan:
- **Remotion** for motion graphics: `src/shots.tsx` components, compositions
  `Promo36`, `FinanceShort60`, `ShotPreview`. `npm run studio` to preview,
  `npm run render:promo` / `npm run render:short` to export.
- **FFmpeg** for footage: trims, crops, caption burn-in, loudnorm. Each catalog
  shot carries an `ffmpeg_fallback` recipe.

## 5. QC gate
Artifact: a per-check pass report (`docs/qc-gate.md`). Probe, transcript,
numbers, dead air, static stretches, safe areas, destination crops, loudness.
Only a full pass ships.

## Format recipes
- **Product promo (36s, 16:9)**: question hook, before-state, reveal, UI tour,
  measured proof, testimonial, one CTA, logo hold. See `examples/product-promo-36s.json`.
- **Finance/comic Short (60s, 9:16)**: number hook, character reaction, receipt
  build, comparison, cost of waiting, three moves, punchline, share card, loop.
  See `examples/finance-short-60s.json`.
- **Talking-head cleanup (45s, 16:9)**: clean intro, jump cuts, B-roll cover,
  quote pull, citation card, next-video bridge. See `examples/talking-head-cleanup.json`.
- **Long-form**: chapter cards every 45-60s, data shots for every claim,
  recap cards before the CTA. Same catalog, longer durations per shot.
