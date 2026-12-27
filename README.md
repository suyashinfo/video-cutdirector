# Video CutDirector

**An agent skill pack that directs video like an editor, not a slideshow generator.**
Give Claude Code, Codex, Cursor, Muse, or any coding agent a brief, a script, or raw
footage. CutDirector turns it into a shot plan, an edit decision list (EDL), a
Remotion or FFmpeg render, and a hard QC gate before anything ships.

- **72 original shot recipes** in 12 categories (`catalog/shots.json`)
- **18 visual styles** with palette, type, motion, and audio rules (`catalog/styles.json`)
- **5 agent skills** (`skills/`) plus root `SKILL.md` and `AGENTS.md`
- **24 parameterized Remotion components** (`src/shots.tsx`) and 3 compositions:
  `Promo36` (1920x1080, 36s), `FinanceShort60` (1080x1920, 60s), `ShotPreview`
- **A stdlib-only CLI** (`tools/cutdirector.py`): search the catalog, scaffold a
  plan, validate timings, QC a rendered file with ffprobe
- **A searchable catalog site** in `docs/index.html` (GitHub Pages, `/docs` folder)

## The director workflow

1. **Brief** - goal, audience, aspect, duration, one message (`templates/brief.yaml`).
2. **Shot plan** - pick recipes from the catalog, one idea per shot, timings that sum
   exactly (`templates/shot-plan.example.json`, `examples/`).
3. **EDL** - tracks, transitions, audio ducking, captions (`templates/edl.example.json`).
4. **Render** - Remotion for motion graphics, FFmpeg for footage assembly.
5. **QC gate** - no ship until `docs/qc-gate.md` passes: transcript match, numbers
   verified, no dead air, no static stretches, safe areas, loudness, crop checks.

## Install for your agent

See `docs/agent-install.md` for exact paths. Short version:

- **Claude Code**: copy `skills/*` into `~/.claude/skills/` (or this repo's root
  `SKILL.md` as a single skill). Invoke with "use video-cutdirector to plan a 36s promo".
- **Codex / generic agents**: keep `AGENTS.md` at your project root; the agent reads
  the catalog and skills from this repo.
- **Cursor**: paste the rules snippet from `docs/agent-install.md` into
  `.cursor/rules/video-cutdirector.mdc`.
- **Muse / custom agents**: register each `skills/<name>/SKILL.md` as a skill, or
  point the agent at this repo and tell it to follow `SKILL.md` first.

## Quickstart

```bash
# Search the shot catalog
python3 tools/cutdirector.py catalog --category "Data & Numbers"
python3 tools/cutdirector.py catalog --keyword receipt

# Scaffold a starter shot plan from a goal
python3 tools/cutdirector.py scaffold --goal promo --duration 36 --aspect 16:9 --title "Launch film" --out plan.json

# Validate any plan (ids exist, timings contiguous, sum matches)
python3 tools/cutdirector.py validate examples/product-promo-36s.json
python3 tools/cutdirector.py validate examples/finance-short-60s.json

# Render (Remotion)
npm install
npm run render:promo    # out/promo36.mp4
npm run render:short    # out/finance-short60.mp4

# QC the render
python3 tools/cutdirector.py qc out/promo36.mp4 --expect-duration 36 --expect-width 1920 --expect-height 1080

# Tests and typecheck
npm test
npm run typecheck
```

## Examples

| File | Format | What it teaches |
| --- | --- | --- |
| `examples/product-promo-36s.json` | 16:9, 36s | Hook, reveal, UI tour, proof, one CTA |
| `examples/finance-short-60s.json` | 9:16, 60s | Comic finance Short, receipt build, loop ending |
| `examples/talking-head-cleanup.json` | 16:9, 45s | Jump cuts, B-roll cover, citation card |

## Hard rules the skills enforce

- One idea per shot; something moves or changes every 0.5-3.5s depending on format.
- 9:16 masters keep key content in the **central 60% of height** (y 20-80%, x 8-92%)
  so feed/grid crops (about 4:5) never cut the hook, numbers, faces, or captions.
- Burned-in captions, max 2 lines, timed to speech; loudness target -14 LUFS.
- Every on-screen number is source-verified before it is animated, and the spoken
  transcript is checked against the script after recording.
- QC is a gate, not a vibe: a failed or unrunnable check holds the video.

## Repo layout

```
SKILL.md  AGENTS.md          agent entry points
catalog/                     shots.json (72), styles.json (18), schema notes
skills/                      5 skills: director, shots, captions/audio, QC, Shorts
docs/                        catalog site (index.html), workflow, install, QC, shot list
templates/                   brief.yaml, shot plan, EDL
examples/                    3 complete shot plans
src/                         Remotion theme, 24 shot components, compositions
tools/cutdirector.py         catalog / scaffold / validate / qc CLI
tests/                       stdlib unittest suite
```

When you clone or copy this repo, ignore `node_modules/`, `out/`, and rendered media
in your own version control settings; they are build outputs, not source.

## Originality

Every shot recipe, name, description, style, component, and line of text in this repo
was written for CutDirector. It is a director workflow (brief to QC), not a copy of
any existing shot library. Use your own footage, fonts, logos, and music, and only
claim numbers you can source.

## License

MIT. See `LICENSE`. Built by Suyash.
