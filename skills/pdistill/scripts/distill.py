#!/usr/bin/env python3
"""
@author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
"""
from collections import defaultdict
from datetime import datetime, timedelta
import json
import os
import shutil
import subprocess
import sys
import urllib.error
import urllib.request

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

PROVIDER_PRESETS = {
    "alibaba": {
        "label": "Alibaba Cloud (DashScope)",
        "api_base": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "api_key_env": "DASHSCOPE_API_KEY",
        "model_key": "alibaba_translate_model",
        "default_model": "qwen-turbo",
    },
    "dashscope": {
        "label": "Alibaba Cloud (DashScope)",
        "api_base": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "api_key_env": "DASHSCOPE_API_KEY",
        "model_key": "alibaba_translate_model",
        "default_model": "qwen-turbo",
    },
    "alibaba-intl": {
        "label": "Alibaba Cloud Intl (DashScope)",
        "api_base": "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
        "api_key_env": "DASHSCOPE_API_KEY",
        "model_key": "alibaba_translate_model",
        "default_model": "qwen-turbo",
    },
    "deepseek": {
        "label": "DeepSeek",
        "api_base": "https://api.deepseek.com/v1",
        "api_key_env": "DEEPSEEK_API_KEY",
        "model_key": "dsh_translate_model",
        "default_model": "deepseek-chat",
    },
    "zhipu": {
        "label": "Zhipu AI (GLM)",
        "api_base": "https://open.bigmodel.cn/api/paas/v4",
        "api_key_env": "ZHIPU_API_KEY",
        "model_key": "zhipu_translate_model",
        "default_model": "glm-4-flash",
    },
    "glm": {
        "label": "Zhipu AI (GLM)",
        "api_base": "https://open.bigmodel.cn/api/paas/v4",
        "api_key_env": "ZHIPU_API_KEY",
        "model_key": "zhipu_translate_model",
        "default_model": "glm-4-flash",
    },
    "moonshot": {
        "label": "Moonshot AI (Kimi)",
        "api_base": "https://api.moonshot.cn/v1",
        "api_key_env": "MOONSHOT_API_KEY",
        "model_key": "moonshot_translate_model",
        "default_model": "moonshot-v1-8k",
    },
    "kimi": {
        "label": "Moonshot AI (Kimi)",
        "api_base": "https://api.moonshot.cn/v1",
        "api_key_env": "MOONSHOT_API_KEY",
        "model_key": "moonshot_translate_model",
        "default_model": "moonshot-v1-8k",
    },
    "volcengine": {
        "label": "Volcano Engine (Doubao)",
        "api_base": "https://ark.cn-beijing.volces.com/api/v3",
        "api_key_env": "ARK_API_KEY",
        "model_key": "volcengine_translate_model",
        "default_model": "doubao-lite-4k",
    },
    "doubao": {
        "label": "Volcano Engine (Doubao)",
        "api_base": "https://ark.cn-beijing.volces.com/api/v3",
        "api_key_env": "ARK_API_KEY",
        "model_key": "volcengine_translate_model",
        "default_model": "doubao-lite-4k",
    },
    "minimax": {
        "label": "MiniMax",
        "api_base": "https://api.minimax.chat/v1",
        "api_key_env": "MINIMAX_API_KEY",
        "model_key": "minimax_translate_model",
        "default_model": "MiniMax-Text-01",
    },
    "siliconflow": {
        "label": "SiliconFlow",
        "api_base": "https://api.siliconflow.cn/v1",
        "api_key_env": "SILICONFLOW_API_KEY",
        "model_key": "siliconflow_translate_model",
        "default_model": "Qwen/Qwen2.5-7B-Instruct",
    },
    "openai-compat": {
        "label": "OpenAI-Compatible",
        "api_base": "",
        "api_key_env": "OPENAI_API_KEY",
        "model_key": "translate_model",
        "default_model": "gpt-4o-mini",
    },
}

ENV_AUTODETECT_ORDER = [
    ("DASHSCOPE_API_KEY", "alibaba"),
    ("DEEPSEEK_API_KEY", "deepseek"),
    ("ZHIPU_API_KEY", "zhipu"),
    ("MOONSHOT_API_KEY", "moonshot"),
    ("ARK_API_KEY", "volcengine"),
    ("MINIMAX_API_KEY", "minimax"),
    ("SILICONFLOW_API_KEY", "siliconflow"),
    ("OPENAI_API_KEY", "openai-compat"),
]

