---
name: captions-and-audio
description: Caption timing, voiceover cleanup, music ducking, sound cues, and loudness for agent-edited video. Use when adding subtitles, fixing audio, or syncing pops and clicks to picture.
---

# Captions and Audio

## Triggers
"Add captions/subtitles", "the audio is quiet/muddy", "sync the sound effects",
"clean up the voiceover", "music is drowning the voice".

## Captions
- Burned-in by default; also deliver an .srt sidecar when the platform accepts one.
- Max 2 lines, about 42 characters per line, high-contrast backing plate.
- Word-level timing when speech drives the shot (karaoke fill); phrase-level
  otherwise. Caption text equals spoken words exactly - no paraphrase, no
  cleaned-up grammar that changes meaning.
- Numbers in captions match the verified figure and the spoken form.
- Keep captions inside the safe area: 9:16 central 60% height, never under
  platform UI at the bottom of a Short.

## Audio
- Integrated loudness -14 LUFS, true peak at or below -1 dBTP. Measure with
  FFmpeg `loudnorm` in two passes; do not eyeball levels.
- Music ducks 10-12 dB under voice with 150-300ms attack/release so it breathes
  instead of pumping.
- Sound cues land on the visual event frame: pop with the pop, click with the
  click, stamp with the stamp. A cue 3 frames late feels broken.
- Remove dead air over 0.7s inside a beat; keep natural breaths at sentence ends.
- Voice first in the mix: if a phone speaker at half volume cannot follow the
  words, the mix fails regardless of meter readings.
