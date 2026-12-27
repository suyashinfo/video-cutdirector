import json
import os
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLI = [sys.executable, os.path.join(ROOT, "tools", "cutdirector.py")]


def load(*parts):
    with open(os.path.join(ROOT, *parts)) as f:
        return json.load(f)


class CatalogIntegrity(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = load("catalog", "shots.json")
        cls.styles = load("catalog", "styles.json")
        with open(os.path.join(ROOT, "src", "shots.tsx")) as f:
            cls.shots_tsx = f.read()

    def test_counts(self):
        self.assertEqual(self.catalog["count"], 72)
        self.assertEqual(len(self.catalog["shots"]), 72)
        self.assertEqual(len(self.catalog["categories"]), 12)
        self.assertGreaterEqual(self.styles["count"], 18)
        self.assertEqual(self.styles["count"], len(self.styles["styles"]))

    def test_six_per_category_and_unique_ids(self):
        ids = [s["id"] for s in self.catalog["shots"]]
        self.assertEqual(len(ids), len(set(ids)))
        for cat in self.catalog["categories"]:
            self.assertEqual(sum(1 for s in self.catalog["shots"] if s["category"] == cat), 6, cat)

    def test_shot_fields_and_components_exist(self):
        required = {"id", "name", "category", "intent", "duration_s", "aspects", "camera",
                    "motion", "transition_in", "transition_out", "audio_cue",
                    "remotion_component", "ffmpeg_fallback", "agent_prompt", "avoid"}
        exported = set(re.findall(r"export const (\w+)", self.shots_tsx))
        self.assertGreaterEqual(len(exported), 18)
        for s in self.catalog["shots"]:
            self.assertTrue(required.issubset(s.keys()), s["id"])
            self.assertIn(s["remotion_component"], exported, s["id"])
            self.assertLess(s["duration_s"][0], s["duration_s"][1], s["id"])


class ExamplePlans(unittest.TestCase):
    def test_examples_validate_and_sum(self):
        expected = {"product-promo-36s.json": 36, "finance-short-60s.json": 60,
                    "talking-head-cleanup.json": 45}
        ids = {s["id"] for s in load("catalog", "shots.json")["shots"]}
        for name, dur in expected.items():
            plan = load("examples", name)
            self.assertEqual(plan["duration_s"], dur, name)
            total = sum(s["end_s"] - s["start_s"] for s in plan["shots"])
            self.assertAlmostEqual(total, dur, places=2, msg=name)
            for s in plan["shots"]:
                self.assertIn(s["shot_id"], ids, name)
            r = subprocess.run(CLI + ["validate", os.path.join(ROOT, "examples", name)],
                               capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            self.assertIn("PASS", r.stdout)

    def test_templates_are_valid_json(self):
        load("templates", "shot-plan.example.json")
        edl = load("templates", "edl.example.json")
        self.assertEqual(edl["fps"], 30)


class CliBehaviour(unittest.TestCase):
    def test_catalog_search(self):
        r = subprocess.run(CLI + ["catalog", "--keyword", "receipt"], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0)
        self.assertIn("receipt-build", r.stdout)

    def test_scaffold_then_validate(self):
        with tempfile.TemporaryDirectory() as d:
            out = os.path.join(d, "plan.json")
            r = subprocess.run(CLI + ["scaffold", "--goal", "finance-short", "--duration", "60",
                                      "--title", "Test", "--out", out], capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            r = subprocess.run(CLI + ["validate", out], capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_validate_rejects_unknown_shot(self):
        with tempfile.TemporaryDirectory() as d:
            plan = load("examples", "product-promo-36s.json")
            plan["shots"][0]["shot_id"] = "not-a-real-shot"
            path = os.path.join(d, "bad.json")
            with open(path, "w") as f:
                json.dump(plan, f)
            r = subprocess.run(CLI + ["validate", path], capture_output=True, text=True)
            self.assertEqual(r.returncode, 1)
            self.assertIn("unknown shot_id", r.stdout)

    def test_qc_missing_file(self):
        r = subprocess.run(CLI + ["qc", os.path.join(ROOT, "no-such-file.mp4")],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 2)


if __name__ == "__main__":
    unittest.main()
