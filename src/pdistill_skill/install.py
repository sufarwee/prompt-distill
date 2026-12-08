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

    dsh_skill_dirs = [os.path.join(home, ".dsh", "skills", "pdistill")]
    dsh_rule_files = [os.path.join(home, ".dsh", "AGENTS.md")]
    if sys.platform == "darwin":
        mac_dsh = os.path.join(home, "Library", "Application Support", "DeepSeek Harness")
        if os.path.isdir(mac_dsh):
            dsh_skill_dirs.append(os.path.join(mac_dsh, "skills", "pdistill"))
            dsh_rule_files.append(os.path.join(mac_dsh, "AGENTS.md"))
    elif os.name == "nt":
        appdata = os.environ.get("APPDATA", "")
        win_dsh = os.path.join(appdata, "DeepSeek Harness") if appdata else ""
        if win_dsh and os.path.isdir(win_dsh):
            dsh_skill_dirs.append(os.path.join(win_dsh, "skills", "pdistill"))
            dsh_rule_files.append(os.path.join(win_dsh, "AGENTS.md"))

    targets = {
        "claude": {
            "label": "Claude Code",
            "skill_dirs": [os.path.join(home, ".claude", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".claude", "CLAUDE.md")],
        },
        "agy": {
            "label": "Antigravity (agy CLI)",
            "skill_dirs": [
                os.path.join(home, ".gemini", "config", "skills", "pdistill"),
                os.path.join(home, ".agents", "skills", "pdistill"),
            ],
            "rule_files": [os.path.join(home, ".gemini", "GEMINI.md")],
        },
        "gemini": {
            "label": "Gemini CLI",
            "skill_dirs": [os.path.join(home, ".gemini", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".gemini", "GEMINI.md")],
        },
        "opencode": {
            "label": "OpenCode",
            "skill_dirs": [os.path.join(home, ".config", "opencode", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".config", "opencode", "AGENTS.md")],
        },
        "codex": {
            "label": "Codex CLI",
            "skill_dirs": [os.path.join(home, ".codex", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".codex", "AGENTS.md")],
        },
        "jcode": {
            "label": "JCode CLI",
            "skill_dirs": [os.path.join(home, ".jcode", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".jcode", "AGENTS.md")],
        },
        "qwen": {
            "label": "Qwen CLI (Alibaba Cloud)",
            "skill_dirs": [os.path.join(home, ".qwen", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".qwen", "QWEN.md")],
        },
        "dsh": {
            "label": "DeepSeek Harness App (Mac/Win) & CLI",
            "skill_dirs": dsh_skill_dirs,
            "rule_files": dsh_rule_files,
        },
        "glm": {
            "label": "GLM CLI (Zhipu)",
            "skill_dirs": [os.path.join(home, ".glm", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".glm", "AGENTS.md")],
        },
        "kimi": {
            "label": "Kimi CLI (Moonshot)",
            "skill_dirs": [os.path.join(home, ".kimi", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".kimi", "AGENTS.md")],
        },
        "aider": {
            "label": "Aider CLI",
            "skill_dirs": [os.path.join(home, ".aider", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".aider", "CONVENTIONS.md")],
        },
        "warp": {
            "label": "Warp CLI",
            "skill_dirs": [os.path.join(home, ".warp", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".warp", "AGENTS.md")],
        },
        "trae": {
            "label": "Trae (ByteDance)",
            "skill_dirs": [os.path.join(home, ".trae", "skills", "pdistill")],
            "rule_files": [os.path.join(home, ".trae", "AGENTS.md")],
        },
    }

    if "--help" in sys.argv[1:] or "-h" in sys.argv[1:]:
        print(
            f"Usage: pdistill-install [--manual] [--output-translate] [--level=L0|L1|L2|L3|caveman] [--provider=auto|agy|...] [--yes] "
            f"[--only={','.join(targets.keys())}]"
        )
        sys.exit(0)

    is_manual = "--manual" in sys.argv[1:]
    is_auto = "--auto" in sys.argv[1:]
    enable_out = "--output-translate" in sys.argv[1:]
    disable_out = "--no-output-translate" in sys.argv[1:]
    is_yes = "--yes" in sys.argv[1:] or "-y" in sys.argv[1:]
    level_arg = next((a for a in sys.argv[1:] if a.startswith("--level=")), None)
    chosen_level = level_arg.replace("--level=", "").strip().upper() if level_arg else None
    if chosen_level == "CAVEMAN":
        chosen_level = "L3"
    provider_arg = next((a for a in sys.argv[1:] if a.startswith("--provider=")), None)
    chosen_provider = provider_arg.replace("--provider=", "").strip().lower() if provider_arg else None
    only_arg = next((a for a in sys.argv[1:] if a.startswith("--only=")), None)
    selected = (
        [s.strip().lower() for s in only_arg.replace("--only=", "").split(",") if s.strip()]
        if only_arg
        else list(targets.keys())
    )

    central_dir = os.path.join(home, ".pdistill")
    central_cfg = os.path.join(central_dir, "config.json")
    os.makedirs(central_dir, exist_ok=True)
    is_first_install = not os.path.exists(central_cfg)
    if is_first_install:
        shutil.copy2(os.path.join(src_skill_dir, "config.json"), central_cfg)

    if (
        is_first_install
        and not is_yes
        and not os.environ.get("CI")
        and sys.stdin.isatty()
        and sys.stdout.isatty()
    ):
        if not chosen_level:
            print("\nChoose default compression level (changeable anytime via /pdistill set L0|L1|L2|L3):")
            print("  1) L0 — Translate Only   (Full detail EN translation, zero omission)")
            print("  2) L1 — Light [Default]  (Crisp EN, cuts filler, keeps all paths & edge cases)")
            print("  3) L2 — Medium           (3-5 structured bullet points: Goal, Steps, Constraints)")
            print("  4) L3 — Ultra / Caveman  (Shortest input + terse code-only output, zero fluff for local dev)")
            try:
                lvl_ans = input("Select level [1-4] (default 2): ").strip()
                lvl_map = {"1": "L0", "2": "L1", "3": "L2", "4": "L3"}
                chosen_level = lvl_map.get(lvl_ans, "L1")
            except (EOFError, KeyboardInterrupt):
                chosen_level = "L1"
        if not chosen_provider:
            print("\nChoose your lite translation/compression backend (can be changed anytime in ~/.pdistill/config.json):")
            print("  1) Own CLI's smallest model [Default: auto — e.g. haiku on Claude Code, qwen-turbo, etc.]")
            print("  2) Cross-provider free Gemini Flash-Lite via agy CLI (saves Haiku/primary quota)")
            try:
                ans = input("Select backend [1/2] (default 1): ").strip()
                chosen_provider = "agy" if ans == "2" else "auto"
            except (EOFError, KeyboardInterrupt):
                chosen_provider = "auto"

    if is_manual or is_auto or enable_out or disable_out or chosen_provider or chosen_level:
        with open(central_cfg, "r", encoding="utf-8") as f:
            cfg = json.load(f)
        if is_manual or is_auto:
            cfg["trigger_mode"] = "manual" if is_manual else "auto"
        if enable_out or disable_out:
            cfg["output_translate"] = enable_out
        if chosen_provider:
            cfg["provider"] = chosen_provider
        if chosen_level in ("L0", "L1", "L2", "L3"):
            cfg["level"] = chosen_level
        with open(central_cfg, "w", encoding="utf-8") as f:
            json.dump(cfg, f, indent=2, ensure_ascii=False)
            f.write("\n")

    marker = "<!-- PDISTILL_AUTO_RULE -->"
    rule_block = f"""{marker}
## pdistill Auto-Compression & Translation Rule
- Read active settings from ~/.pdistill/config.json (default level: L1, trigger_mode: auto, source_lang: auto, target_lang: en, output_translate: false, output_level: L1).
- Input level (L0-L3) controls input prompt compression; output_level (L0-L3) controls reply verbosity independently (L0=detailed, L1=concise, L2=bullets, L3=Caveman code-only). The same single chosen lite provider handles both input & output translation.
- When trigger_mode is "auto" and the user writes in Thai or any non-English language (unless prefixed with raw:), automatically invoke pdistill BEFORE executing code changes. When trigger_mode is "manual", run only on explicit /pdistill invocation.
- Levels: L0=translate to technical EN only, L1=light EN compression (default), L2=medium EN compression (3-5 bullets), L3=ultra-compact EN (1-3 lines).
- Sub-process Lite Delegation Only: NEVER switch the active session model (/model). Keep e.g. opusplan intact and delegate translation/compression to a lightweight sub-process only (claude_translate_model: "haiku" via sub-process on Claude Code to preserve Prompt Cache, or set provider: "agy" in ~/.pdistill/config.json to use agy -p --model flash-lite instead of haiku; agy_translate_model: "flash-lite" with "flash" fallback on Antigravity; or configured Chinese cloud provider such as Alibaba Cloud DashScope qwen-turbo, DeepSeek, Zhipu glm-4-flash, Moonshot, Volcengine, MiniMax, SiliconFlow).
- Phase 2 Output Translation (toggleable via output_translate in ~/.pdistill/config.json):
  - When output_translate is false (default): Distill input to EN, and instruct the primary model to reply directly in the user's original input language (e.g., Thai) without pdistill post-processing the output.
  - When output_translate is true: Have the primary model respond strictly in English (EN), then use the smallest lite model to translate that English response literally into the user's conversation language (output_lang) WITHOUT summarizing or omitting any detail, code block, or path.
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
        for rf in t.get("rule_files", []):
            append_rule_once(rf, marker, rule_block)
        print(f"[OK] {t['label']} -> {', '.join(t['skill_dirs'])}")
    active_mode = "manual (invoke via /pdistill)" if is_manual else "auto (runs automatically)"
    print(f"[OK] Central config -> {central_cfg}")
    print(f"Done! Default level: L1 | Mode: {active_mode}.")


if __name__ == "__main__":
    main()
