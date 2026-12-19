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
# the lite sub-process runs its own hooks: SUDD_SUBPROCESS stops the recursion
if os.environ.get("SUDD_SUBPROCESS") == "1" or not prompt or prompt.lower().startswith("raw:"):
    sys.exit(0)
script = os.path.join(os.path.dirname(os.path.abspath(__file__)), "distill.py")


# read-only sudd screens need no model: run them here and show the output
# (stats today|yesterday|daily|weekly|monthly|all keep the older -s report; a bare stats is the Stats screen)
TABS = {"status": "--plain", "usage": "usage", "stat": "stats", "stats": "stats", "tools": "tools", "sources": "tools", "config": "config", "setting": "config", "settings": "config"}
screen = re.match(r"^/sudd\s+(status|usage|stats?|tools|sources|config|settings?|help|commands|log)\b\s*(.*)$", prompt, re.I | re.S)
if screen:
    name, rest = screen.group(1).lower(), screen.group(2).split()
    period = [a for a in rest if a in ("today", "yesterday", "daily", "weekly", "monthly", "all")]
    if name in ("stats", "stat") and period:
        cmd = ["--stats"] + period
    elif name == "status" and rest and rest[0] in TABS:
        cmd = ["--status", TABS[rest[0]]]  # /sudd status usage still works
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


def _config_path():
    p = os.path.expanduser("~/.sudd/config.json")
    if os.path.exists(p):
        return p
    return os.path.expanduser("~/.pdistill/config.json")


def trigger_words():
    try:
        with open(_config_path(), encoding="utf-8") as f:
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
            sys.stdout.buffer.write((json.dumps({"decision": "block", "reason": "sudd:\n" + t.stdout.strip()}) + "\n").encode("utf-8"))
            sys.exit(0)
    except (OSError, subprocess.SubprocessError):
        pass  # fail open: the main model gets the prompt

EN_OUTPUT_DIRECTIVES = {
    "L1": (
        "sudd output rule (L1): Reply clearly, concisely, and practically. "
        "No greeting, sign-off, hedging, or question recap. "
        "Keep security warnings, breaking changes, and edge cases intact."
    ),
    "L2": (
        "sudd output rule (L2): Strict terse bullets (max 5 lines): answer/cause, exact fix/command, key caveat. "
        "Drop filler, greetings, sign-offs, hedging, and question recaps. "
        "Keep security warnings, breaking changes, exact paths/errors, and edge cases intact."
    ),
    "L3": (
        "sudd output rule (L3): Ultra-compact telegraphic mode: fragments ok, use arrows (->) for causality, "
        "drop articles, filler, greetings, sign-offs, and recaps. "
        "Output code, commands, paths, exact errors, and bare facts only. "
        "Keep security warnings and breaking changes intact."
    ),
}


def load_hook_config():
    try:
        with open(_config_path(), encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, dict) else {}
    except (OSError, ValueError, AttributeError):
        return {}


if prompt.isascii():
    cfg = load_hook_config()
    latin_on = str(cfg.get("latin_detect", False)).lower() in ("true", "on", "1")
    en_rule_on = str(cfg.get("en_output_directive", True)).lower() not in ("false", "off", "0")
    out_lvl = str(cfg.get("output_level", "L1")).strip().upper()
    should_distill_latin = False
    if latin_on and len(prompt) >= max(1, int(cfg.get("min_chars", 0) or 0)):
        # Lightweight check: defer full heuristic to distill.py only if prompt has spaces and looks non-code
        tokens = set(re.findall(r"[a-z]{2,}", prompt.lower()))
        stop_hits = (
            {"bonjour", "merci", "pouvez", "fichier", "pourquoi", "avec", "pour", "bitte", "danke", "kannst", "datei", "nicht", "hola", "gracias", "puedes", "archivo", "tolong", "bantu", "terima", "kasih", "untuk", "yang", "khong", "giup", "kiem", "tra", "sua"}
            & tokens
        )
        should_distill_latin = len(stop_hits) >= 2
    if not should_distill_latin:
        if en_rule_on and out_lvl in EN_OUTPUT_DIRECTIVES and not prompt.lower().startswith("/sudd"):
            out = {
                "hookSpecificOutput": {
                    "hookEventName": "UserPromptSubmit",
                    "additionalContext": EN_OUTPUT_DIRECTIVES[out_lvl],
                }
            }
            sys.stdout.buffer.write((json.dumps(out, ensure_ascii=False) + "\n").encode("utf-8"))
        sys.exit(0)
else:
    cfg = load_hook_config()
    min_chars = int(cfg.get("min_chars", 0) or 0)
    if min_chars > 0 and len(prompt) < min_chars:
        sys.exit(0)
try:
    r = subprocess.run([sys.executable, script], input=prompt, capture_output=True, text=True, timeout=45,
                       env=dict(os.environ, SUDD_HOOK="1"))  # tells distill.py that this hook shows the English version, not the main model
except (OSError, subprocess.SubprocessError):
    sys.exit(0)  # fail open: never block the user's prompt


def status_bar_on():
    try:
        with open(os.path.expanduser("~/.claude/settings.json"), encoding="utf-8") as f:
            return "distill.py --statusline" in str((json.load(f).get("statusLine") or {}).get("command", ""))
    except (OSError, ValueError, AttributeError):
        return False


if r.returncode != 0:
    err_text = r.stderr or ""
    err_line = next(
        (ln.strip() for ln in err_text.splitlines() if any(tag in ln for tag in ("[QUOTA]", "[AUTH]", "[MODEL]"))),
        "",
    )
    if not err_line and any(k in err_text.lower() for k in ("429", "resource_exhausted", "quota", "rate_limit", "rate limit")):
        err_line = "[QUOTA] ใช้ API เต็มโควต้าแล้ว (HTTP 429) — รอสักครู่หรือสลับ provider/model (/sudd provider auto)"
    if err_line:
        sys.stdout.buffer.write((json.dumps({"systemMessage": f"⚠️ sudd: {err_line}"}, ensure_ascii=False) + "\n").encode("utf-8"))
    sys.exit(0)

if r.returncode == 0 and r.stdout.strip():
    lines = r.stdout.strip().splitlines()
    msg = "sudd already distilled this prompt (stats logged). Do not run sudd again; follow the English version."
    if status_bar_on():
        lines = [x for x in lines if not x.startswith("⚡")]  # the status bar shows the numbers; skip the output tokens
    else:
        msg += " End your reply with the last line below."
    out = {"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": msg + "\n" + "\n".join(lines)}}
    try:
        with open(_config_path(), encoding="utf-8") as f:
            show = str(json.load(f).get("show_distilled", False)).lower() in ("true", "on")
    except (OSError, ValueError, AttributeError):
        show = False
    if show:  # systemMessage goes to the user only: the small model's text is shown, the main model prints nothing extra
        body = [x for x in r.stdout.strip().splitlines() if not x.startswith(("Constraints:", "Reply note:", "⚡"))]
        out["systemMessage"] = "Distilled (EN): " + " ".join(body)
    sys.stdout.buffer.write((json.dumps(out, ensure_ascii=False) + "\n").encode("utf-8"))
