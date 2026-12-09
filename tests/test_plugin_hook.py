# Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee
import os
import subprocess
import sys
import tempfile
import unittest

HOOK = os.path.join(os.path.dirname(__file__), "..", "hooks", "auto_rule.py")


def run(config_dir):
    env = dict(os.environ, CLAUDE_CONFIG_DIR=config_dir)
    return subprocess.run([sys.executable, HOOK], env=env, capture_output=True, check=True).stdout.decode("utf-8")


class PluginHookTest(unittest.TestCase):
    def test_prints_rule_only_when_not_already_installed(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertIn("pdistill Auto-Compression", run(d))
            with open(os.path.join(d, "CLAUDE.md"), "w", encoding="utf-8") as f:
                f.write("<!-- PDISTILL_AUTO_RULE -->\n")
            self.assertEqual(run(d), "")


PROMPT_HOOK = os.path.join(os.path.dirname(__file__), "..", "skills", "pdistill", "scripts", "prompt_hook.py")


class PromptHookTest(unittest.TestCase):
    def test_skips_english_raw_and_recursion_without_calling_the_model(self):
        for payload, env in (
            ('{"prompt": "fix the bug"}', {}),
            ('{"prompt": "raw: สวัสดี"}', {}),
            ('{"prompt": "สวัสดี"}', {"PDISTILL_SUBPROCESS": "1"}),
            ("not json", {}),
        ):
            r = subprocess.run([sys.executable, PROMPT_HOOK], input=payload.encode(), env=dict(os.environ, **env), capture_output=True)
            self.assertEqual((r.returncode, r.stdout), (0, b""), payload)


if __name__ == "__main__":
    unittest.main()
