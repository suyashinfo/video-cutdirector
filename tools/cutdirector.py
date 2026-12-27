#!/usr/bin/env python3
"""Video CutDirector CLI: catalog search, plan scaffold/validate, render QC.

Stdlib only. Exit codes: 0 pass, 1 validation/QC failure, 2 usage or IO error.
"""
import argparse
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load_catalog():
    with open(os.path.join(ROOT, "catalog", "shots.json")) as f:
        return json.load(f)


def cmd_catalog(args):
    data = load_catalog()
    shots = data["shots"]
    if args.category:
        shots = [s for s in shots if s["category"].lower() == args.category.lower()]
    if args.aspect:
        shots = [s for s in shots if args.aspect in s["aspects"]]
    if args.keyword:
        k = args.keyword.lower()
        shots = [s for s in shots if k in json.dumps(s).lower()]
    if not shots:
        print("No shots match.")
        return 1
    for s in shots:
        print(f"{s['id']:<28} [{s['category']}] {s['name']} - {s['intent']}")
    print(f"\n{len(shots)} of {data['count']} shots.")
    return 0


SCAFFOLDS = {
    "promo": ("16:9", "clean-product-light", [
        ("cold-open-question", 0.09, "Hook question"), ("before-state-freeze", 0.09, "The old way"),
        ("silhouette-lift-reveal", 0.11, "Meet the product"), ("cursor-guided-tour", 0.17, "One flow"),
        ("bar-race-verdict", 0.14, "Measured proof"), ("testimonial-name-card", 0.14, "Customer quote"),
        ("one-action-cta", 0.12, "One action"), ("logo-lockup-hold", 0.14, "Logo hold")]),
    "finance-short": ("9:16", "comic-pop-finance", [
        ("number-first-hook", 0.08, "One number"), ("character-shock-reaction", 0.08, "Reaction"),
        ("receipt-build", 0.16, "The bill, line by line"), ("bar-race-verdict", 0.14, "A vs B"),
        ("cost-of-waiting", 0.14, "Waiting costs more"), ("list-build-stagger", 0.16, "Three moves"),
        ("share-worthy-summary", 0.12, "Share card"), ("loop-back-ending", 0.12, "Loop to hook")]),
    "talking-head": ("16:9", "warm-creator", [
        ("clean-cut-intro", 0.14, "Hook line"), ("jump-cut-punch", 0.28, "Tightened explanation"),
        ("b-roll-over-voice", 0.28, "Footage cover"), ("quote-pull-card", 0.14, "Best sentence"),
        ("next-video-bridge", 0.16, "Next question")]),
    "long-form": ("16:9", "documentary-calm", [
        ("cold-open-question", 0.06, "Cold open"), ("chapter-title-reset", 0.05, "Chapter 1"),
        ("chart-draw-and-annotate", 0.18, "The evidence"), ("process-transparency", 0.22, "How it works"),
        ("chapter-title-reset", 0.05, "Chapter 2"), ("before-after-proof", 0.18, "Proof"),
        ("recap-three-cards", 0.12, "Recap"), ("one-action-cta", 0.14, "One action")]),
}


def build_plan(goal, duration, aspect, title):
    default_aspect, style, seq = SCAFFOLDS[goal]
    aspect = aspect or default_aspect
    shots, t = [], 0.0
    for i, (sid, frac, label) in enumerate(seq):
        end = duration if i == len(seq) - 1 else round(t + duration * frac, 2)
        shots.append({"shot_id": sid, "start_s": round(t, 2), "end_s": round(end, 2),
                      "on_screen_text": label, "voiceover": ""})
        t = end
    return {"title": title, "aspect": aspect, "duration_s": duration, "style": style,
            "safe_area": {"rule": "central-60-height" if aspect == "9:16" else "title-safe-5pct",
                          "x_pct": [8, 92], "y_pct": [20, 80] if aspect == "9:16" else [5, 95]},
            "captions": {"burned_in": True, "max_lines": 2}, "loudness_lufs": -14, "shots": shots}


def cmd_scaffold(args):
    plan = build_plan(args.goal, args.duration, args.aspect, args.title)
    text = json.dumps(plan, indent=2)
    if args.out:
        with open(args.out, "w") as f:
            f.write(text + "\n")
        print(f"Wrote {args.out}: {len(plan['shots'])} shots, {args.duration}s, {plan['aspect']}. "
              f"Validate with: python3 tools/cutdirector.py validate {args.out}")
    else:
        print(text)
    return 0