LANG_NAMES = {
    "th": "Thai (ภาษาไทย)",
    "zh": "Simplified Chinese (简体中文)",
    "zh-cn": "Simplified Chinese (简体中文)",
    "zh-tw": "Traditional Chinese (繁體中文)",
    "ja": "Japanese (日本語)",
    "ko": "Korean (한국어)",
    "vi": "Vietnamese (Tiếng Việt)",
    "es": "Spanish (Español)",
    "fr": "French (Français)",
    "de": "German (Deutsch)",
}


def is_high_density_char(c):
    """Return True for Thai and CJK scripts (~0.6 tokens/char vs ~0.25 for ASCII)."""
    cp = ord(c)
    return (
        (0x0E00 <= cp <= 0x0E7F)  # Thai
        or (0x4E00 <= cp <= 0x9FFF)  # CJK Unified Ideographs
        or (0x3400 <= cp <= 0x4DBF)  # CJK Extension A
        or (0x3040 <= cp <= 0x30FF)  # Hiragana & Katakana
        or (0xAC00 <= cp <= 0xD7AF)  # Hangul Syllables
    )


def detect_input_lang(text):
    """Detect primary non-English script in input text for reply-language instruction."""
    if any("\u0E00" <= c <= "\u0E7F" for c in text):
        return "Thai"
    if any("\u3040" <= c <= "\u30FF" for c in text):
        return "Japanese"
    if any("\uAC00" <= c <= "\uD7AF" for c in text):
        return "Korean"
    if any("\u4E00" <= c <= "\u9FFF" for c in text):
        return "Chinese"
    return "the user's original input language"


def estimate_tokens(text):
    """Estimate token count (Thai/CJK ~1.6 chars/token, English/ASCII ~4 chars/token)."""
    if not text:
        return 0
    dense_chars = sum(1 for c in text if is_high_density_char(c))
    other_chars = len(text) - dense_chars
    return max(1, round(dense_chars * 0.6 + other_chars * 0.25))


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
                data = json.load(f)
                data.setdefault("output_count", 0)
                data.setdefault("output_saved_tokens", 0)
                return data
        except Exception:
            pass
    return {
        "count": 0,
        "total_raw_tokens": 0,
        "total_distilled_tokens": 0,
        "total_saved_tokens": 0,
        "saved_pct": 0,
        "output_count": 0,
        "output_saved_tokens": 0,
    }


