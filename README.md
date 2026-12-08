# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Languages:** **English** | [ภาษาไทย](#ภาษาไทย) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md)

> **Save Input & Output Tokens Without Switching Your Model — Works Across All Languages, 13+ CLIs & Cloud Providers.**  
> Built primarily for **Claude Code** and compatible with **Antigravity (`agy` CLI)**, **Gemini CLI**, **OpenCode**, **Codex CLI**, **JCode**, **Qwen CLI**, **DeepSeek Harness App (Mac + Windows) & CLI (`dsh`)**, **GLM CLI**, **Kimi CLI**, **Aider CLI**, **Warp CLI**, **Trae**, plus **Alibaba Cloud (DashScope)**, **DeepSeek**, **Zhipu GLM**, **Moonshot**, **Volcano Engine**, **MiniMax**, **SiliconFlow**, and **ChatGPT & Gemini apps (macOS / Web)**.  
> Automatically translates **any non-English prompt** (Thai, Chinese, Japanese, Korean, Vietnamese, Spanish, etc.) into crisp technical English in the background via an isolated lite sub-process (`haiku`, `flash-lite`, `qwen-turbo`, `glm-4-flash`, `deepseek-chat`) — keeping your main model (e.g. `/model opusplan`) & Prompt Cache 100% intact.

**Author:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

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
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi,aider,warp  # Specific CLIs
npx prompt-distill-skill --output-translate                                  # Enable Phase 2 output translation
npx prompt-distill-skill --provider=agy                                      # Optional: use free Gemini flash-lite (agy CLI) instead of haiku
```

---

## Preview (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](docs/assets/claude-code-preview.png)

### Antigravity (`agy` CLI + `flash-lite` & `-s` stats)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.png)

---

## What You Get After Installing

- **Central Config:** `~/.pdistill/config.json` (shared across all CLIs; default `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `provider: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):**
  - Claude Code → `~/.claude/skills/pdistill`
  - Antigravity (`agy` CLI) → `~/.gemini/config/skills/pdistill` & `~/.agents/skills/pdistill`
  - Gemini CLI → `~/.gemini/skills/pdistill`
  - OpenCode → `~/.config/opencode/skills/pdistill`
  - Codex CLI → `~/.codex/skills/pdistill`
  - JCode CLI → `~/.jcode/skills/pdistill`
  - Qwen CLI (Alibaba Cloud) → `~/.qwen/skills/pdistill`
  - DeepSeek Harness App (Mac + Windows) & CLI (`dsh`) → `~/.dsh/skills/pdistill` (+ `~/Library/Application Support/DeepSeek Harness` on Mac / `%APPDATA%\DeepSeek Harness` on Windows when installed)
  - GLM CLI (Zhipu) → `~/.glm/skills/pdistill`
  - Kimi CLI (Moonshot) → `~/.kimi/skills/pdistill`
  - Aider CLI → `~/.aider/skills/pdistill` (+ `~/.aider/CONVENTIONS.md`)
  - Warp CLI → `~/.warp/skills/pdistill`
  - Trae (ByteDance) → `~/.trae/skills/pdistill`
- **Auto-Trigger Rules:** Appends `<!-- PDISTILL_AUTO_RULE -->` idempotently to `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `QWEN.md`.
- **Stats & History Logs:** Tracks cumulative, **daily, weekly, and monthly** token savings in `~/.pdistill/stats.json` and `~/.pdistill/history.jsonl`.

---

## Core Features

### Phase 1: Input Distillation (Any Language → Technical English)
1. **Universal Language → Technical English:** Non-English languages (Thai, CJK, etc.) consume 2–3× more tokens than English. `pdistill` translates **any non-English prompt** into concise technical English before your main coding model sees it.
2. **Cache-Safe Lite Sub-Process (Never Switches `/model`):**
   - On **Claude Code** (e.g. `/model opusplan` where Opus plans and Sonnet codes), switching models invalidates Anthropic's Prompt Cache. `pdistill` **never runs `/model`** — by default (`provider: "auto"`) it spawns **`haiku`** in an isolated sub-process (`claude -p --model haiku`) first.
   - **Optional Cross-Provider Free Mode (`provider: "agy"`):** During interactive first-time setup (or via `--provider=agy` / `/pdistill provider agy`), you can optionally choose **Gemini `flash-lite` via `agy` CLI** instead of `haiku` — saving your Anthropic/Haiku quota while keeping Claude Code's Prompt Cache 100% intact.
   - On **Antigravity (`agy`)**, it delegates to **`flash-lite`** (with **`flash`** fallback).
   - On **OpenCode / Codex / Qwen / DeepSeek Harness / Trae / Kimi**, it uses lightweight `auto-lite` or your configured cloud provider.
