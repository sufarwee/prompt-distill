# PromptDistill (`/pdistill`)

> **Save Tokens Without Switching Your Model — Works Across All Languages.**  
> Built primarily for **Claude Code** and compatible with **Antigravity (`agy`)**, **OpenCode**, **Codex CLI**, **Qwen CLI**, **DeepSeek Harness (`dsh`)**, plus **ChatGPT & Gemini apps (macOS / Web)**.  
> Automatically translates **any non-English prompt** (Thai, Japanese, Korean, Chinese, Vietnamese, Spanish, etc.) into crisp technical English in the background via an isolated lite sub-process (`haiku` / `flash-lite`) — keeping your main model (e.g. `/model opusplan`) & Prompt Cache 100% intact.

**Author:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

[ภาษาไทย (แบบย่อ) อยู่ด้านล่าง](#ภาษาไทย-แบบย่อ)

---

## Quick Install (1-Line — Mac / Windows / Linux)

### Default: Auto Background Mode (Recommended)
Runs automatically on every non-English prompt without needing to type `/pdistill` each time:

```bash
npx prompt-distill-skill
```

### Manual Mode: On-Demand Only (`/pdistill`)
Same package — add `--manual` if you only want it to run when you explicitly type `/pdistill`:

```bash
npx prompt-distill-skill --manual
```

<details>
<summary>Other install methods (<code>uvx</code>, <code>curl</code>, <code>PowerShell</code>, <code>--only</code>)</summary>

```bash
# Python uvx (macOS / Linux / Windows — no Node.js required)
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install --manual

# macOS / Linux (no Node.js / uv required)
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash

# Windows PowerShell (no Node.js / uv required)
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex

# Install specific CLIs only
npx prompt-distill-skill --only=claude,agy,opencode
```

</details>

---

## Preview (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](docs/assets/claude-code-preview.png)

### Antigravity (`agy` CLI + `flash-lite` & `-s` stats)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.png)

---

## What You Get After Installing

Running the installer sets up everything cleanly (without touching `docs/`):
- **Central Config:** `~/.pdistill/config.json` (shared across all CLIs; default `level: "L1"`, `trigger_mode: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):**
  - Claude Code → `~/.claude/skills/pdistill`
  - Antigravity (`agy`) → `~/.gemini/config/skills/pdistill` & `~/.agents/skills/pdistill`
  - OpenCode → `~/.config/opencode/skills/pdistill`
  - Codex CLI → `~/.codex/skills/pdistill`
  - Qwen CLI → `~/.qwen/skills/pdistill`
  - DeepSeek Harness (`dsh`) → `~/.dsh/skills/pdistill`
- **Auto-Trigger Rules:** Appends `<!-- PDISTILL_AUTO_RULE -->` idempotently to `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `QWEN.md`.
- **Stats & History Logs:** Automatically tracks cumulative token savings in `~/.pdistill/stats.json` and `~/.pdistill/history.jsonl`.

---

## Core Feature: Save Tokens Across All Languages (How It Works)

1. **Universal Language → Technical English:** Non-English languages (like Thai, CJK, etc.) consume 2–3× more tokens than English. `pdistill` translates **any non-English prompt** into concise technical English before your main coding model sees it.
2. **Cache-Safe Lite Sub-Process (Never Switches `/model`):**
   - On **Claude Code** (e.g. `/model opusplan` where Opus plans and Sonnet codes), switching models invalidates Anthropic's Prompt Cache. `pdistill` **never runs `/model`** — it spawns **`haiku`** in an isolated sub-process (`claude -p --model haiku`) to translate and condense your prompt first.
   - On **Antigravity (`agy`)**, it delegates to **`flash-lite`** (with **`flash`** fallback).
   - On **OpenCode / Codex / Qwen / DeepSeek Harness**, it uses lightweight `auto-lite` sub-task delegation.
3. **Live `%` Token Savings Bar:** Displays estimated token reduction on every prompt:
   ```text
   ⚡ pdistill [L1] ████████░░ -76% tokens (~142→34) • haiku (cache intact)
   ```
4. **Image & Multi-Task Integrity:** Keeps `[Image #n]` / file paths bound to their exact step and splits `,` / `.` clauses into numbered tasks.

---

## How to Use

### Compression Levels (`L1` Default)
| Level | Mode | Behavior |
| :--- | :--- | :--- |
| **`L0`** | **Translate Only** | Accurate technical English translation without omitting any detail. |
| **`L1`** | **Light *(Default)*** | Crisp English with light compression; keeps paths, errors, and edge cases. |
| **`L2`** | **Medium** | Structured into 3–5 concise English bullet points. |
| **`L3`** | **Ultra** | Distilled into 1–3 ultra-compact imperative English lines. |

### In-Chat & CLI Commands
```text
/pdistill <prompt>          # Run immediately (works in both auto & manual modes)
/pdistill L0|L2|L3 <prompt> # Override compression level for one prompt
/pdistill set L0|L1|L2|L3   # Set default level in ~/.pdistill/config.json (core intent always preserved)
/pdistill target en|same    # en = translate to EN + compress (default) | same = compress only (original language, core intent preserved)
/pdistill auto | manual     # Switch between auto background mode and /pdistill-only
/pdistill stats | log       # View cumulative savings or recent history
raw: <prompt>               # Bypass pdistill for a single message
```

Terminal stats & history (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Cumulative savings & bar
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # Recent history (last 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Compact 1-line status bar
python3 ~/.claude/skills/pdistill/scripts/distill.py -h           # Help
```

### ChatGPT & Gemini Apps (macOS / Web)
Copy the prompt from [`APP_PROMPT.md`](APP_PROMPT.md) into **ChatGPT → Settings → Personalization → Custom Instructions** or **Gemini → Gems → New Gem → Instructions**, then type `/pdistill <prompt>` in any chat.

### Customize Yourself
Edit `~/.pdistill/config.json` (global settings), `~/.claude/skills/pdistill/SKILL.md` (Claude Code), or `~/.gemini/config/skills/pdistill/SKILL.md` (Antigravity).

### Uninstall
Remove installed skill directories and `~/.pdistill` config:
```bash
# macOS / Linux
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill
```
```powershell
# Windows (PowerShell)
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill" -ErrorAction SilentlyContinue
```
*(Optionally remove the `<!-- PDISTILL_AUTO_RULE -->` section from `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, or `QWEN.md`.)*

---

## ภาษาไทย (แบบย่อ)

- **รองรับทุกภาษา:** แปลและย่อ Prompt จากภาษาไทย (หรือภาษาอื่นๆ) เป็นภาษาอังกฤษเชิงเทคนิคที่กระชับก่อนส่งให้โมเดลหลัก ช่วยลด Token ได้ ~50–80% พร้อมแสดงแถบ **`%` ที่ประหยัดได้** ทุกครั้ง
- **ประหยัด Token โดยไม่สลับโมเดลหลัก:** ใน **Claude Code** (เช่น `/model opusplan`) ระบบจะ**ไม่เปลี่ยนโมเดลหลัก** เพื่อรักษา Prompt Cache แต่จะเรียก **`haiku`** มาทำงานย่อยผ่าน sub-process แยก (และใช้ **`flash-lite`** ใน **Antigravity (`agy`)**)
- **ติดตั้ง 1 บรรทัด (Mac / Windows / Linux):**
  - **แบบ Auto (ค่าเริ่มต้น — ทำงานเบื้องหลังทุกครั้งโดยไม่ต้องพิมพ์ `/pdistill`):**
    ```bash
    npx prompt-distill-skill
    ```
  - **แบบ Manual (ทำงานเฉพาะตอนพิมพ์ `/pdistill`):**
    ```bash
    npx prompt-distill-skill --manual
    ```
- **ตัวเลือกเสริม (บีบอัดอย่างเดียว — ภาษาเดิม เน้นใจความหลัก):**
  - พิมพ์ `/pdistill target same` เพื่อย่อคำในภาษาเดิมโดยไม่ต้องแปลเป็น EN (ปรับระดับ `L0–L3` ได้เหมือนเดิม โดยทุกระดับจะยังคงใจความหลักครบถ้วน)
  - พิมพ์ `/pdistill target en` เพื่อกลับไปโหมดแปลเป็น EN + ย่อ (ค่าเริ่มต้น)
- **สิ่งที่ได้หลังติดตั้ง:** ไฟล์ตั้งค่ากลาง `~/.pdistill/config.json`, Skill สำหรับ `claude`, `agy`, `opencode`, `codex`, `qwen`, `dsh`, กฎ Auto-Trigger และตัวเก็บสถิติสะสม (`-s` ดูยอดประหยัด, `-log` ดูประวัติย้อนหลัง, `-h` ดูวิธีใช้)
- **แอป ChatGPT & Gemini (Mac / Web):** ก๊อปปี้ข้อความจาก [`APP_PROMPT.md`](APP_PROMPT.md) ไปวางใน Custom Instructions / Gem แล้วพิมพ์ `/pdistill <ข้อความ>` ได้เลย
- **ถอนการติดตั้ง (Uninstall):** ลบโฟลเดอร์ `~/.pdistill` และ `skills/pdistill` ของแต่ละ CLI (และลบบล็อก `<!-- PDISTILL_AUTO_RULE -->` ใน `CLAUDE.md` / `GEMINI.md` / `AGENTS.md` / `QWEN.md` ตามคำสั่งด้านบน)

---

**Author & Maintainer:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