def validate_plan(plan, catalog_ids):
    errors = []
    for field in ("title", "aspect", "duration_s", "style", "safe_area", "captions", "loudness_lufs", "shots"):
        if field not in plan:
            errors.append(f"missing field: {field}")
    if errors:
        return errors
    if plan["aspect"] == "9:16":
        rule = plan["safe_area"].get("rule", "")
        if rule != "central-60-height":
            errors.append("9:16 plan must declare safe_area.rule = central-60-height")
    if not plan["captions"].get("burned_in"):
        errors.append("captions.burned_in must be true")
    shots = plan["shots"]
    if not shots:
        return errors + ["plan has no shots"]
    t = 0.0
    for i, s in enumerate(shots):
        if s.get("shot_id") not in catalog_ids:
            errors.append(f"shot {i}: unknown shot_id {s.get('shot_id')!r}")
        if abs(s.get("start_s", -1) - t) > 0.01:
            errors.append(f"shot {i} ({s.get('shot_id')}): starts at {s.get('start_s')}, expected {round(t, 2)} (gap or overlap)")
        if s.get("end_s", 0) <= s.get("start_s", 0):
            errors.append(f"shot {i} ({s.get('shot_id')}): end_s must exceed start_s")
        t = s.get("end_s", t)
    if abs(t - plan["duration_s"]) > 0.01:
        errors.append(f"shots sum to {round(t, 2)}s but duration_s is {plan['duration_s']}")
    return errors


def cmd_validate(args):
    try:
        with open(args.plan) as f:
            plan = json.load(f)
    except (OSError, json.JSONDecodeError) as e:
        print(f"ERROR: cannot read plan: {e}")
        return 2
    ids = {s["id"] for s in load_catalog()["shots"]}
    errors = validate_plan(plan, ids)
    if errors:
        print(f"FAIL {args.plan}")
        for e in errors:
            print(f"  - {e}")
        return 1
    print(f"PASS {args.plan}: {len(plan['shots'])} shots, {plan['duration_s']}s, {plan['aspect']}, style {plan['style']}")
    return 0


def cmd_qc(args):
    if not os.path.isfile(args.file):
        print(f"ERROR: file not found: {args.file}")
        return 2
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", args.file],
            capture_output=True, text=True, timeout=60)
        probe = json.loads(out.stdout)
    except (OSError, subprocess.TimeoutExpired, json.JSONDecodeError) as e:
        print(f"FAIL qc: ffprobe could not run ({e}). A check that cannot run is a failed check.")
        return 1
    streams = probe.get("streams", [])
    video = next((s for s in streams if s.get("codec_type") == "video"), None)
    audio = next((s for s in streams if s.get("codec_type") == "audio"), None)
    duration = float(probe.get("format", {}).get("duration", 0))
    failures = []
    if video is None:
        failures.append("no video stream")
        width = height = fps = 0
    else:
        width, height = video.get("width", 0), video.get("height", 0)
        rate = video.get("avg_frame_rate", "0/1")
        num, _, den = rate.partition("/")
        fps = float(num) / float(den) if den and float(den) else 0
    if audio is None:
        failures.append("no audio stream")
    if args.expect_duration and abs(duration - args.expect_duration) > 0.5:
        failures.append(f"duration {duration:.2f}s, expected {args.expect_duration}s (+/-0.5)")
    if args.expect_width and width != args.expect_width:
        failures.append(f"width {width}, expected {args.expect_width}")
    if args.expect_height and height != args.expect_height:
        failures.append(f"height {height}, expected {args.expect_height}")
    status = "FAIL" if failures else "PASS"
    print(f"{status} qc {args.file}: {duration:.2f}s {width}x{height} {fps:.0f}fps audio={'yes' if audio else 'no'}")
    for f in failures:
        print(f"  - {f}")
    return 1 if failures else 0


def main(argv=None):
    p = argparse.ArgumentParser(prog="cutdirector", description="Video CutDirector: catalog, scaffold, validate, qc.")
    sub = p.add_subparsers(dest="command", required=True)
    c = sub.add_parser("catalog", help="Search the 72-shot catalog")
    c.add_argument("--category", help='Exact category, e.g. "Data & Numbers"')
    c.add_argument("--keyword", help="Substring match across all shot fields")
    c.add_argument("--aspect", help="Only shots supporting this aspect, e.g. 9:16")
    c.set_defaults(fn=cmd_catalog)
    s = sub.add_parser("scaffold", help="Generate a starter shot plan")
    s.add_argument("--goal", choices=sorted(SCAFFOLDS), default="promo")
    s.add_argument("--duration", type=float, default=36)
    s.add_argument("--aspect", choices=["16:9", "9:16", "4:5", "1:1"])
    s.add_argument("--title", default="Untitled video")
    s.add_argument("--out", help="Write plan JSON here instead of stdout")
    s.set_defaults(fn=cmd_scaffold)
    v = sub.add_parser("validate", help="Validate a shot plan JSON")
    v.add_argument("plan")
    v.set_defaults(fn=cmd_validate)
    q = sub.add_parser("qc", help="Probe a rendered media file with ffprobe")
    q.add_argument("file")
    q.add_argument("--expect-duration", type=float)
    q.add_argument("--expect-width", type=int)
    q.add_argument("--expect-height", type=int)
    q.set_defaults(fn=cmd_qc)
    args = p.parse_args(argv)
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())