3. **Live `%` Token Savings Bar:**
   ```text
   ⚡ pdistill [L1] ████████░░ -76% tokens (~142→34) • haiku (cache intact)
   ```
4. **Image & Multi-Task Integrity:** Keeps `[Image #n]` / file paths bound to their exact step and splits `,` / `.` clauses into numbered tasks.

### Phase 2: Output Translation (Toggleable, Literal, Unsummarized)
- **When `output_translate` is `false` (Default — Input-Only Mode):** `pdistill` distills your prompt to EN and instructs the primary model (Claude Code, OpenCode, etc.) to **reply directly in your original input language** (e.g., Thai) without touching or post-processing the output.
- **Why Enable Phase 2?** Even when your prompt is in English, having Claude Code or OpenCode reply directly in Thai/Chinese/Japanese burns 2–3× more *output* tokens on your expensive primary model.
- **How It Works:** When `output_translate` is enabled (`/pdistill output on`), the primary model responds strictly in **English**, and the **smallest/lite model** (`haiku`, `flash-lite`, `qwen-turbo`, `glm-4-flash`, etc.) translates that English response back to your conversation language.
- **Literal & Unsummarized:** Phase 2 translates **literally and completely** — it never summarizes, shortens, or omits code blocks, paths, commands, or explanations.
- **Toggleable Anytime:** Switch on/off with `/pdistill output on` or `/pdistill output off` (or `distill.py --output on|off`).

### Alibaba Cloud & Chinese Cloud Providers
`distill.py` works out of the box with zero external Python dependencies (`urllib.request`) across Chinese cloud OpenAI-compatible APIs and CLIs:

| Provider | Config `provider` | Default Lite Model | API Key Env Var |
| :--- | :--- | :--- | :--- |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Example on Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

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
/pdistill <prompt>             # Run immediately (works in both auto & manual modes)
/pdistill L0|L2|L3 <prompt>    # Override compression level for one prompt
/pdistill set L0|L1|L2|L3      # Set default level in ~/.pdistill/config.json
/pdistill target en|same       # en = translate to EN + compress (default) | same = compress only
/pdistill output on|off        # Toggle Phase 2 literal output translation
/pdistill output lang <code>   # Set Phase 2 target language (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Set backend provider (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Switch between auto background mode and /pdistill-only
/pdistill stats | log          # View overall + daily/weekly/monthly savings or history
raw: <prompt>                  # Bypass pdistill for a single message
```

Terminal stats, Phase 2 output translation & history (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Overall + Daily / Weekly / Monthly breakdown
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Daily breakdown only (also: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Recent history (last 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Compact 1-line status bar (with today's savings)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Enable Phase 2 output translation
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Help
```

### ChatGPT & Gemini Apps (macOS / Web)
Copy the prompt from [`APP_PROMPT.md`](APP_PROMPT.md) into **ChatGPT → Settings → Personalization → Custom Instructions** or **Gemini → Gems → New Gem → Instructions**, then type `/pdistill <prompt>` in any chat.

### Uninstall
```bash
# macOS / Linux
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.trae/skills/pdistill ~/.kimi/skills/pdistill
```
```powershell
# Windows (PowerShell)
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.trae\skills\pdistill","$HOME\.kimi\skills\pdistill" -ErrorAction SilentlyContinue
```

---

## ภาษาไทย

> **ประหยัด Token ทั้งขาเข้าและขาออกโดยไม่สลับโมเดลหลัก — รองรับทุกภาษา, 13+ CLIs, DeepSeek Harness App (Mac + Windows) และ Alibaba Cloud / ค่ายจีน**  
> ออกแบบมาเพื่อ **Claude Code** เป็นหลัก และรองรับ **Antigravity (`agy` CLI)**, **Gemini CLI**, **OpenCode**, **Codex CLI**, **JCode**, **Qwen CLI**, **DeepSeek Harness App (Mac + Windows) & CLI (`dsh`)**, **GLM CLI**, **Kimi CLI**, **Aider CLI**, **Warp CLI**, **Trae** รวมถึง **Alibaba Cloud (DashScope)**, **DeepSeek**, **Zhipu GLM**, **Moonshot**, **Volcano Engine**, **MiniMax**, **SiliconFlow** และ **แอป ChatGPT / Gemini (macOS / Web)**

### ติดตั้งใน 1 บรรทัด (Mac / Windows / Linux)

```bash
npx prompt-distill-skill                     # ค่าเริ่มต้น: ทำงานเบื้องหลังอัตโนมัติ (แนะนำ)
npx prompt-distill-skill --manual            # ทำงานเฉพาะตอนพิมพ์ /pdistill
npx prompt-distill-skill --output-translate  # เปิดโหมด Phase 2 แปลคำตอบกลับอัตโนมัติ
```

