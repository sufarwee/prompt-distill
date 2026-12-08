# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Languages:** **EN** | [ไทย](README.th.md) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Maximum Token & Budget Savings — Without Switching Your Model or Losing Meaning.**  
> Prompt in any **local language** (Thai, CJK, Arabic, Russian, etc.) or **storytelling English** without naming exact classes or files — `pdistill` distills your request into **crisp, structured specs** that AI models actually need, with selectable levels (`L0–L3`) and **100% original intent preserved**.

- **Save ~40%–75% Input & ~45%–65% Output:** Eliminates conversational bloat while keeping every requirement, file path, and edge case intact.
- **Cache-Safe Lite Sub-Process:** Never runs `/model` — delegates to `haiku`, free Gemini `flash-lite`, `qwen-turbo`, or Local LLM so your Prompt Cache stays 100% intact.
- **Works Everywhere:** **11+ CLIs** (Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness Mac/Win, GLM, Kimi, Trae) + **Cloudflare Workers AI, Alibaba Cloud, Google AI Studio, Vertex AI & Local LLM**.

**Author:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

---

## Quick Install

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Paste → Enter → `1` → `1` → Done*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Paste → Enter → `1` → `1` → Done*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Paste → Enter → `1` → `1` → Done*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Paste → Enter → `1` → `1` → Done*

### Install Options
```bash
npx prompt-distill-skill --manual                                            # Run only on /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: enable custom output translation
npx prompt-distill-skill --provider=agy                                      # Add-on: cross-brand free Gemini flash-lite (agy CLI)
npx prompt-distill-skill --installed-only                                    # Only install for detected CLIs/Apps
npx prompt-distill-skill --doctor                                            # Verify installs, permissions & conflicts
npx prompt-distill-skill --uninstall [--purge]                               # Remove skills & auto-rules cleanly
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # Specific CLIs
```

---

## Architecture & Workflow

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

```mermaid
flowchart LR
  U["Any Language Input (Thai / CJK / Non-EN)"] --> P1["Core: Lite Distiller (L0–L3)\nDefault: Own CLI (haiku / qwen-turbo)\nAdd-on: External / Cross-Brand Lite (agy / AI Studio / Vertex / Local)"]
  P1 -->|"Crisp EN (~40%–75% input saved)\nPrompt Cache 100% Intact"| M["Primary Coding Model\n(Claude Code / OpenCode / 11+ CLIs)"]
  M -->|"output_translate: false (Default)"| D["Replies directly in User's Language"]
  M -->|"output_translate: true (Add-on)"| O1["Outputs concise EN (~45%–65% out saved)"]
  O1 --> O2["Lite Model translates literally\n(No Summary, keeps code & paths)"]
  O2 --> R["User's Language"]
```

---

## Preview (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `flash-lite` & `-s` stats)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## What You Get After Installing

- **Central Config:** `~/.pdistill/config.json` (shared across all CLIs; default `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `provider: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):**
  - Claude Code → `~/.claude/skills/pdistill`
  - Antigravity (`agy` CLI) → `~/.gemini/config/skills/pdistill` & `~/.agents/skills/pdistill`
  - Gemini CLI → `~/.agents/skills/pdistill`
  - OpenCode → `~/.config/opencode/skills/pdistill`
  - Codex CLI → `~/.codex/skills/pdistill`
  - JCode CLI → `~/.jcode/skills/pdistill`
  - Qwen CLI (Alibaba Cloud) → `~/.qwen/skills/pdistill`
  - DeepSeek Harness App (Mac + Windows) & CLI (`dsh`) → `~/.dsh/skills/pdistill` (+ `~/Library/Application Support/DeepSeek Harness` on Mac / `%APPDATA%\DeepSeek Harness` on Windows when installed)
  - GLM CLI (Zhipu) → `~/.glm/skills/pdistill`
  - Kimi CLI (Moonshot) → `~/.kimi/skills/pdistill`
  - Trae (ByteDance) → `~/.trae/skills/pdistill`
