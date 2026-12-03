# PromptDistill (`/pdistill`)

> **Save tokens without switching your main model.** Automatically translates Thai & non-English prompts into crisp technical English and condenses verbose bug/symptom descriptions via an isolated lite sub-process (`haiku` / `flash-lite`) — keeping your active model (e.g. Claude Code `/model opusplan`) & Prompt Cache 100% intact.

**Author:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

[ภาษาไทยอยู่ด้านล่าง](#ภาษาไทย)

---

## Quick Install (1-Line)

Installs `/pdistill` across **Claude Code**, **Antigravity (`agy`)**, **OpenCode**, **Codex CLI**, **Qwen CLI**, and **DeepSeek Harness (`dsh`)**:

### macOS & Linux
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

### Windows (PowerShell)
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

### Other Install Methods (`npx` / `uv` / `git`)
```bash
# Node.js (macOS / Linux / Windows)
npx github:sufarwee/prompt-distill

# Python uv / uvx (macOS / Linux / Windows)
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install

# Install persistently with uv tool
uv tool install git+https://github.com/sufarwee/prompt-distill && pdistill-install

# Install specific CLIs only
npx github:sufarwee/prompt-distill --only=claude,agy
npx github:sufarwee/prompt-distill --only=opencode,codex,qwen,dsh
```

---

## ChatGPT & Gemini Apps (macOS / Web)

Desktop & web chat apps don't read local `~/.pdistill` files directly. To use `/pdistill` inside **ChatGPT (macOS App / Web)** or **Gemini (macOS / Web)**:
1. Open [`APP_PROMPT.md`](APP_PROMPT.md) and copy the prompt block.
2. Paste it into **ChatGPT → Settings → Personalization → Custom Instructions** (or a Custom GPT / Project), or **Gemini → Gems → New Gem → Instructions**.
3. Type `/pdistill <your Thai or English prompt>` (or `/pdistill L0 <prompt>`) in any chat.

---

## Compression Levels (`L1` Default)

| Level | Mode | Behavior |
| :--- | :--- | :--- |
| **`L0`** | **Translate Only** | Accurate technical English translation without omitting any detail. |
| **`L1`** | **Light *(Default)*** | Crisp English with light compression; keeps paths, errors, and edge cases. |
| **`L2`** | **Medium** | Structured into 3–5 concise English bullet points. |
| **`L3`** | **Ultra** | Distilled into 1–3 ultra-compact imperative English lines. |

In-chat commands:
```text
/pdistill set L0|L1|L2|L3
/pdistill auto
/pdistill manual
/pdistill status
raw: <bypass pdistill for this message>
```

---

## How It Saves Tokens (Never Switches Your Model)

- **Claude Code (`/model opusplan`):** Your session stays on `opusplan` (Opus plans, Sonnet executes) so your Prompt Cache is never invalidated. `pdistill` only spawns **`haiku`** as an isolated sub-process (`claude -p --model haiku`) to translate and condense your Thai/non-English symptom description before the main model acts.
- **Antigravity (`agy`):** Uses **`flash-lite`** (with **`flash`** fallback) for sub-task distillation.
- **OpenCode / Codex / Qwen / DeepSeek Harness:** Uses lightweight `auto-lite` sub-task delegation.
- **Image & Clause Integrity:** Keeps `[Image #n]` and file paths bound to their exact step, and splits `,` / `.` clauses into numbered items.

---

## Customize or Edit the Skill Yourself

- **Global Settings (all CLIs):** Edit `~/.pdistill/config.json` (e.g., set `"level": "L0"` for translate-only or `"trigger_mode": "manual"`).
- **Claude Code:**
  - Skill: `~/.claude/skills/pdistill/SKILL.md`
  - Auto-rule: `~/.claude/CLAUDE.md`
- **Antigravity (`agy`):**
  - Skill: `~/.gemini/config/skills/pdistill/SKILL.md` (and `~/.agents/skills/pdistill/SKILL.md`)
  - Auto-rule: `~/.gemini/GEMINI.md`

---

## ภาษาไทย

> **ประหยัด Token โดยไม่เปลี่ยนโมเดลหลัก** — แปลและย่อ Prompt ภาษาไทย (หรือภาษาอื่น) ให้เป็นภาษาอังกฤษเชิงเทคนิคที่กระชับผ่าน Sub-process โมเดลเล็ก เช่น ใน Claude Code เมื่อใช้ `/model opusplan` (Opus คิด, Sonnet ทำ) ระบบจะ**ไม่สลับโมเดลหลัก** แต่เรียก **`haiku`** มาทำงานย่อยเพื่อแปลงและสรุปอาการ/รายละเอียดให้สั้นก่อนส่งต่อให้โมเดลหลักทำงาน ช่วยรักษา Prompt Cache และประหยัด Token

### คำสั่งติดตั้ง 1 บรรทัด (รองรับ Mac / Windows / Linux)

ติดตั้งได้ครบทั้ง **Claude Code**, **Antigravity (`agy`)**, **OpenCode**, **Codex CLI**, **Qwen CLI** และ **DeepSeek Harness (`dsh`)**:

#### macOS & Linux
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

#### Windows (PowerShell)
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

#### วิธีติดตั้งอื่นๆ (`npx` / `uv` / เลือกเฉพาะตัว)
```bash
# ผ่าน Node.js (Mac / Windows / Linux)
npx github:sufarwee/prompt-distill

# ผ่าน Python uvx (Mac / Windows / Linux)
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install

# ติดตั้งถาวรผ่าน uv tool
uv tool install git+https://github.com/sufarwee/prompt-distill && pdistill-install

# เลือกติดตั้งเฉพาะ CLI ที่ต้องการ
npx github:sufarwee/prompt-distill --only=claude,agy
npx github:sufarwee/prompt-distill --only=opencode,codex,qwen,dsh
```

### วิธีใช้ `/pdistill` บนแอป ChatGPT และ Gemini (macOS / Web)
1. เปิดไฟล์ [`APP_PROMPT.md`](APP_PROMPT.md) แล้วคัดลอกข้อความทั้งหมดในกล่อง
2. นำไปวางใน **ChatGPT (Mac App / Web) → Settings → Personalization → Custom Instructions** หรือใน **Gemini → Gems → New Gem → Instructions**
3. พิมพ์ `/pdistill <ข้อความ>` (หรือ `/pdistill L0 <ข้อความ>`) ในแชทได้เลย

### ระดับการบีบอัด (ค่าเริ่มต้น `L1`)

| ระดับ | โหมด | รายละเอียด |
| :--- | :--- | :--- |
| **`L0`** | **แปลอย่างเดียว** | แปลเป็นภาษาอังกฤษเชิงเทคนิคตรงตัว ไม่ตัดเนื้อหาหรือรายละเอียด |
| **`L1`** | **สั้นน้อย *(ค่าเริ่มต้น)*** | แปลเป็นอังกฤษและตัดคำฟุ่มเฟือย คงพาธไฟล์และเงื่อนไขครบ |
| **`L2`** | **สั้นกลาง** | สรุปเป็น Bullet ภาษาอังกฤษกระชับ 3–5 ข้อ |
| **`L3`** | **สั้นมาก** | บีบเหลือ 1–3 บรรทัด ประหยัด Token สูงสุด |

คำสั่งปรับค่าในแชท:
```text
/pdistill set L0|L1|L2|L3
/pdistill auto
/pdistill manual
/pdistill status
raw: <ส่งข้อความตรงโดยไม่ผ่าน pdistill>
```

### วิธีแก้ไขหรือปรับแต่ง Skill เอง (Claude Code & Antigravity)
- **ไฟล์ตั้งค่ากลาง (ใช้ร่วมกันทุก CLI):** `~/.pdistill/config.json` (เปลี่ยน `"level": "L0"` ถ้าต้องการแค่แปลอย่างเดียว หรือ `"trigger_mode": "manual"` เพื่อเรียกเฉพาะตอนพิมพ์ `/pdistill`)
- **Claude Code:** แก้ไขได้ที่ `~/.claude/skills/pdistill/SKILL.md` และ `~/.claude/CLAUDE.md`
- **Antigravity (`agy`):** แก้ไขได้ที่ `~/.gemini/config/skills/pdistill/SKILL.md` (และ `~/.agents/skills/pdistill/SKILL.md`) และ `~/.gemini/GEMINI.md`

---

**Author & Maintainer:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