วิธีติดตั้งอื่นๆ:
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install   # Python uvx
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash   # macOS/Linux
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex         # Windows
npx prompt-distill-skill --only=claude,agy,opencode,qwen,dsh,trae,kimi       # เลือกเฉพาะ CLI
```

### ฟีเจอร์ใหม่และจุดเด่น
1. **Phase 1 — บีบอัดคำสั่งขาเข้า (ทุกภาษา → อังกฤษเชิงเทคนิค):** แปลและย่อคำสั่งภาษาไทย/จีน/ญี่ปุ่น/เกาหลีให้กระชับก่อนส่งให้โมเดลหลัก โดย**ไม่ใช้ `/model` สลับโมเดล** (ค่าเริ่มต้น `auto` ใช้โมเดลเล็กของค่ายตัวเอง เช่น `haiku` ใน Claude Code หรือเลือกทางเลือกเสริมตอนติดตั้ง / `--provider=agy` เพื่อใช้ **Gemini `flash-lite` ฟรีผ่าน `agy` CLI** แทน `haiku` ได้โดยไม่กินโควตา Haiku และรักษา Prompt Cache 100%)
2. **Phase 2 — แปลคำตอบขาออก (เปิด/ปิดได้, แปลตรงตัวไม่สรุป):**
   - **เมื่อปิด (`output_translate: false`, ค่าเริ่มต้น):** `pdistill` จะตัดคำสร้อยและแปลเฉพาะคำสั่งขาเข้าเป็น EN แล้วสั่งให้โมเดลหลัก (Claude Code, OpenCode ฯลฯ) **ตอบกลับมาเป็นภาษาที่ผู้ใช้พิมพ์เข้ามาโดยตรง** (เช่น ถามภาษาไทย โมเดลหลักก็ตอบภาษาไทยเอง) โดยที่ Skill ไม่เข้าไปยุ่งกับคำตอบขาออก
   - **เมื่อเปิด (`/pdistill output on`):** โมเดลหลักจะ**ตอบเป็นภาษาอังกฤษทั้งหมด**เพื่อประหยัด Output Token ของโมเดลแพง แล้วให้**โมเดลเล็กสุด**แปลกลับเป็นภาษาไทย (หรือภาษาที่คุยอยู่)
   - **แปลอย่างเดียว ไม่สรุปความ:** คงโค้ด, พาธไฟล์, คำสั่ง CLI และรายละเอียดครบถ้วนทุกบรรทัด
   - ปิด/เปิดได้ตลอดเวลาด้วย `/pdistill output on` หรือ `/pdistill output off`
3. **รองรับ Alibaba Cloud และค่ายจีนครบวงจร:** ใช้งานได้ทันทีโดยไม่ต้องลงแพ็กเกจเพิ่ม (ใช้ Python standard library) รองรับ Alibaba Cloud (`alibaba`/`dashscope`, `alibaba-intl`), `deepseek`, `zhipu` (GLM), `moonshot` (Kimi), `volcengine` (Doubao), `minimax`, `siliconflow` และ `openai-compat`
4. **สถิติการประหยัด Token แบบละเอียด (วันต่อวัน / สัปดาห์ / เดือน):** ดูยอดประหยัดรวม พร้อมตารางแยก **Today / Daily (7 วัน)**, **Weekly (4 สัปดาห์)** และ **Monthly (6 เดือน)** ได้ในคำสั่งเดียว

### คำสั่งใช้งานหลัก
```text
/pdistill <ข้อความ>             # สั่งย่อทันที
/pdistill set L0|L1|L2|L3      # ตั้งค่าระดับถาวร (L0=แปลตรง, L1=สั้นน้อย, L2=กลาง, L3=สั้นมาก)
/pdistill target en|same       # en = แปล EN + ย่อ | same = ย่อในภาษาเดิม
/pdistill output on|off        # เปิด/ปิด Phase 2 แปลคำตอบกลับ (แปลอย่างเดียว ไม่สรุป)
/pdistill output lang th|zh|auto # ตั้งภาษาปลายทางสำหรับ Phase 2
/pdistill provider alibaba|... # เลือกค่าย Cloud / LLM สำหรับงานแปล
/pdistill auto | manual        # สลับโหมดอัตโนมัติ / เรียกเอง
/pdistill stats | log          # ดูสถิติรายวัน-รายสัปดาห์-รายเดือน หรือประวัติล่าสุด
raw: <ข้อความ>                  # ข้าม pdistill เฉพาะข้อความนี้
```

ดูสถิติใน Terminal:
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # สรุปรวม + วันต่อวัน + สัปดาห์ + เดือน
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # ดูเฉพาะรายวัน (หรือ weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # ประวัติ 10 รายการล่าสุด
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # แสดง 1 บรรทัดสำหรับ Status Bar
```

---

**Author & Maintainer:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
