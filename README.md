# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

> **Save Tokens Without Switching Your Model — Works Across All Languages.**  
> Built primarily for **Claude Code** and compatible with **Antigravity (`agy`)**, **OpenCode**, **Codex CLI**, **Qwen CLI**, **DeepSeek Harness (`dsh`)**, plus **ChatGPT & Gemini apps (macOS / Web)**.  
> Automatically translates **any non-English prompt** (Thai, Japanese, Korean, Chinese, Vietnamese, Spanish, etc.) into crisp technical English in the background via an isolated lite sub-process (`haiku` / `flash-lite`) — keeping your main model (e.g. `/model opusplan`) & Prompt Cache 100% intact.

**Author:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0 &nbsp;|&nbsp; [ภาษาไทยอยู่ด้านล่าง](#ภาษาไทย)

---

## Quick Install (Mac / Windows / Linux)

### Default — Auto Background Mode (Recommended)
Runs automatically on every prompt without needing `/pdistill`:

```bash
npx prompt-distill-skill
```

### Manual Mode — Run Only on `/pdistill`
```bash
npx prompt-distill-skill --manual
```

### Other Install Methods
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install   # Python uvx
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash   # macOS/Linux
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex         # Windows
npx prompt-distill-skill --only=claude,agy,opencode                          # Specific CLIs
```

---

## Preview (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](docs/assets/claude-code-preview.png)

### Antigravity (`agy` CLI + `flash-lite` & `-s` stats)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.png)

---

## What You Get After Installing

- **Central Config:** `~/.pdistill/config.json` (shared across all CLIs; default `level: "L1"`, `trigger_mode: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):**
  - Claude Code → `~/.claude/skills/pdistill`
  - Antigravity (`agy`) → `~/.gemini/config/skills/pdistill` & `~/.agents/skills/pdistill`
  - OpenCode → `~/.config/opencode/skills/pdistill`
  - Codex CLI → `~/.codex/skills/pdistill`
  - Qwen CLI → `~/.qwen/skills/pdistill`
  - DeepSeek Harness (`dsh`) → `~/.dsh/skills/pdistill`
- **Auto-Trigger Rules:** Appends `<!-- PDISTILL_AUTO_RULE -->` idempotently to `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `QWEN.md`.
- **Stats & History Logs:** Tracks cumulative token savings in `~/.pdistill/stats.json` and `~/.pdistill/history.jsonl`.

---

## Core Feature: Save Tokens Across All Languages (How It Works)

1. **Universal Language → Technical English:** Non-English languages consume 2–3× more tokens than English. `pdistill` translates **any non-English prompt** into concise technical English before your main coding model sees it.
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

## ภาษาไทย

> **ประหยัด Token โดยไม่สลับโมเดลหลัก — รองรับทุกภาษา**  
> ออกแบบมาเพื่อ **Claude Code** เป็นหลัก และรองรับ **Antigravity (`agy`)**, **OpenCode**, **Codex CLI**, **Qwen CLI**, **DeepSeek Harness (`dsh`)** รวมถึง **แอป ChatGPT และ Gemini (macOS / Web)**

### ติดตั้งใน 1 บรรทัด (Mac / Windows / Linux)

#### ค่าเริ่มต้น — ทำงานเบื้องหลังอัตโนมัติ (แนะนำ)
พิมพ์ภาษาไทย (หรือภาษาอื่น) ได้ทันทีโดยไม่ต้องพิมพ์ `/pdistill` นำหน้าทุกครั้ง:

```bash
npx prompt-distill-skill
```

#### แบบ Manual — ทำงานเฉพาะตอนพิมพ์ `/pdistill`
```bash
npx prompt-distill-skill --manual
```

#### วิธีติดตั้งอื่นๆ
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install   # Python uvx
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash   # macOS/Linux
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex         # Windows
npx prompt-distill-skill --only=claude,agy,opencode                          # เลือกเฉพาะ CLI
```

### ตัวอย่างการใช้งาน (Claude Code & Antigravity `agy` CLI)

#### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](docs/assets/claude-code-preview.png)

#### Antigravity (`agy` CLI + `flash-lite` & `-s` stats)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.png)