- **Auto-Trigger Rules:** Appends `<!-- PDISTILL_AUTO_RULE -->` idempotently to `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `QWEN.md`.
- **Stats & History Logs:** Tracks cumulative, **daily, weekly, and monthly** token savings in `~/.pdistill/stats.json` and `~/.pdistill/history.jsonl`.

---

## Core Features

### Core Feature: Input Distillation (Any Language → Technical English)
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

### Add-on / Extra Setting 1: Custom Output Handling (`output_translate`)
- **What This Add-on Solves:** Output tokens on flagship coding models (Opus, Sonnet, GPT-4o, Qwen-Max) cost **3×–5× more** than input tokens — and replying directly in Thai, Chinese, Japanese, or Korean burns **2×–3× more output tokens** than English.
- **How It Saves:** When enabled (`/pdistill output on`), your expensive primary model outputs strictly in **concise English** (cutting primary-model output tokens by ~45%–65% and improving code/reasoning speed), while the **smallest/lite model** (`haiku`, `flash-lite`, `qwen-turbo`, `glm-4-flash`, etc.) translates that English response back into your language at **10×–30× lower cost** (or free via `agy` `flash-lite`).
- **When `output_translate` is `false` (Default — Input-Only Mode):** `pdistill` distills your prompt to EN and instructs the primary model (Claude Code, OpenCode, etc.) to **reply directly in your original input language** (e.g., Thai) without touching or post-processing the output.
- **Literal & Unsummarized:** Output translation translates **literally and completely** — it never summarizes, shortens, or omits code blocks, paths, commands, or explanations.
- **Toggleable & Independent Output Level:** Switch translation on/off with `/pdistill output on|off`, and control reply length **independently from your input level** with `/pdistill output level L0|L1|L2|L3` (e.g., send ultra-short `L3` input while getting detailed `L0`/`L1` output). Your single chosen lite model handles both input & output!

#### Output Add-on Cost & Token Comparison (Thai/CJK Reply Example)
| Mode | Primary Model Output | Lite Model Translation | Total Cost / Quota Impact | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Default)* | ~600 Thai tokens (100% expensive rate) | 0 tokens | Baseline (100% primary cost), fastest latency | Short replies & everyday speed |
| **`output_translate: true`** *(Add-on)* | ~250 EN tokens (**-58% primary output**) | ~250 in + ~600 out (10–30× cheaper, or **free via `agy`**) | **~40–58% cheaper overall** (slightly more total raw tokens across both models, +1–2s latency) | Long explanations, Opus/Sonnet/GPT-4o budget saving |

### Add-on / Extra Setting 2: External & Cross-Brand Lite Model Routing (`provider`)
`distill.py` works out of the box with zero external Python dependencies (`urllib.request`) across Google AI Studio, Vertex AI, Local LLMs, and Chinese cloud APIs:

| Provider | Config `provider` | Default Lite Model | Auth / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Free via `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ optional `CLOUDFLARE_GATEWAY_ID`) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | None (`LOCAL_LLM_BASE` optional) |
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

> **API Key Security Best Practices:**  
> `pdistill` never stores API keys in `~/.pdistill/config.json` or logs them to `history.jsonl` (secrets are auto-redacted and `~/.pdistill` is restricted to `chmod 700`). Always pass keys via environment variables (`export GEMINI_API_KEY="..."` in `~/.zshrc` with `chmod 600`), set provider spending caps, or use **zero-key options** (`--provider=agy` or `--provider=local` with Ollama).

---

## How to Use

### Compression Levels (`L1` Default)
| Level | Mode | Behavior |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Accurate technical English translation without omitting any detail. |
| **`L1`** | **Balanced *(Default)*** | Crisp English with light compression; keeps all paths, errors, and edge cases. |
| **`L2`** | **Key Bullets** | Structured into 3–5 concise English bullet points preserving every requirement. |
| **`L3`** | **Ultra Short** | Distilled into 1–3 ultra-compact lines AND replies in terse code-only style (zero fluff, ideal for local dev). |

### In-Chat & CLI Commands
```text
/pdistill <prompt>             # Run immediately (works in both auto & manual modes)
/pdistill L0|L2|L3 <prompt>    # Override compression level for one prompt
/pdistill set L0|L1|L2|L3      # Set default level in ~/.pdistill/config.json
/pdistill target en|same       # en = translate to EN + compress (default) | same = compress only
/pdistill output on|off        # Toggle output translation add-on
/pdistill output level L0|L1|L2|L3  # Set reply verbosity independently from input level
/pdistill output lang <code>   # Set output translation target language (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Set backend provider (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Switch between auto background mode and /pdistill-only
/pdistill stats | log          # View overall + daily/weekly/monthly savings or history
raw: <prompt>                  # Bypass pdistill for a single message
```

