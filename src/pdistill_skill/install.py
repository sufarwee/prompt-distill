#!/usr/bin/env python3
"""
@author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
"""
import json
import os
import shutil
import sys


def copy_dir(src, dest):
    os.makedirs(dest, exist_ok=True)
    for item in os.listdir(src):
        s = os.path.join(src, item)
        d = os.path.join(dest, item)
        if os.path.isdir(s):
            copy_dir(s, d)
        elif item != "config.json":
            shutil.copy2(s, d)


def append_rule_once(file_path, marker, block):
    if not file_path:
        return
    os.makedirs(os.path.dirname(file_path), exist_ok=True)
    existing = ""
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            existing = f.read()
    if marker in existing:
        return
    sep = "" if len(existing) == 0 else "\n\n"
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(existing + sep + block.strip() + "\n")


def main():
    home = os.path.expanduser("~")
    here = os.path.dirname(os.path.abspath(__file__))
    candidates = [
        os.path.abspath(os.path.join(here, "..", "..", "skills", "pdistill")),
        os.path.join(os.getcwd(), "skills", "pdistill"),
    ]
    src_skill_dir = next((c for c in candidates if os.path.isdir(c)), None)
    if not src_skill_dir:
        print("[ERROR] Could not locate skills/pdistill directory.")
        sys.exit(1)

    targets = {
        "claude": {
            "label": "Claude Code",
            "skill_dirs": [os.path.join(home, ".claude", "skills", "pdistill")],
            "rule_file": os.path.join(home, ".claude", "CLAUDE.md"),
        },
        "agy": {
            "label": "Antigravity (agy)",
            "skill_dirs": [
                os.path.join(home, ".gemini", "config", "skills", "pdistill"),
                os.path.join(home, ".agents", "skills", "pdistill"),
            ],
            "rule_file": os.path.join(home, ".gemini", "GEMINI.md"),
        },
        "opencode": {
            "label": "OpenCode",
            "skill_dirs": [os.path.join(home, ".config", "opencode", "skills", "pdistill")],
            "rule_file": os.path.join(home, ".config", "opencode", "AGENTS.md"),
        },
        "codex": {
            "label": "Codex CLI",
            "skill_dirs": [os.path.join(home, ".codex", "skills", "pdistill")],
            "rule_file": os.path.join(home, ".codex", "AGENTS.md"),
        },
        "qwen": {
            "label": "Qwen CLI",
            "skill_dirs": [os.path.join(home, ".qwen", "skills", "pdistill")],
            "rule_file": os.path.join(home, ".qwen", "QWEN.md"),
        },
        "dsh": {
            "label": "DeepSeek Harness (dsh)",
            "skill_dirs": [os.path.join(home, ".dsh", "skills", "pdistill")],
            "rule_file": os.path.join(home, ".dsh", "AGENTS.md"),
        },
    }

    if "--help" in sys.argv[1:] or "-h" in sys.argv[1:]:
        print(f"Usage: pdistill-install [--manual] [--only={','.join(targets.keys())}]")
        sys.exit(0)

    is_manual = "--manual" in sys.argv[1:]
    is_auto = "--auto" in sys.argv[1:]
    only_arg = next((a for a in sys.argv[1:] if a.startswith("--only=")), None)
    selected = (
        [s.strip().lower() for s in only_arg.replace("--only=", "").split(",") if s.strip()]
        if only_arg
        else list(targets.keys())
    )

    central_dir = os.path.join(home, ".pdistill")
    central_cfg = os.path.join(central_dir, "config.json")
    os.makedirs(central_dir, exist_ok=True)
    if not os.path.exists(central_cfg):
        shutil.copy2(os.path.join(src_skill_dir, "config.json"), central_cfg)
    if is_manual or is_auto:
        with open(central_cfg, "r", encoding="utf-8") as f:
            cfg = json.load(f)
        cfg["trigger_mode"] = "manual" if is_manual else "auto"
        with open(central_cfg, "w", encoding="utf-8") as f:
            json.dump(cfg, f, indent=2, ensure_ascii=False)
            f.write("\n")

    marker = "<!-- PDISTILL_AUTO_RULE -->"
    rule_block = f"""{marker}
## pdistill Auto-Compression & Translation Rule
- Read active settings from ~/.pdistill/config.json (default level: L1, trigger_mode: auto, source_lang: auto, target_lang: en).
- When trigger_mode is "auto" and the user writes in Thai or any non-English language (unless prefixed with raw:), automatically invoke pdistill BEFORE executing code changes. When trigger_mode is "manual", run only on explicit /pdistill invocation.
- Levels: L0=translate to technical EN only, L1=light EN compression (default), L2=medium EN compression (3-5 bullets), L3=ultra-compact EN (1-3 lines).
- Sub-process Lite Delegation Only: NEVER switch the active session model (/model). Keep e.g. opusplan intact and delegate translation/compression to a lightweight sub-process only (claude_translate_model: "haiku" via sub-process on Claude Code to preserve Prompt Cache; agy_translate_model: "flash-lite" with "flash" fallback on Antigravity).
- Preserve every inline image attachment, [Image #n], or image file path anchored directly to its corresponding step.
- Split multi-clause instructions separated by "," or "." into numbered steps so nothing is dropped.
- Show a 1-line token-savings bar after Distilled (EN): `⚡ pdistill [<level>] ███████░░░ -<pct>% tokens (~<raw>→<en>) • <lite_model> (cache intact)`.
- Constraints: Do not run git commands or alter unrelated UI colors/styles unless explicitly requested."""

    print("Installing prompt-distill (pdistill)...")
    for key in selected:
        t = targets.get(key)
        if not t:
            print(f"[SKIP] Unknown target: {key} (valid: {', '.join(targets.keys())})")
            continue
        for d in t["skill_dirs"]:
            copy_dir(src_skill_dir, d)
        append_rule_once(t["rule_file"], marker, rule_block)
        print(f"[OK] {t['label']} -> {', '.join(t['skill_dirs'])}")
    active_mode = "manual (invoke via /pdistill)" if is_manual else "auto (runs automatically)"
    print(f"[OK] Central config -> {central_cfg}")
    print(f"Done! Default level: L1 | Mode: {active_mode}.")


if __name__ == "__main__":
    main()
