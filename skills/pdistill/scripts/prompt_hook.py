#!/usr/bin/env python3
# Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
"""UserPromptSubmit hook: distill a non-English prompt, log the stats, hand the English text to the model as context."""
# shortcut: "non-English" = any non-ASCII character, upgrade to detect_input_lang if Latin-script languages are reported
import json
import os
import re
import subprocess
import sys

sys.dont_write_bytecode = True
try:
    hook_in = json.load(sys.stdin)
    prompt = (hook_in.get("prompt") or "").strip()
except (ValueError, AttributeError):
    sys.exit(0)
# the lite sub-process runs its own hooks: PDISTILL_SUBPROCESS stops the recursion
if os.environ.get("PDISTILL_SUBPROCESS") == "1" or not prompt or prompt.lower().startswith("raw:"):
    sys.exit(0)
script = os.path.join(os.path.dirname(os.path.abspath(__file__)), "distill.py")


# read-only pdistill screens need no model: run them here and show the output
# (stats today|yesterday|daily|weekly|monthly|all keep the older -s report; a bare stats is the Stats screen)
TABS = {"status": "--plain", "usage": "usage", "stat": "stats", "stats": "stats", "tools": "tools", "sources": "tools", "config": "config", "setting": "config", "settings": "config"}
screen = re.match(r"^/pdistill\s+(status|usage|stats?|tools|sources|config|settings?|help|commands|log)\b\s*(.*)$", prompt, re.I | re.S)
if screen:
    name, rest = screen.group(1).lower(), screen.group(2).split()
    period = [a for a in rest if a in ("today", "yesterday", "daily", "weekly", "monthly", "all")]
    if name in ("stats", "stat") and period:
        cmd = ["--stats"] + period
    elif name == "status" and rest and rest[0] in TABS:
        cmd = ["--status", TABS[rest[0]]]  # /pdistill status usage still works
    elif name in TABS:
        cmd = ["--status", TABS[name]]
    else:
        cmd = {"help": ["--help"], "commands": ["--commands"], "log": ["--log"]}[name]
    try:
        t = subprocess.run([sys.executable, script] + cmd, capture_output=True, text=True, timeout=20, stdin=subprocess.DEVNULL)
        if t.returncode == 0 and t.stdout.strip():
            sys.stdout.buffer.write((json.dumps({"decision": "block", "reason": t.stdout.strip()}) + "\n").encode("utf-8"))
            sys.exit(0)
    except (OSError, subprocess.SubprocessError):
        pass  # fail open: the skill answers it


def trigger_words():
    try:
        with open(os.path.expanduser("~/.pdistill/config.json"), encoding="utf-8") as f:
            words = json.load(f).get("word_triggers")
    except (OSError, ValueError, AttributeError):
        words = None
    return words if isinstance(words, list) else ["ในโฟลเดอร์", "in folder"]


# word-trigger: the lite model does the file chore and the prompt is blocked, so the main model and its prompt cache are never touched
if any(isinstance(w, str) and w and w.lower() in prompt.lower() for w in trigger_words()):
    try:
        t = subprocess.run([sys.executable, script, "--word-trigger"], input=prompt, capture_output=True, text=True,
                           timeout=110, cwd=hook_in.get("cwd") or None)
        if t.returncode == 0 and t.stdout.strip():
            sys.stdout.buffer.write((json.dumps({"decision": "block", "reason": "pdistill:\n" + t.stdout.strip()}) + "\n").encode("utf-8"))
            sys.exit(0)
    except (OSError, subprocess.SubprocessError):
        pass  # fail open: the main model gets the prompt

if prompt.isascii():
    sys.exit(0)
try:
    r = subprocess.run([sys.executable, script], input=prompt, capture_output=True, text=True, timeout=45,
                       env=dict(os.environ, PDISTILL_HOOK="1"))  # tells distill.py that this hook shows the English version, not the main model
except (OSError, subprocess.SubprocessError):
    sys.exit(0)  # fail open: never block the user's prompt

def status_bar_on():
    try:
        with open(os.path.expanduser("~/.claude/settings.json"), encoding="utf-8") as f:
            return "distill.py --statusline" in str((json.load(f).get("statusLine") or {}).get("command", ""))
    except (OSError, ValueError, AttributeError):
        return False


if r.returncode == 0 and r.stdout.strip():
    lines = r.stdout.strip().splitlines()
    msg = "pdistill already distilled this prompt (stats logged). Do not run pdistill again; follow the English version."
    if status_bar_on():
        lines = [x for x in lines if not x.startswith("⚡")]  # the status bar shows the numbers; skip the output tokens
    else:
        msg += " End your reply with the last line below."
    out = {"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": msg + "\n" + "\n".join(lines)}}
    try:
        with open(os.path.expanduser("~/.pdistill/config.json"), encoding="utf-8") as f:
            show = str(json.load(f).get("show_distilled", False)).lower() in ("true", "on")
    except (OSError, ValueError, AttributeError):
        show = False
    if show:  # systemMessage goes to the user only: the small model's text is shown, the main model prints nothing extra
        body = [x for x in r.stdout.strip().splitlines() if not x.startswith(("Constraints:", "Reply note:", "⚡"))]
        out["systemMessage"] = "Distilled (EN): " + " ".join(body)
    sys.stdout.buffer.write((json.dumps(out, ensure_ascii=False) + "\n").encode("utf-8"))