Terminal stats, output translation add-on & history (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Overall + Daily / Weekly / Monthly breakdown
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Daily breakdown only (also: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Recent history (last 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Compact 1-line status bar (with today's savings)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Enable output translation add-on
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Preview meta prompt without calling LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Auto-update skills (keeps config & stats)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Check for newer version
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Help
```

### Desktop & Web Apps (Gemini Web/App, Claude Desktop & ChatGPT)
Copy the prompt from [`APP_PROMPT.md`](APP_PROMPT.md) into **ChatGPT → Settings → Personalization → Custom Instructions**, or use the platform-specific skill setup below:

> [!NOTE]
> **Gemini Web & Gemini App for Mac ([`gemini.google.com`](https://gemini.google.com/)):**  
> Gemini Web and Gemini App for Mac support open `SKILL.md` skills and `/` slash commands! Go to **[Gemini](https://gemini.google.com/) → Customize (or More) → Skills → Upload**, select [`skills/pdistill/SKILL.md`](skills/pdistill/SKILL.md) (or a `.zip` of `skills/pdistill/`), and click **Create** to use `/pdistill` on both Gemini Web and Gemini App for Mac. *(Fallback: paste [`APP_PROMPT.md`](APP_PROMPT.md) into **Gems → New Gem → Instructions**.) Note that web/app skills run via Gemini instructions directly without executing local `distill.py`.*

> [!NOTE]
> **Claude Desktop App ([`claude.ai`](https://claude.ai/)):**  
> - **Code tab (`</>`):** Reads `~/.claude/skills/pdistill` and `~/.claude/CLAUDE.md` automatically, but **requires Claude Pro / Max** (locked on Free tier).  
> - **Chat tab (Free / Pro / Max):** Does not read local `~/.claude/skills/`. Upload [`skills/pdistill/SKILL.md`](skills/pdistill/SKILL.md) via **[Claude → Settings → Capabilities → Skills](https://claude.ai/settings/capabilities)**, paste [`APP_PROMPT.md`](APP_PROMPT.md) into Custom Instructions / Projects, or run the `claude` CLI in Terminal.

### Update & Uninstall (By Install Method)
*(Updating never overwrites `~/.pdistill/config.json` or deletes your `stats.json` / `history.jsonl`.)*

| Method | Install | Update | Uninstall |
| :--- | :--- | :--- | :--- |
| **Built-in CLI** | *(any method)* | `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` | See cleanup command below |
| **npm (`npx`)** | `npx prompt-distill-skill` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| **Python (`uvx`)** | `uvx --from prompt-distill pdistill-install` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| **Python (`pip`)** | `pip install prompt-distill && pdistill-install` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| **curl / PowerShell** | `curl ... \| bash` / `irm ... \| iex` | Re-run the same `curl` / `irm` command | Cleanup command below |

Cleanup skill files (macOS / Linux):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Cleanup skill files (Windows PowerShell):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

## ภาษาไทย (สรุปย่อ — [อ่านคู่มือฉบับเต็ม → README.th.md](README.th.md))

> **ประหยัด Token และงบ API สูงสุด — โดยยังคงความหมายเดิมครบ 100% และไม่สลับโมเดลหลัก**  
> ไม่ว่าคุณจะพิมพ์ด้วย **ภาษาท้องถิ่น** (ไทย, จีน, ญี่ปุ่น, เกาหลี, อาหรับ, รัสเซีย ฯลฯ) หรือ **ภาษาอังกฤษแนวเล่าเรื่อง** ที่ไม่ได้ระบุชื่อ class หรือไฟล์ชัดเจน `pdistill` จะช่วยย่อและจัดโครงสร้างให้เหลือเฉพาะสิ่งที่ AI Model ต้องรู้จริงๆ เลือกระดับได้เอง (`L0–L3`) พร้อมรักษา Prompt Cache 100%

- **ติดตั้งด่วน:** `npx prompt-distill-skill` · `uvx --from prompt-distill pdistill-install` · `pip install prompt-distill && pdistill-install`
- **Add-on เสริม:** จัดการ Output เอง (`/pdistill output on|off` และ `/pdistill output level L0–L3`) + ใช้โมเดลแปลภายนอกฟรี/ค่ายอื่น (`agy`, Google AI Studio, Vertex AI, Alibaba Cloud, DeepSeek, Local LLM)
- **คู่มือฉบับเต็ม (ตารางเปรียบเทียบ + คำสั่งทั้งหมด):** **[เปิดอ่าน README.th.md](README.th.md)**

---

**Author & Maintainer:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
