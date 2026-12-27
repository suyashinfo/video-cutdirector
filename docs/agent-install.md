# Install CutDirector in your agent

Clone or download this repo first. The skills reference `catalog/`, `tools/`,
and `src/` by relative path, so keep the repo folder intact and run commands
from its root.

## Claude Code
Copy the five skill folders into your Claude skills directory:

```bash
mkdir -p ~/.claude/skills
cp -R skills/video-cutdirector skills/shot-director skills/captions-and-audio \
      skills/render-qc skills/shorts-repurpose ~/.claude/skills/
```

Then ask: "Use video-cutdirector to plan a 36 second product promo from this brief."
Alternatively copy the root `SKILL.md` alone as `~/.claude/skills/video-cutdirector/SKILL.md`
for the single-skill version, and keep this repo in the project for the catalog.

## Codex
Keep `AGENTS.md` at the root of the project you are editing in (or copy this
repo into the project). Codex reads it automatically. Point it at the catalog:
"Follow AGENTS.md. Search catalog/shots.json for a receipt shot and build the plan."

## Cursor
Create `.cursor/rules/video-cutdirector.mdc` in your project with:

```md
---
description: Direct video with CutDirector - brief, shot plan, EDL, render, QC
alwaysApply: false
---
Follow SKILL.md in the video-cutdirector repo. Build shot plans only from
catalog/shots.json ids, validate with tools/cutdirector.py, keep 9:16 key
content in the central 60% height, burn in captions, target -14 LUFS, and run
docs/qc-gate.md before calling any render done. Never post without explicit
instruction.
```

## Muse and other custom agents
Register each `skills/<name>/SKILL.md` as a skill (frontmatter carries `name`
and `description`), or simply give the agent this repo and the instruction:
"Read SKILL.md first, then the stage skill that matches the task." The CLI is
stdlib-only Python 3, so any agent with shell access can search, scaffold,
validate, and QC without extra dependencies.

## Verify the install
```bash
python3 tools/cutdirector.py catalog --keyword receipt
python3 tools/cutdirector.py validate examples/finance-short-60s.json
npm test
```
All three should succeed before your first real edit.
