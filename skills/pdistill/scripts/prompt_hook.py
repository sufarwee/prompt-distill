#!/usr/bin/env python3
# Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee
"""UserPromptSubmit hook: distill a non-English prompt, log the stats, hand the English text to the model as context."""
# shortcut: "non-English" = any non-ASCII character, upgrade to detect_input_lang if Latin-script languages are reported
import json
import os
import subprocess
import sys

sys.dont_write_bytecode = True
try:
    prompt = (json.load(sys.stdin).get("prompt") or "").strip()
except (ValueError, AttributeError):
    sys.exit(0)
# the lite sub-process runs its own hooks: PDISTILL_SUBPROCESS stops the recursion
if os.environ.get("PDISTILL_SUBPROCESS") == "1" or not prompt or prompt.isascii() or prompt.lower().startswith("raw:"):
    sys.exit(0)
script = os.path.join(os.path.dirname(os.path.abspath(__file__)), "distill.py")
try:
    r = subprocess.run([sys.executable, script], input=prompt, capture_output=True, text=True, timeout=45)
except (OSError, subprocess.SubprocessError):
    sys.exit(0)  # fail open: never block the user's prompt
if r.returncode == 0 and r.stdout.strip():
    sys.stdout.buffer.write(
        ("pdistill already distilled this prompt (stats logged). Do not run pdistill again; follow the English version, "
         "then end your reply with the last line below.\n" + r.stdout.strip() + "\n").encode("utf-8")
    )
