---
name: pdistill
description: Auto-distill and translate Thai and non-English prompts into crisp, token-efficient technical English via lite sub-process models across Claude Code, Antigravity (agy), OpenCode, Codex CLI, Qwen CLI, and DeepSeek Harness (dsh), preserving inline image anchors and comma/period-separated sub-tasks.
---

# pdistill Skill
Author: SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist

## 1. Central Configuration (`~/.pdistill/config.json`)
- Always read `~/.pdistill/config.json` before processing:
  - `level`: `"L0"` | `"L1"` | `"L2"` | `"L3"` (default: `"L1"`)
  - `trigger_mode`: `"auto"` | `"manual"` (default: `"auto"`)
  - `source_lang`: `"auto"` | `"th"` | `"non-en"` (default: `"auto"`)
  - `target_lang`: `"en"` | `"same"` (default: `"en"`; `"same"` = compress in original language without translating to EN, always preserving core intent across all levels `L0`–`L3`)
  - `claude_translate_model`: `"haiku"`
  - `agy_translate_model`: `"flash-lite"` (fallback: `"flash"`)
  - `opencode_translate_model`: `"auto-lite"`
  - `codex_translate_model`: `"auto-lite"`
  - `qwen_translate_model`: `"auto-lite"`
  - `dsh_translate_model`: `"auto-lite"`
- **Quick Config Commands:**
  - `/pdistill set L0|L1|L2|L3` -> Update `level` in `~/.pdistill/config.json` and confirm in 1 line.
  - `/pdistill auto` | `/pdistill manual` -> Switch `trigger_mode` between automatic non-English trigger and `/pdistill`-only mode.
  - `/pdistill lang auto|th` -> Update `source_lang` in `~/.pdistill/config.json` and confirm in 1 line.
  - `/pdistill target en|same` -> Update `target_lang` in `~/.pdistill/config.json` (`en` = translate to EN + compress [default]; `same` = compress in original language without translating to EN).
  - `/pdistill status` -> Print active `level`, `trigger_mode`, and lite sub-process model settings in 1 line.
  - `/pdistill stats` (`-s`) -> Run `python3 ~/.claude/skills/pdistill/scripts/distill.py -s` (or read `~/.pdistill/stats.json`) to show cumulative token savings.
  - `/pdistill log` (`-log`) -> Run `python3 ~/.claude/skills/pdistill/scripts/distill.py -log` to show recent distill history.

## 2. Compression Levels
- **`L0` (Translate Only):** Accurate technical English translation without omitting any detail, requirement, or nuance.
- **`L1` (Light Compression - Default):** Translate to crisp technical English; remove filler words while preserving all edge cases, paths, error details, and multi-step instructions.
- **`L2` (Medium Compression):** Translate to English and structure into 3–5 concise bullet points (`Goal`, `Target/Context`, `Steps`, `Constraints`).
- **`L3` (Ultra Compression):** Distill into 1–3 ultra-compact imperative English lines for maximum token savings.

## 3. Language & Lite Sub-Process Rules (Cache-Safe)
- **Auto vs Manual:** When `trigger_mode` is `"auto"`, process Thai (`th`) or non-English prompts automatically (unless prefixed with `raw:`). When `trigger_mode` is `"manual"`, run only when `/pdistill` is explicitly called.
- **English (`en`):** Skip translation; compress per `level` (`L1`–`L3`), or pass through unchanged on `L0`.
- **Claude Code Sub-Process Rule (Strictly Do NOT Switch Session Model):** NEVER run `/model` to change the active session model (e.g. if using `/model opusplan` where Opus plans and Sonnet executes, keep `opusplan` intact so the session Prompt Cache is preserved). Invoke `claude_translate_model` (`"haiku"`) strictly as an isolated sub-process (`python3 ~/.claude/skills/pdistill/scripts/distill.py` or `claude -p --model haiku`) to translate and condense Thai/non-English symptom descriptions into crisp English BEFORE the primary model executes.
- **Antigravity (`agy`) Sub-Task Rule:** Delegate translation and context compression to `agy_translate_model` (`"flash-lite"`) first; escalate to `agy_fallback_model` (`"flash"`) only when complex code context requires deeper reasoning.
- **OpenCode, Codex CLI, Qwen CLI & DeepSeek Harness (`dsh`):** Follow `~/.pdistill/config.json` and use a lightweight/fast sub-task pass (`auto-lite`) before heavy implementation steps.

## 4. Image Anchor & Multi-Clause Integrity (Strict)
1. **Preserve Image Anchors:** Never drop, rename, or detach inline image references (`[Image #1]`, `@screenshot.png`, `/path/to/image.png`, or attached screenshots). Keep each image reference bound directly to the specific sub-task it belongs to.
2. **Split Comma & Period Clauses:** When a prompt contains multiple instructions separated by `,` or `.`, split them into numbered sub-steps (`1.`, `2.`, `3.`) so no secondary instruction is lost.
3. **Default Safety Footer:** Always enforce: `Constraints: Do not run git commands; preserve existing UI/colors/styles unless explicitly instructed.`

## 5. Execution Output
- Display the concise `Distilled (EN)` block briefly (2–6 lines), followed by a 1-line token-savings bar:
  `⚡ pdistill [<level>] ███████░░░ -<pct>% tokens (~<raw_tokens>→<distilled_tokens>) • <lite_model> (cache intact)`
  *(Estimate Thai at ~0.6 tokens/char and English at ~0.25 tokens/char; e.g. comparing raw Thai sent directly to Opus vs. `haiku` sub-process distillation).*
- Immediately execute the requested task with the primary session model without verbose preamble.