def record_stats(raw_text, distilled_text, level, model, entry_type="input"):
    os.makedirs(PDISTILL_DIR, exist_ok=True)
    raw_tok = estimate_tokens(raw_text)
    out_tok = estimate_tokens(distilled_text)

    if entry_type == "output":
        # Phase 2: primary model wrote concise EN (raw_tok) instead of verbose native (out_tok)
        saved_tok = max(0, out_tok - raw_tok)
        saved_pct = max(0, round((1 - raw_tok / out_tok) * 100)) if out_tok > 0 else 0
    else:
        saved_tok = max(0, raw_tok - out_tok)
        saved_pct = max(0, round((1 - out_tok / raw_tok) * 100)) if raw_tok > 0 else 0

    stats = load_stats()
    if entry_type == "output":
        stats["output_count"] = stats.get("output_count", 0) + 1
        stats["output_saved_tokens"] = stats.get("output_saved_tokens", 0) + saved_tok
    else:
        stats["count"] += 1
        stats["total_raw_tokens"] += raw_tok
        stats["total_distilled_tokens"] += out_tok
        stats["total_saved_tokens"] += saved_tok
        total_raw = stats["total_raw_tokens"]
        stats["saved_pct"] = (
            max(0, round((1 - stats["total_distilled_tokens"] / total_raw) * 100))
            if total_raw > 0
            else 0
        )

    with open(STATS_PATH, "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=2)
        f.write("\n")

    entry = {
        "ts": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "type": entry_type,
        "level": level,
        "model": model,
        "raw_tokens": raw_tok,
        "distilled_tokens": out_tok,
        "saved_tokens": saved_tok,
        "saved_pct": saved_pct,
        "preview": raw_text.replace("\n", " ")[:60],
    }
    with open(HISTORY_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    return raw_tok, out_tok, saved_tok, saved_pct


def load_history_entries():
    if not os.path.exists(HISTORY_PATH):
        return []
    entries = []
    with open(HISTORY_PATH, "r", encoding="utf-8") as f:
        for ln in f:
            ln = ln.strip()
            if not ln:
                continue
            try:
                e = json.loads(ln)
                entries.append(e)
            except Exception:
                continue
    return entries


def aggregate_periods(entries):
    daily = defaultdict(lambda: {"count": 0, "raw": 0, "distilled": 0, "saved": 0})
    weekly = defaultdict(lambda: {"count": 0, "raw": 0, "distilled": 0, "saved": 0})
    monthly = defaultdict(lambda: {"count": 0, "raw": 0, "distilled": 0, "saved": 0})

    for e in entries:
        ts_str = e.get("ts", "")
        try:
            dt = datetime.strptime(ts_str[:16], "%Y-%m-%d %H:%M")
        except ValueError:
            try:
                dt = datetime.strptime(ts_str[:10], "%Y-%m-%d")
            except ValueError:
                continue

        raw_tok = e.get("raw_tokens", 0)
        dist_tok = e.get("distilled_tokens", 0)
        saved_tok = e.get("saved_tokens")
        if saved_tok is None:
            saved_tok = max(0, raw_tok - dist_tok)

        day_key = dt.strftime("%Y-%m-%d")
        iso_year, iso_week, _ = dt.isocalendar()
        week_key = f"{iso_year}-W{iso_week:02d}"
        month_key = dt.strftime("%Y-%m")

        for bucket, key in ((daily, day_key), (weekly, week_key), (monthly, month_key)):
            bucket[key]["count"] += 1
            if e.get("type", "input") == "input":
                bucket[key]["raw"] += raw_tok
                bucket[key]["distilled"] += dist_tok
            bucket[key]["saved"] += saved_tok

    return daily, weekly, monthly


def _format_bucket_row(label, b):
    pct = max(0, round((1 - b["distilled"] / b["raw"]) * 100)) if b["raw"] > 0 else 0
    return (
        f"  {label:<10} | {b['count']:>3} reqs | {make_bar(pct)} -{pct:>2}% | "
        f"saved ~{b['saved']:,} tokens"
    )


def show_stats(scope="all", as_json=False):
    s = load_stats()
    entries = load_history_entries()
    daily, weekly, monthly = aggregate_periods(entries)

    now = datetime.now()
    today_key = now.strftime("%Y-%m-%d")
    iso_y, iso_w, _ = now.isocalendar()
    this_week_key = f"{iso_y}-W{iso_w:02d}"
    this_month_key = now.strftime("%Y-%m")

    if as_json:
        payload = {
            "overall": s,
            "today": daily.get(today_key, {"count": 0, "raw": 0, "distilled": 0, "saved": 0}),
            "this_week": weekly.get(this_week_key, {"count": 0, "raw": 0, "distilled": 0, "saved": 0}),
            "this_month": monthly.get(this_month_key, {"count": 0, "raw": 0, "distilled": 0, "saved": 0}),
            "daily": dict(sorted(daily.items())[-7:]),
            "weekly": dict(sorted(weekly.items())[-4:]),
            "monthly": dict(sorted(monthly.items())[-6:]),
        }
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        return

    pct = s.get("saved_pct", 0)
    print(f"⚡ pdistill stats | {make_bar(pct)} -{pct}% overall")
    print(
        f"Prompts: {s['count']} | Raw: ~{s['total_raw_tokens']:,} → Distilled: ~{s['total_distilled_tokens']:,} | "
        f"Saved: ~{s['total_saved_tokens']:,} tokens"
    )
    if s.get("output_count", 0) > 0:
        print(
            f"Phase 2 Output Translations: {s['output_count']} | "
            f"Primary-Model Output Saved: ~{s.get('output_saved_tokens', 0):,} tokens"
        )

    today_b = daily.get(today_key, {"count": 0, "saved": 0})
    week_b = weekly.get(this_week_key, {"count": 0, "saved": 0})
    month_b = monthly.get(this_month_key, {"count": 0, "saved": 0})
    print(
        f"Summary -> Today: ~{today_b['saved']:,} ({today_b['count']} reqs) | "
        f"This Week: ~{week_b['saved']:,} ({week_b['count']} reqs) | "
        f"This Month: ~{month_b['saved']:,} ({month_b['count']} reqs)"
    )

    if scope in ("all", "daily") and daily:
        print("\nDaily (last 7 days):")
        for k in sorted(daily.keys())[-7:]:
            print(_format_bucket_row(k, daily[k]))

    if scope in ("all", "weekly") and weekly:
        print("\nWeekly (last 4 weeks):")
        for k in sorted(weekly.keys())[-4:]:
            print(_format_bucket_row(k, weekly[k]))

    if scope in ("all", "monthly") and monthly:
        print("\nMonthly (last 6 months):")
        for k in sorted(monthly.keys())[-6:]:
            print(_format_bucket_row(k, monthly[k]))


def show_log(limit=10):
    entries = load_history_entries()
    if not entries:
        print("No pdistill history yet.")
        return
    recent = entries[-limit:]
    print(f"Recent pdistill history (last {len(recent)}):")
    for e in recent:
        kind = "OUT" if e.get("type") == "output" else e.get("level", "L1")
        print(
            f"  [{e['ts']}] {kind} -{e.get('saved_pct', 0)}% "
            f"(~{e['raw_tokens']}→{e['distilled_tokens']}) | {e['preview']}"
        )
    print()
    show_stats(scope="summary")


def show_statusline():
    s = load_stats()
    if s["count"] == 0 and s.get("output_count", 0) == 0:
        print("pdistill ready")
        return
    saved = s["total_saved_tokens"] + s.get("output_saved_tokens", 0)
    saved_str = f"{saved / 1000:.1f}k" if saved >= 1000 else str(saved)
    entries = load_history_entries()
    daily, _, _ = aggregate_periods(entries)
    today_saved = daily.get(datetime.now().strftime("%Y-%m-%d"), {}).get("saved", 0)
    print(f"pdistill -{s['saved_pct']}% ({saved_str} saved | today: {today_saved})")


def show_help():
    providers = ", ".join(sorted(set(PROVIDER_PRESETS.keys())))
    print(
        "Usage:\n"
        "  distill.py [L0|L1|L2|L3] '<prompt>'        Distill & translate prompt (Phase 1)\n"
        "  distill.py --translate-out [--lang th]     Literal unsummarized output translation (Phase 2)\n"
        "  distill.py --output on|off                 Toggle Phase 2 output translation in config.json\n"
        "  distill.py --output-lang <code>            Set Phase 2 target language (auto|th|zh|ja|ko|...)\n"
        "  distill.py --provider <name>               Override backend provider\n"
        "  distill.py -s | --stats [daily|weekly|monthly] [--json]\n"
        "                                             Show cumulative + daily/weekly/monthly savings\n"
        "  distill.py -log | --log                    Show recent distill history\n"
        "  distill.py --statusline                    Compact 1-line status bar output\n"
        "  distill.py -h | --help                     Show this help message\n"
        f"\nSupported Cloud Providers: claude, agy, gemini-cli, qwen-cli, dsh-cli, {providers}"
    )


def load_config():
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"level": "L1", "claude_translate_model": "haiku", "provider": "auto"}


def save_config(cfg):
    os.makedirs(PDISTILL_DIR, exist_ok=True)
    with open(CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(cfg, f, indent=2, ensure_ascii=False)
        f.write("\n")


def resolve_backend(cfg, provider_override=None):
    provider = (
        provider_override
        or os.environ.get("PDISTILL_PROVIDER")
        or cfg.get("provider", "auto")
    ).strip().lower()

    if provider == "auto":
        if os.environ.get("PDISTILL_API_BASE") and os.environ.get("PDISTILL_API_KEY"):
            provider = "openai-compat"
        elif shutil.which("claude"):
            provider = "claude"
        elif shutil.which("qwen"):
            provider = "qwen-cli"
        else:
            for env_key, preset_name in ENV_AUTODETECT_ORDER:
                if os.environ.get(env_key):
                    provider = preset_name
                    break
            else:
                provider = "claude"

    return provider


def call_openai_compat(api_base, api_key, model, prompt):
    url = api_base.rstrip("/") + "/chat/completions"
    body = json.dumps(
        {
            "model": model,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.1,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            choices = data.get("choices") or []
            if choices and "message" in choices[0]:
                return choices[0]["message"].get("content", "").strip()
            raise RuntimeError(f"Unexpected API response: {data}")
    except urllib.error.HTTPError as err:
        detail = err.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {err.code} from {url}: {detail}") from err
    except urllib.error.URLError as err:
        raise RuntimeError(f"Connection error to {url}: {err.reason}") from err


def invoke_lite_model(cfg, prompt, provider_override=None):
    provider = resolve_backend(cfg, provider_override)

    if provider == "agy":
        model = cfg.get("translate_model") or cfg.get("agy_translate_model", "flash-lite")
        agy_bin = shutil.which("agy") or "agy"
        res = subprocess.run(
            [agy_bin, "-p", "--model", model, prompt],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip(), f"agy/{model}"
        fallback = cfg.get("agy_fallback_model", "flash")
        if fallback and fallback != model:
            res_fb = subprocess.run(
                [agy_bin, "-p", "--model", fallback, prompt],
                capture_output=True,
                text=True,
                encoding="utf-8",
            )
            if res_fb.returncode == 0 and res_fb.stdout.strip():
                return res_fb.stdout.strip(), f"agy/{fallback}"
        raise RuntimeError(res.stderr.strip() or f"Failed to invoke agy ({model}).")

    if provider == "gemini-cli":
        model = cfg.get("translate_model") or cfg.get("gemini_translate_model", "flash-lite")
        gem_bin = shutil.which("gemini") or "gemini"
        res = subprocess.run(
            [gem_bin, "-p", prompt],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip(), f"gemini/{model}"
        raise RuntimeError(res.stderr.strip() or "Failed to invoke gemini CLI.")

    if provider == "claude":
        model = cfg.get("translate_model") or cfg.get("claude_translate_model", "haiku")
        claude_bin = shutil.which("claude") or "claude"
        res = subprocess.run(
            [claude_bin, "-p", "--model", model, prompt],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip(), model
        raise RuntimeError(res.stderr.strip() or f"Failed to invoke claude ({model}).")

    if provider == "qwen-cli":
        model = cfg.get("translate_model") or cfg.get("qwen_translate_model", "qwen-turbo")
        qwen_bin = shutil.which("qwen") or "qwen"
        res = subprocess.run(
            [qwen_bin, "-p", prompt],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip(), f"qwen-cli/{model}"
        raise RuntimeError(res.stderr.strip() or "Failed to invoke qwen CLI.")

    if provider == "dsh-cli":
        model = cfg.get("translate_model") or cfg.get("dsh_translate_model", "deepseek-chat")
        dsh_bin = shutil.which("dsh") or "dsh"
        res = subprocess.run(
            [dsh_bin, "-p", prompt],
            capture_output=True,
            text=True,
            encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip(), f"dsh/{model}"
        raise RuntimeError(res.stderr.strip() or "Failed to invoke DeepSeek Harness (dsh).")

    preset = PROVIDER_PRESETS.get(provider)
    if not preset:
        raise RuntimeError(f"Unknown provider: {provider}")

    api_base = (
        os.environ.get("PDISTILL_API_BASE")
        or cfg.get("api_base")
        or preset["api_base"]
    )
    if not api_base:
        raise RuntimeError(f"Missing api_base for provider '{provider}'. Set PDISTILL_API_BASE or api_base in ~/.pdistill/config.json.")

    api_key_env = cfg.get("api_key_env") or preset["api_key_env"]
    api_key = os.environ.get("PDISTILL_API_KEY") or os.environ.get(api_key_env, "")
    if not api_key:
        raise RuntimeError(
            f"Missing API key for {preset['label']}. Set {api_key_env} (or PDISTILL_API_KEY)."
        )

    model = (
        os.environ.get("PDISTILL_MODEL")
        or cfg.get("translate_model")
        or cfg.get(preset["model_key"])
        or preset["default_model"]
    )
    output = call_openai_compat(api_base, api_key, model, prompt)
    return output, model


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    args = sys.argv[1:]
    if not args and sys.stdin.isatty():
        show_help()
        return
    if args and args[0] in ("-h", "--help"):
        show_help()
        return
    if args and args[0] in ("-s", "--stats"):
        scope = "all"
        as_json = "--json" in args[1:]
        for a in args[1:]:
            if a in ("daily", "weekly", "monthly"):
                scope = a
        show_stats(scope=scope, as_json=as_json)
        return
    if args and args[0] in ("-log", "--log"):
        show_log()
        return
    if args and args[0] == "--statusline":
        show_statusline()
        return

    cfg = load_config()

    if args and args[0] == "--output":
        if len(args) < 2 or args[1].lower() not in ("on", "off", "true", "false"):
            print("Usage: distill.py --output on|off", file=sys.stderr)
            sys.exit(1)
        enabled = args[1].lower() in ("on", "true")
        cfg["output_translate"] = enabled
        save_config(cfg)
        state = "ON (EN → literal native via lite model)" if enabled else "OFF"
        print(f"pdistill Phase 2 output_translate: {state}")
        return

    if args and args[0] == "--output-lang":
        if len(args) < 2:
            print("Usage: distill.py --output-lang <auto|th|zh|ja|ko|...>", file=sys.stderr)
            sys.exit(1)
        cfg["output_lang"] = args[1].strip().lower()
        save_config(cfg)
        print(f"pdistill output_lang: {cfg['output_lang']}")
        return

    provider_override = None
    translate_out = False
    out_lang = None
    remaining = []
    i = 0
    while i < len(args):
        a = args[i]
        if a == "--provider" and i + 1 < len(args):
            provider_override = args[i + 1]
            i += 2
        elif a in ("--translate-out", "-to"):
            translate_out = True
            i += 1
        elif a == "--lang" and i + 1 < len(args):
            out_lang = args[i + 1]
            i += 2
        else:
            remaining.append(a)
            i += 1

    if translate_out:
        raw_en = " ".join(remaining).strip()
        if not raw_en and not sys.stdin.isatty():
            raw_en = sys.stdin.read().strip()
        if not raw_en:
            print("Usage: distill.py --translate-out [--lang th] '<english_response>'", file=sys.stderr)
            sys.exit(1)
        lang_code = (out_lang or cfg.get("output_lang") or "th").lower()
        if lang_code == "auto":
            lang_code = "th" if cfg.get("source_lang", "auto") in ("auto", "th") else cfg.get("source_lang")
        lang_label = LANG_NAMES.get(lang_code, lang_code)
        meta = f"""Translate the following technical English response into {lang_label} literally and completely.
Strict Rules:
- Translate ONLY; DO NOT summarize, shorten, condense, or omit any detail, step, warning, or explanation.
- Keep all code blocks, inline code, file paths, CLI commands, URLs, and identifiers completely unchanged.
- Preserve exact Markdown structure (headings, lists, tables, bold/italic).
- Output ONLY the translated response (no intro, no extra commentary).

English Response:
{raw_en}"""
        try:
            translated, model = invoke_lite_model(cfg, meta, provider_override)
            raw_tok, out_tok, saved_tok, saved_pct = record_stats(
                raw_en, translated, f"OUT:{lang_code}", model, entry_type="output"
            )
            print(translated)
            print(
                f"⚡ pdistill [output→{lang_code}] literal • ~{saved_tok} primary-model tokens saved "
                f"(~{out_tok}→{raw_tok} EN) • {model} (no summary)"
            )
        except Exception as exc:
            print(str(exc), file=sys.stderr)
            sys.exit(1)
        return

    level = cfg.get("level", "L1").upper()
    target_lang = cfg.get("target_lang", "en").lower()
    if remaining and remaining[0].upper() in LEVEL_PROMPTS_EN:
        level = remaining[0].upper()
        remaining = remaining[1:]

    raw_text = " ".join(remaining).strip()
    if not raw_text and not sys.stdin.isatty():
        raw_text = sys.stdin.read().strip()

    if not raw_text:
        show_help()
        sys.exit(1)

    prompts = LEVEL_PROMPTS_SAME if target_lang == "same" else LEVEL_PROMPTS_EN
    rule = prompts.get(level, prompts["L1"])
    out_rule = (
        "Output ONLY the final compressed prompt in the original language"
        if target_lang == "same"
        else "Output ONLY the final English prompt"
    )
    output_translate = bool(cfg.get("output_translate", False))
    if output_translate:
        reply_constraint = "Respond strictly in English (EN) for Phase 2 translation."
    elif target_lang == "same":
        reply_constraint = "Respond in the user's original input language."
    else:
        in_lang = detect_input_lang(raw_text)
        reply_constraint = f"Respond strictly in {in_lang} (the user's input language)."

    meta = f"""{rule}
Strict Rules:
- {out_rule} (no intro, no markdown fences).
- Keep every image tag/path ([Image #n], file paths) anchored to its exact step.
- Split multi-clause tasks separated by ',' or '.' into numbered steps.
- Append: 'Constraints: No git commands; preserve existing UI/colors/styles. {reply_constraint}'

Input:
{raw_text}"""

    try:
        distilled, model = invoke_lite_model(cfg, meta, provider_override)
        raw_tok, out_tok, _, _ = record_stats(raw_text, distilled, level, model, entry_type="input")
        print(distilled)
        print(format_savings(raw_tok, out_tok, level, model))
    except Exception as exc:
        print(str(exc), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
