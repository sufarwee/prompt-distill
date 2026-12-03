#!/usr/bin/env python3
"""
@author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
"""
import json
import os
import subprocess
import sys

CONFIG_PATH = os.path.expanduser("~/.pdistill/config.json")

LEVEL_PROMPTS = {
    "L0": "Translate accurately into technical English ONLY. Do not omit any detail or sub-task.",
    "L1": "Translate into crisp technical English with light compression. Keep all file paths, edge cases, and sub-tasks.",
    "L2": "Translate and compress into 3-5 concise technical English bullet points (Goal, Steps, Constraints).",
    "L3": "Distill into 1-3 ultra-compact imperative English lines for maximum token efficiency.",
}

def load_config():
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"level": "L1", "claude_translate_model": "haiku"}

def main():
    cfg = load_config()
    level = cfg.get("level", "L1").upper()
    model = cfg.get("claude_translate_model", "haiku")
    args = sys.argv[1:]
    if args and args[0].upper() in LEVEL_PROMPTS:
        level = args[0].upper()
        args = args[1:]

    raw_text = " ".join(args).strip()
    if not raw_text and not sys.stdin.isatty():
        raw_text = sys.stdin.read().strip()

    if not raw_text:
        print("Usage: distill.py [L0|L1|L2|L3] 'ข้อความภาษาไทยหรือภาษาอื่น...'")
        sys.exit(1)

    rule = LEVEL_PROMPTS.get(level, LEVEL_PROMPTS["L1"])
    meta = f"""{rule}
Strict Rules:
- Output ONLY the final English prompt (no intro, no markdown fences).
- Keep every image tag/path ([Image #n], file paths) anchored to its exact step.
- Split multi-clause tasks separated by ',' or '.' into numbered steps.
- Append: 'Constraints: No git commands; preserve existing UI/colors/styles.'

Input:
{raw_text}"""

    res = subprocess.run(
        ["claude", "-p", "--model", model, meta],
        capture_output=True,
        text=True,
    )
    if res.returncode == 0 and res.stdout.strip():
        print(res.stdout.strip())
    else:
        print(res.stderr.strip() or f"Failed to invoke {model}.", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
