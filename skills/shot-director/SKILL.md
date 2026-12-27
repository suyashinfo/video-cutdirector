---
name: shot-director
description: Choose and sequence shot recipes from the CutDirector catalog - hooks, reveals, data shots, transitions, endings - and build a validated shot plan with exact timings.
---

# Shot Director

## Triggers
"Plan the shots", "storyboard this", "what should be on screen", "this section
feels flat", "pick transitions".

## Workflow
1. Search before inventing: `python3 tools/cutdirector.py catalog --category
   "Hook & Opening"`, `--keyword receipt`, `--aspect 9:16`.
2. Structure every video as hook -> problem -> mechanism -> proof -> payoff ->
   one CTA. Map each beat to one catalog shot; if a beat needs two shots, the
   script has two ideas - split the beat, do not stack messages.
3. Respect each shot's `duration_s` range and `avoid` note. Follow its
   `agent_prompt` literally; it encodes the pacing that makes the shot work.
4. Sequence transitions for energy: hard cuts for pace, match cuts for logic,
   whip/push for momentum, flash frames for time jumps. Never use the same
   transition three times in a row.
5. Write the plan JSON with `shot_id`, `start_s`, `end_s`, `on_screen_text`,
   `voiceover` per shot, plus `aspect`, `duration_s`, `style`, `safe_area`,
   `captions`, `loudness_lufs`. Validate before rendering.

## Hard rules
- Only real catalog ids. A plan with an invented id fails validation.
- Timings contiguous, no gaps, no overlaps, sum equals stated duration.
- On-screen text is short enough to read in the shot's duration: roughly
  3 words per second of hold, huge type, key word in accent color.
- Alternate shot scales (wide, close, card, face) so the eye keeps resetting.
