# QC gate

No video ships on a vibe. Every check below passes, or the video is held.
A check that cannot run counts as failed; fix the checker if the checker is
wrong, then re-run. Never ship with a caveat.

## 1. Probe
```bash
python3 tools/cutdirector.py qc out/promo36.mp4 --expect-duration 36 --expect-width 1920 --expect-height 1080
```
Duration within 0.5s of plan, exact resolution, expected fps, audio stream present.

## 2. Transcript and numbers
Transcribe the render and diff against the script word by word. Every spoken
number matches the verified figure; every on-screen number matches its source
and date. A misheard or fused number is a fail until listened to and resolved.

## 3. Pacing
No dead air over 0.7s inside a beat. No clipped sentence endings. Longest
near-static stretch: at most 2s in Shorts, 4s elsewhere (deliberate logo/quote
holds excepted and noted). Scene changes match the plan's shot boundaries.

## 4. Picture
Sample frames across the full duration. No glitches, no stretched aspect, no
text outside safe areas, no caption covering a face or the key number. Cover
frame readable at phone size.

## 5. Destination crops
For 9:16 masters, view the center 4:5 crop of the hook, key-number, and cover
frames. Hook, numbers, faces, captions, and disclaimer sit inside the central
60% height (y 20-80%, x 8-92%) and survive the crop complete.

## 6. Audio
Integrated loudness -14 LUFS (measured, two-pass loudnorm), true peak at or
below -1 dBTP, music ducked under voice, sound cues on the visual event frame,
words intelligible on a phone speaker at half volume.

## 7. Freshness
Dated content (prices, deadlines, "this week") is checked against its actual
posting slot, not its render date. If the slot makes a claim stale, hold and
rebuild or reframe as evergreen.

## Report format
Per check: PASS/FAIL, the measured value, and the file checked. Example:
`probe PASS 36.0s 1920x1080 30fps audio=yes (out/promo36.mp4)`.
