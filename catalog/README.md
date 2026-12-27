# Catalog schema

## shots.json

`{version, count, categories[], shots[]}` - 72 shots, 12 categories, 6 per category:
Hook & Opening, Product Reveal, Screen & UI, Data & Numbers, Character & Comic,
Talking Head, Transition, Camera Move, Text & Typography, Social Shorts,
Trust & Proof, Ending & CTA.

Each shot:

| Field | Meaning |
| --- | --- |
| `id` | Stable kebab-case identifier used in shot plans and EDLs |
| `name` | Human-readable shot name |
| `category` | One of the 12 categories |
| `intent` | The job this shot does in the edit |
| `duration_s` | `[min, max]` sensible duration range in seconds |
| `aspects` | Aspect ratios the shot works in, best first |
| `camera` | Camera position and move |
| `motion` | What animates, and how it settles |
| `transition_in` / `transition_out` | Default handoffs |
| `audio_cue` | Sound that lands on the visual event |
| `remotion_component` | Component in `src/shots.tsx` that implements the shot |
| `ffmpeg_fallback` | How to approximate the shot with FFmpeg only |
| `agent_prompt` | Instruction an agent follows when using this shot |
| `avoid` | The common way this shot gets ruined |

## styles.json

`{version, count, styles[]}` - 18 styles. Each: `id`, `name`, `palette` (4 hex
colors), `typography`, `motion_rules`, `audio_rules`, `safe_area`, `caption_style`.
Pick one style per video and obey it for every shot; mixing styles reads as a
compilation, not a film.

## Extending the catalog

Add shots in the same schema, keep ids unique and kebab-case, point
`remotion_component` at a real component in `src/shots.tsx`, then run
`npm test`. The test suite fails on duplicate ids, missing fields, or components
that do not exist.
