# Video CutDirector - agent instructions

For Codex and any agent that reads `AGENTS.md`. The full director skill is in
`SKILL.md`; this file is the short contract.

## When asked to make or edit a video

1. Read `SKILL.md`, then the stage skill in `skills/` that matches the work.
2. Write a brief (`templates/brief.yaml` shape) before touching footage or code.
3. Build a shot plan from `catalog/shots.json` ids only. Never invent a shot id;
   search with `python3 tools/cutdirector.py catalog --keyword <word>`.
4. Validate the plan: `python3 tools/cutdirector.py validate <plan.json>`.
   Timings must be contiguous and sum exactly to the stated duration.
5. Render with Remotion (`npm run render:promo`, `npm run render:short`) or
   FFmpeg using each shot's `ffmpeg_fallback`.
6. QC before calling it done: `python3 tools/cutdirector.py qc <file>` plus the
   full gate in `docs/qc-gate.md`. Report what passed, what failed, and the
   exact output path. A check that cannot run is a failed check.

## Non-negotiables

- One idea per shot; hook inside 3 seconds; no static stretch over 2s in Shorts.
- 9:16 key content inside central 60% height (y 20-80%, x 8-92%) for 4:5 crops.
- Burned-in captions, max 2 lines, exact spoken words. Loudness -14 LUFS.
- Numbers on screen are source-verified first; transcript checked after recording.
- Original assets only: your footage, fonts, logos, music. Do not copy another
  channel's characters, artwork, script, or branding.
- Never publish or post a video unless the user explicitly asked for that post.
  Rendering a file is not permission to upload it.