### ติดตั้งแล้วได้อะไรบ้าง?
- **ไฟล์ตั้งค่ากลาง:** `~/.pdistill/config.json` (ใช้ร่วมกันทุก CLI, ค่าเริ่มต้น `level: "L1"`, `trigger_mode: "auto"`)
- **Skill (`SKILL.md` + `distill.py`):** ลงให้ครบทั้ง Claude Code (`~/.claude/skills/pdistill`), Antigravity (`~/.gemini/config/skills/pdistill` และ `~/.agents/skills/pdistill`), OpenCode (`~/.config/opencode/skills/pdistill`), Codex (`~/.codex/skills/pdistill`), Qwen (`~/.qwen/skills/pdistill`) และ DeepSeek Harness (`~/.dsh/skills/pdistill`)
- **กฎ Auto-Trigger:** เพิ่ม `<!-- PDISTILL_AUTO_RULE -->` ใน `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, `QWEN.md`
- **ระบบเก็บสถิติและประวัติ:** บันทึกยอดประหยัดสะสมใน `~/.pdistill/stats.json` และ `~/.pdistill/history.jsonl`

### ฟีเจอร์หลัก: ประหยัด Token ได้อย่างไร?
1. **รองรับทุกภาษา → อังกฤษเชิงเทคนิค:** ภาษาที่ไม่ใช่อังกฤษกิน Token มากกว่า 2–3 เท่า `pdistill` จะแปลและย่อให้กระชับก่อนส่งให้โมเดลหลัก
2. **ไม่สลับโมเดลหลัก (รักษา Prompt Cache):** ใน **Claude Code** (เช่น `/model opusplan` ที่ Opus คิดและ Sonnet ทำ) ระบบจะ**ไม่ใช้ `/model` เปลี่ยนโมเดล** แต่เรียก **`haiku`** ผ่าน sub-process แยกมาแปล/ย่อให้ก่อน (และใช้ **`flash-lite`** ใน **Antigravity (`agy`)**)
3. **แสดงแถบ `%` ประหยัด Token:** `⚡ pdistill [L1] ████████░░ -76% tokens (~142→34) • haiku (cache intact)`
4. **ล็อกรูปภาพและแยกข้อย่อย:** คง `[Image #n]` / พาธไฟล์ไว้กับขั้นตอนเดิม และแยกคำสั่งหลายข้อที่คั่นด้วย `,` หรือ `.`

### ระดับการบีบอัด (`L1` ค่าเริ่มต้น)
| ระดับ | โหมด | รายละเอียด |
| :--- | :--- | :--- |
| **`L0`** | **แปลอย่างเดียว** | แปลเป็นอังกฤษเชิงเทคนิคตรงตัว ไม่ตัดรายละเอียด |
| **`L1`** | **สั้นน้อย *(ค่าเริ่มต้น)*** | แปลและตัดคำฟุ่มเฟือย คงพาธไฟล์และเงื่อนไขครบ |
| **`L2`** | **สั้นกลาง** | สรุปเป็น Bullet 3–5 ข้อ |
| **`L3`** | **สั้นมาก** | บีบเหลือ 1–3 บรรทัด ประหยัด Token สูงสุด |

### วิธีใช้งานและคำสั่งย่อย
```text
/pdistill <ข้อความ>          # สั่งย่อทันที (ใช้ได้ทั้งโหมด auto และ manual)
/pdistill L0|L2|L3 <ข้อความ> # ระบุระดับเฉพาะครั้งนั้น
/pdistill set L0|L1|L2|L3   # ตั้งค่าระดับถาวรใน ~/.pdistill/config.json (คงใจความหลักเสมอ)
/pdistill target en|same    # en = แปล EN + ย่อ (ค่าเริ่มต้น) | same = บีบอัดอย่างเดียว (ภาษาเดิม เน้นใจความหลัก)
/pdistill auto | manual     # สลับระหว่างโหมดอัตโนมัติ กับ เรียกเฉพาะ /pdistill
/pdistill stats | log       # ดูยอดประหยัดสะสม หรือ ประวัติล่าสุด
raw: <ข้อความ>               # ข้าม pdistill เฉพาะข้อความนี้
```

ดูสถิติและประวัติใน Terminal:
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # ยอดประหยัดสะสม + bar
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # ประวัติ 10 รายการล่าสุด
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # แสดง 1 บรรทัดสำหรับ Status Bar
python3 ~/.claude/skills/pdistill/scripts/distill.py -h           # ดูคำสั่งทั้งหมด
```

### แอป ChatGPT & Gemini (macOS / Web) & การปรับแต่งเอง
- **ChatGPT / Gemini:** ก๊อปปี้ข้อความจาก [`APP_PROMPT.md`](APP_PROMPT.md) ไปวางใน Custom Instructions หรือ Gem แล้วพิมพ์ `/pdistill <ข้อความ>`
- **แก้ไข Skill เอง:** แก้ที่ `~/.pdistill/config.json`, `~/.claude/skills/pdistill/SKILL.md` (Claude Code) หรือ `~/.gemini/config/skills/pdistill/SKILL.md` (Antigravity)
- **ถอนการติดตั้ง (Uninstall):** รันคำสั่งลบในหัวข้อ Uninstall ด้านบนได้เลยครับ

---

**Author & Maintainer:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
