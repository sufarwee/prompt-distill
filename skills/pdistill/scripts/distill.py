#!/usr/bin/env python3
"""
@author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
"""
from datetime import datetime
import json
import os
import subprocess
import sys

PDISTILL_DIR = os.path.expanduser("~/.pdistill")
CONFIG_PATH = os.path.join(PDISTILL_DIR, "config.json")
STATS_PATH = os.path.join(PDISTILL_DIR, "stats.json")
HISTORY_PATH = os.path.join(PDISTILL_DIR, "history.jsonl")

LEVEL_PROMPTS_EN = {
    "L0": "Translate accurately into technical English ONLY. Do not omit any detail or sub-task.",
    "L1": "Translate into crisp technical English with light compression. Keep all file paths, edge cases, and sub-tasks.",
    "L2": "Translate and compress into 3-5 concise technical English bullet points (Goal, Steps, Constraints).",
    "L3": "Distill into 1-3 ultra-compact imperative English lines for maximum token efficiency.",
}

LEVEL_PROMPTS_SAME = {
    "L0": "Keep the exact original language (DO NOT translate to English). Preserve the core intent and all details unchanged.",
    "L1": "Keep the exact original language (DO NOT translate to English). Compress lightly while ALWAYS preserving the core intent, file paths, edge cases, and sub-tasks.",
    "L2": "Keep the exact original language (DO NOT translate to English). Compress into 3-5 concise bullet points while ALWAYS preserving the core intent (Goal, Steps, Constraints).",
    "L3": "Keep the exact original language (DO NOT translate to English). Distill into 1-3 ultra-compact lines while ALWAYS preserving the core intent and main action.",
}


def estimate_tokens(text):
    """Estimate token count (Thai ~1.6 chars/token, English/ASCII ~4 chars/token)."""
    if not text:
        return 0
    thai_chars = sum(1 for c in text if "\u0E00" <= c <= "\u0E7F")
    other_chars = len(text) - thai_chars
    return max(1, round(thai_chars * 0.6 + other_chars * 0.25))


def make_bar(pct):
    filled = max(0, min(10, round(pct / 10)))
    return "█" * filled + "░" * (10 - filled)


def format_savings(raw_tok, out_tok, level, model):
    saved_pct = max(0, round((1 - out_tok / raw_tok) * 100)) if raw_tok > 0 else 0
    return f"⚡ pdistill [{level}] {make_bar(saved_pct)} -{saved_pct}% tokens (~{raw_tok}→{out_tok}) • {model} (cache intact)"


def load_stats():
    if os.path.exists(STATS_PATH):
        try:
            with open(STATS_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"count": 0, "total_raw_tokens": 0, "total_distilled_tokens": 0, "total_saved_tokens": 0, "saved_pct": 0}


def record_stats(raw_text, distilled_text, level, model):
    os.makedirs(PDISTILL_DIR, exist_ok=True)
    raw_tok = estimate_tokens(raw_text)
    out_tok = estimate_tokens(distilled_text)
    saved_tok = max(0, raw_tok - out_tok)
    saved_pct = max(0, round((1 - out_tok / raw_tok) * 100)) if raw_tok > 0 else 0

    stats = load_stats()
    stats["count"] += 1
    stats["total_raw_tokens"] += raw_tok
    stats["total_distilled_tokens"] += out_tok
    stats["total_saved_tokens"] += saved_tok
    total_raw = stats["total_raw_tokens"]
    stats["saved_pct"] = max(0, round((1 - stats["total_distilled_tokens"] / total_raw) * 100)) if total_raw > 0 else 0
    with open(STATS_PATH, "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=2)
        f.write("\n")

    entry = {
        "ts": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "level": level,
        "model": model,
        "raw_tokens": raw_tok,
        "distilled_tokens": out_tok,
        "saved_pct": saved_pct,
        "preview": raw_text.replace("\n", " ")[:60],
    }
    with open(HISTORY_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    return raw_tok, out_tok


def show_stats():
    s = load_stats()
    pct = s.get("saved_pct", 0)
    print(f"⚡ pdistill stats | {make_bar(pct)} -{pct}% overall")
    print(f"Prompts: {s['count']} | Raw: ~{s['total_raw_tokens']:,} → Distilled: ~{s['total_distilled_tokens']:,} | Saved: ~{s['total_saved_tokens']:,} tokens")


def show_log(limit=10):
    if not os.path.exists(HISTORY_PATH):
        print("No pdistill history yet.")
        return
    with open(HISTORY_PATH, "r", encoding="utf-8") as f:
        lines = [ln.strip() for ln in f if ln.strip()]
    recent = lines[-limit:]
    print(f"Recent pdistill history (last {len(recent)}):")
    for ln in recent:
        e = json.loads(ln)
        print(f"  [{e['ts']}] {e['level']} -{e['saved_pct']}% (~{e['raw_tokens']}→{e['distilled_tokens']}) | {e['preview']}")
    show_stats()


def show_statusline():
    s = load_stats()
    if s["count"] == 0:
        print("pdistill ready")
        return
    saved = s["total_saved_tokens"]
    saved_str = f"{saved / 1000:.1f}k" if saved >= 1000 else str(saved)
    print(f"pdistill -{s['saved_pct']}% ({saved_str} saved)")


def show_help():
    print(
        "Usage:\n"
        "  distill.py [L0|L1|L2|L3] '<prompt>'   Distill & translate prompt\n"
        "  distill.py -s | --stats                Show cumulative token savings\n"
        "  distill.py -log | --log                Show recent distill history\n"
        "  distill.py --statusline                Compact 1-line status bar output\n"
        "  distill.py -h | --help                 Show this help message"
    )


def load_config():
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"level": "L1", "claude_translate_model": "haiku"}


def main():
    args = sys.argv[1:]
    if not args and sys.stdin.isatty():
        show_help()
        return
    if args[0] in ("-h", "--help"):
        show_help()
        return
    if args[0] in ("-s", "--stats"):
        show_stats()
        return
    if args[0] in ("-log", "--log"):
        show_log()
        return
    if args[0] == "--statusline":
        show_statusline()
        return

    cfg = load_config()
    level = cfg.get("level", "L1").upper()
    target_lang = cfg.get("target_lang", "en").lower()
    model = cfg.get("claude_translate_model", "haiku")
    if args and args[0].upper() in LEVEL_PROMPTS_EN:
        level = args[0].upper()
        args = args[1:]

    raw_text = " ".join(args).strip()
    if not raw_text and not sys.stdin.isatty():
        raw_text = sys.stdin.read().strip()

    if not raw_text:
        show_help()
        sys.exit(1)

    prompts = LEVEL_PROMPTS_SAME if target_lang == "same" else LEVEL_PROMPTS_EN
    rule = prompts.get(level, prompts["L1"])
    out_rule = "Output ONLY the final compressed prompt in the original language" if target_lang == "same" else "Output ONLY the final English prompt"
    meta = f"""{rule}
Strict Rules:
- {out_rule} (no intro, no markdown fences).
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
        distilled = res.stdout.strip()
        raw_tok, out_tok = record_stats(raw_text, distilled, level, model)
        print(distilled)
        print(format_savings(raw_tok, out_tok, level, model))
    else:
        print(res.stderr.strip() or f"Failed to invoke {model}.", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
