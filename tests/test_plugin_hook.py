# Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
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


class WordTriggerTest(unittest.TestCase):
    def hook(self, prompt, fake_claude_body):
        with tempfile.TemporaryDirectory() as home:
            os.makedirs(os.path.join(home, "bin"))
            fake = os.path.join(home, "bin", "claude")
            with open(fake, "w") as f:
                f.write("#!/bin/sh\n" + fake_claude_body + "\n")
            os.chmod(fake, 0o755)
            env = dict(os.environ, HOME=home, PATH=os.path.join(home, "bin") + os.pathsep + os.environ["PATH"])
            env.pop("PDISTILL_SUBPROCESS", None)
            env.pop("PDISTILL_PROVIDER", None)
            payload = '{"prompt": %s, "cwd": "%s"}' % (__import__("json").dumps(prompt), home)
            return subprocess.run([sys.executable, PROMPT_HOOK], input=payload.encode(), env=env, capture_output=True)

    def test_trigger_blocks_and_shows_lite_reply(self):
        for prompt in ("ในโฟลเดอร์นี้มีไฟล์ README ไหม", "Is README in folder here?"):
            r = self.hook(prompt, "echo found")
            out = __import__("json").loads(r.stdout)
            self.assertEqual(out["decision"], "block", prompt)
            self.assertIn("found", out["reason"])

    def test_raw_prefix_and_lite_failure_do_not_block(self):
        self.assertEqual(self.hook("raw: in folder", "echo found").stdout, b"")
        self.assertEqual(self.hook("is it in folder here?", "exit 1").stdout, b"")


class ShowDistilledTest(unittest.TestCase):
    def hook(self, show):
        import json
        with tempfile.TemporaryDirectory() as home:
            os.makedirs(os.path.join(home, "bin"))
            os.makedirs(os.path.join(home, ".pdistill"))
            with open(os.path.join(home, "bin", "claude"), "w") as f:
                f.write("#!/bin/sh\necho 'Fix the login bug.'\n")
            os.chmod(os.path.join(home, "bin", "claude"), 0o755)
            with open(os.path.join(home, ".pdistill", "config.json"), "w") as f:
                json.dump({"show_distilled": show}, f)
            env = dict(os.environ, HOME=home, PATH=os.path.join(home, "bin") + os.pathsep + os.environ["PATH"])
            env.pop("PDISTILL_SUBPROCESS", None)
            r = subprocess.run([sys.executable, PROMPT_HOOK], input=json.dumps({"prompt": "ช่วยแก้บั๊ก login หน่อย"}).encode(), env=env, capture_output=True)
            return json.loads(r.stdout)

    def test_system_message_only_when_show_is_on_and_main_model_never_asked_to_print(self):
        for show in (False, True):
            out = self.hook(show)
            ctx = out["hookSpecificOutput"]["additionalContext"]
            self.assertIn("Fix the login bug.", ctx)
            self.assertIn("do not repeat the English version", ctx)  # the hook shows it, never the main model
            self.assertEqual("systemMessage" in out, show)
        self.assertEqual(self.hook(True)["systemMessage"], "Distilled (EN): Fix the login bug.")


class LocalChoreTest(unittest.TestCase):
    def test_zero_token_chores(self):
        sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "skills", "pdistill", "scripts"))
        import distill
        words = ["in folder", "ในโฟลเดอร์"]
        with tempfile.TemporaryDirectory() as d:
            with open(os.path.join(d, "a.py"), "w", encoding="utf-8") as f:
                f.write("class LoginForm:\n    pass  # ส่งฟอร์ม\n")
            self.assertIn("a.py:1", distill.local_chore("find class LoginForm in folder", words, d))
            self.assertIn("a.py:2", distill.local_chore("หาคำว่า ส่งฟอร์ม ในโฟลเดอร์นี้อยู่ไฟล์ไหน", words, d))
            self.assertIn("a.py", distill.local_chore("find file a.py in folder", words, d))
            self.assertIn("Zipped 1 files", distill.local_chore("zip in folder", words, d))
            self.assertIn("Unzipped", distill.local_chore("unzip %s.zip in folder" % os.path.basename(d), words, os.path.dirname(d)))
            self.assertIsNone(distill.local_chore("in folder which image shows a red hat", words, d))

    def test_web_dev_chores(self):
        sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "skills", "pdistill", "scripts"))
        import distill
        words = ["in folder"]
        files = {
            "App.jsx": "import { Navbar } from './Navbar';\nconst go = async () => { await fetch('/api/users'); };\n<Navbar onClick={go} />;\n",
            "Navbar.jsx": "export function Navbar() {\n  // TODO: menu\n  return <div className=\"card btn\" id=\"top\"><img src=\"a.png\"></div>;\n}\n",
            "main.css": ".btn { color: red; }\n#top { margin: 0; }\n",
            "package.json": '{"dependencies":{"axios":"1"}}\n',
        }
        with tempfile.TemporaryDirectory() as d:
            for name, body in files.items():
                with open(os.path.join(d, name), "w", encoding="utf-8") as f:
                    f.write(body)
            cases = {
                "find css class btn in folder": ("main.css:1", "Navbar.jsx:3"),
                "find div class card in folder": ("Navbar.jsx:3",),
                "find id top in folder": ("main.css:2", "Navbar.jsx:3"),
                "find component Navbar in folder": ("Navbar.jsx:1", "App.jsx:3"),
                "find function go in folder": ("App.jsx:2",),
                "find api /api/users in folder": ("App.jsx:2",),
                "who imports Navbar in folder": ("App.jsx:1",),
                "find event Click in folder": ("App.jsx:3",),
                "img without alt in folder": ("Navbar.jsx:3",),
                "find package axios in folder": ("package.json:1",),
                "list todo in folder": ("Navbar.jsx:2",),
                "all .css in folder": ("main.css",),
                "how many files in folder": ("4 files",),
                "list files in folder": ("App.jsx",),
                "files older than 1 days in folder": ("nothing deleted",),
            }
            for prompt, expected in cases.items():
                out = distill.local_chore(prompt, words, d)
                for e in expected:
                    self.assertIn(e, out, prompt)


class PdistillScreenTest(unittest.TestCase):
    def test_status_help_and_stats_are_blocked_without_the_model(self):
        import json
        with tempfile.TemporaryDirectory() as home:
            env = dict(os.environ, HOME=home)
            env.pop("PDISTILL_SUBPROCESS", None)
            for prompt in ("/pdistill help", "/pdistill stats", "/pdistill status", "/pdistill usage", "/pdistill stat", "/pdistill status usage", "/pdistill tools", "/pdistill config"):
                r = subprocess.run([sys.executable, PROMPT_HOOK], input=json.dumps({"prompt": prompt}).encode(), env=env, capture_output=True)
                self.assertEqual(json.loads(r.stdout)["decision"], "block", prompt)
            r = subprocess.run([sys.executable, PROMPT_HOOK], input=b'{"prompt": "/pdistill set L2"}', env=env, capture_output=True)
            self.assertEqual(r.stdout, b"")


if __name__ == "__main__":
    unittest.main()
