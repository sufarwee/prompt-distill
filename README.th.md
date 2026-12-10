# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**ภาษา:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | **ไทย** | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **พิมพ์ prompt ด้วยภาษาของคุณเอง โมเดลหลักได้รับสเปกภาษาอังกฤษแบบสั้น**

`pdistill` ใช้โมเดลเล็กทำงานอยู่ด้านข้าง เพื่อแปลง prompt ภาษาไทย จีน ญี่ปุ่น อาหรับ รัสเซีย หรือภาษาอังกฤษที่เยิ่นเย้อ ให้เป็นสเปกเชิงเทคนิคที่มีโครงสร้าง

- **ตัดคำฟุ่มเฟือย:** คำทักทาย คำสุภาพ และคำซ้ำถูกตัดออก (ตั้งแต่ระดับ `L1` ขึ้นไป) ส่วนความต้องการ พาธไฟล์ และรายละเอียด error ยังอยู่ครบ
- **คุม token ได้:** ตั้งระดับข้อความขาเข้าและคำตอบแยกกัน prompt ที่สั้นมากอาจยาวขึ้น *ในโหมด auto ของแชต โมเดลหลักยังได้รับข้อความต้นฉบับของคุณและโหลด skill ด้วย*
- **ไม่สลับโมเดล:** ไม่รัน `/model` เลย prompt cache ของคุณจึงยังอยู่
- **ใช้งานได้กับ:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi และ Trae

**ผู้พัฒนา:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **สัญญาอนุญาต:** Apache-2.0

---

## ติดตั้งด่วน

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*วาง → Enter → `y` → `1` → `1` → เสร็จ*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*วาง → Enter → `1` → `1` → เสร็จ*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*วาง → Enter → `1` → `1` → เสร็จ*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*วาง → Enter → `1` → `1` → เสร็จ*

### ตัวเลือกการติดตั้ง
```bash
npx prompt-distill-skill --manual                                            # ทำงานเฉพาะเมื่อพิมพ์ /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: เปิดการแปลคำตอบแบบกำหนดเอง
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # ติดตั้งเฉพาะ CLI/แอปที่ตรวจพบ
npx prompt-distill-skill --doctor                                            # ตรวจการติดตั้ง สิทธิ์ไฟล์ และการชนกัน
npx prompt-distill-skill --uninstall [--purge]                               # ถอน skill และกฎ auto อย่างสะอาด
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # เฉพาะ CLI ที่ระบุ
```

---

## สถานะการทดสอบและขอความช่วยเหลือ

ผู้เขียนมีเครื่องมือเหล่านี้ไม่ครบ ขอให้เพื่อนๆ ช่วยทดสอบตัวที่เหลือ แล้วส่งผลกลับมาเพื่อพัฒนา pdistill ต่อ

| สถานะ | เครื่องมือ |
|---|---|
| ทดสอบแล้วกับคำสั่งชุด 1.14 (`/pdistill status`, stats, tools) | Claude Code, OpenCode, Antigravity (`agy`), Codex CLI (`codex exec`) |
| เคยใช้ได้ในเวอร์ชันก่อน (ดูภาพด้านบน) แต่ยังไม่ได้ทดสอบคำสั่งใหม่ซ้ำ | Gemini CLI, แอป Codex, JCode, DeepSeek Harness |
| ยังไม่เคยทดสอบ (ไม่มีโปรแกรมหรือบัญชี) | Qwen CLI, `dsh`, GLM CLI, Kimi CLI, Trae |

**วิธีช่วย:** ติดตั้ง เปิด session ใหม่ แล้วรัน `/pdistill status`, `/pdistill help` และส่งพรอมต์ภาษาที่ไม่ใช่อังกฤษหนึ่งข้อความ จากนั้นเปิด issue ที่ https://github.com/sufarwee/prompt-distill/issues พร้อมบอก: ชื่อและเวอร์ชันเครื่องมือ, ระบบปฏิบัติการ, Terminal (iTerm2, Ghostty, WezTerm, Terminal.app, Windows Terminal), สิ่งที่พิมพ์, สิ่งที่เห็น (วางข้อความหรือภาพ) และสิ่งที่คาดหวัง จุดที่อยากให้สังเกต: ตาราง status ไม่ขึ้น, มีหน้าต่างขอสิทธิ์, หรือแท็บ "tools" ระบุชื่อ CLI ผิด

## สถาปัตยกรรมและขั้นตอนการทำงาน

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## ภาพหน้าจอ

<table>
<tr>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/claude-code.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/claude-code.webp" alt="/pdistill in Claude Code" width="100%"></a><br><sub>Claude Code</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/antigravity-cli.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/antigravity-cli.webp" alt="/pdistill in Antigravity CLI" width="100%"></a><br><sub>Antigravity CLI</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/antigravity-app.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/antigravity-app.webp" alt="/pdistill in Antigravity app" width="100%"></a><br><sub>Antigravity app</sub></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/gemini-cli.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/gemini-cli.webp" alt="/pdistill in Gemini CLI" width="100%"></a><br><sub>Gemini CLI</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/codex-app.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/codex-app.webp" alt="/pdistill in Codex (ChatGPT app)" width="100%"></a><br><sub>Codex (ChatGPT app)</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/opencode-cli.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/opencode-cli.webp" alt="/pdistill in OpenCode CLI" width="100%"></a><br><sub>OpenCode CLI</sub></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/opencode-app.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/opencode-app.webp" alt="/pdistill in OpenCode app" width="100%"></a><br><sub>OpenCode app</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/jcode.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/jcode.webp" alt="/pdistill in JCode" width="100%"></a><br><sub>JCode</sub></td>
<td width="33%" align="center" valign="top"><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/deepseek-harness.webp"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/shots/deepseek-harness.webp" alt="/pdistill in DeepSeek Harness" width="100%"></a><br><sub>DeepSeek Harness</sub></td>
</tr>
</table>

## ตัวอย่างหน้าจอการทำงาน (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & `-s` stats)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## สิ่งที่ถูกติดตั้ง

- **ไฟล์ตั้งค่า:** `~/.pdistill/config.json` ใช้ร่วมกันทุก CLI ค่าเริ่มต้น: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`
- **กฎ auto:** เพิ่มครั้งเดียวลงใน `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` และ `QWEN.md`
- **สถิติ:** `~/.pdistill/stats.json` และ `history.jsonl`
- **Skill** (`SKILL.md` + `distill.py`):

| เครื่องมือ | โฟลเดอร์ skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (และโฟลเดอร์ข้อมูลของแอป ถ้าติดตั้งไว้) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## หลักการทำงาน

### การย่อข้อความขาเข้า

ข้อความภาษาไทยและ CJK อาจใช้ token มากกว่าภาษาอังกฤษ 2–3× `pdistill` แปลและย่อข้อความด้วยโมเดลเล็กในโปรเซสแยก:

| คุณใช้ | โมเดลเล็ก |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low` และสำรองด้วย `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` หรือผู้ให้บริการ cloud ของคุณ |

หากต้องการประหยัดโควตา Haiku ให้เลือก Gemini 4 Hydrogen ผ่าน `agy` CLI ตอนติดตั้งครั้งแรก ด้วย `--provider=agy` หรือด้วย `/pdistill provider agy`

ทุกครั้งที่รันจะแสดงยอดที่ประหยัดได้:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

การอ้างอิงรูปภาพและพาธไฟล์จะอยู่กับขั้นตอนของมัน และคำขอที่มีหลายเรื่องจะถูกแยกเป็นงานที่มีหมายเลข

### การแปลคำตอบ (ตัวเลือกเสริม)

output token ของโมเดลเรือธงแพงกว่า input token 3–5× เปิดฟีเจอร์นี้ด้วย `/pdistill output on`: โมเดลหลักตอบเป็นภาษาอังกฤษ จากนั้นโมเดลเล็กแปลคำตอบทั้งหมดเป็นภาษาของคุณโดยไม่สรุป

เมื่อปิดอยู่ (ค่าเริ่มต้น) โมเดลหลักจะตอบเป็นภาษาของคุณ และ `pdistill` ไม่ยุ่งกับ output

ความยาวคำตอบตั้งแยกจากระดับของข้อความขาเข้า: `/pdistill output level L0|L1|L2|L3`

**วัดจริง:** รายงาน bug ข้อความเดียวกันบน Claude Sonnet 5.5 ภาษาไทยใช้ 98 token ภาษาอังกฤษ 42 token (บน Gemini Flash 33 และ 30) วัดเมื่อธันวาคม 2026 การแปลคำตอบจะประหยัดเงินหรือไม่ขึ้นกับโมเดลและความยาวคำตอบ เพราะขั้นตอนแปลก็ใช้ token

**เบนช์มาร์กเบื้องต้น (ตัวอย่างเล็ก):** คำตอบภาษาอังกฤษใช้ output token ของโมเดลหลักน้อยกว่าคำตอบภาษาไทย 24–50% แต่การแปลกลับเป็นไทยจะคุ้มก็ต่อเมื่อโมเดลเล็กถูกกว่าโมเดลหลักมาก แนะนำให้ปิดไว้ก่อนจนกว่าจะวัดผลกับการใช้งานของคุณเอง ดูตารางและข้อจำกัดที่ [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### ผู้ให้บริการอื่น

`distill.py` ไม่ต้องใช้ Python package ใดๆ เลือกผู้ให้บริการด้วย `/pdistill provider <name>`:

| ผู้ให้บริการ | ค่า `provider` | โมเดลเล็กเริ่มต้น | การยืนยันตัวตน / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` หรือ `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` หรือ `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` ไม่บังคับ) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | ไม่ต้องใช้ (`LOCAL_LLM_BASE` ไม่บังคับ) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

ตัวอย่างบน Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API key:** ส่งผ่าน environment variable `pdistill` ไม่เขียน key ลงในไฟล์ตั้งค่า และปิดบังข้อมูลลับในประวัติ หากไม่ต้องการใช้ key เลย ให้ใช้ `--provider=agy` หรือ `--provider=local`

---

## Word-trigger: งานไฟล์และงานเว็บที่ไม่เสียโทเค็น

ใส่คำ trigger (ค่าเริ่มต้น `in folder` หรือ `ในโฟลเดอร์`) ในพรอมต์ แล้ว hook จะตอบให้ **โดยไม่เรียกโมเดลหลัก** ไม่เสียโทเค็นของโมเดลหลัก และ prompt cache 5 นาที / 1 ชั่วโมงไม่ถูกแตะ ต้องเปิด hook ก่อน (`/pdistill hook on`) พิมพ์ `raw:` นำหน้าเพื่อข้าม จัดการคำด้วย `/pdistill trigger list|add <คำ>|rm <คำ>` ตอนติดตั้งมีคำถามให้เลือกเปิดหรือปิด

**ไม่เสียโทเค็นเลย (Python ล้วน ใช้ได้ทุก provider อ่านอย่างเดียว ยกเว้น zip/unzip):**

| พิมพ์ | ผลลัพธ์ |
|---|---|
| `find file notes in folder` | ไฟล์ที่ชื่อมีคำว่า `notes` |
| `find class LoginForm in folder` | ที่ประกาศ `class` / `interface` / `struct` |
| `หาคำว่า ส่งฟอร์ม ในโฟลเดอร์นี้อยู่ไฟล์ไหน` หรือ `"ส่งฟอร์ม" in folder` | ทุกบรรทัดที่มีคำนั้น พร้อม path และเลขบรรทัด |
| `find css class btn-primary in folder` | ที่กำหนด `.btn-primary` (css/scss/less) และที่ใช้งาน |
| `find div class card in folder` | `<div class="card">` (tag อื่นได้ เช่น span, a, button, li, h1) |
| `find id top in folder` | `id="top"` และ `#top {` |
| `find component Navbar in folder` | ที่ประกาศ และที่ใช้ `<Navbar` |
| `find function submitForm in folder` | ที่ประกาศ `function` / `def` / arrow function |
| `find api /api/users in folder` | ที่มี route หรือ URL นั้น |
| `find env DATABASE_URL in folder` | `.env` และโค้ดที่อ่านค่านี้ |
| `who imports Navbar in folder` | บรรทัด `import` / `require` / `from` |
| `find event click in folder` | `onClick=`, `addEventListener('click'`, `@click` |
| `img without alt in folder` | `<img>` ที่ไม่มี `alt` |
| `find meta description in folder` | `<meta name="description">` |
| `find package axios in folder` | `package.json`, `pyproject.toml`, `requirements.txt` ... |
| `list todo in folder` | บรรทัด `TODO` / `FIXME` |
| `list files in folder` | โครงสร้างไฟล์ลึก 3 ระดับ |
| `recent files in folder` / `largest files in folder` | 20 ไฟล์ล่าสุด / ใหญ่สุด |
| `how many files in folder` | จำนวนไฟล์ และ 10 นามสกุลที่พบมากสุด |
| `files older than 30 days in folder` | รายงานเท่านั้น **คุณ** เป็นคนตัดสินใจลบเอง |
| `all .css in folder` | ทุกไฟล์ที่มีนามสกุลนั้น |
| `zip src in folder` / `unzip src.zip in folder` | สร้าง `.zip` ใหม่ / โฟลเดอร์ใหม่ ไม่ทับของเดิม ข้าม `.git`, `node_modules` |
| `/pdistill status`, `stats`, `help`, `commands`, `log` | แสดงหน้าจอจาก hook |

งานอื่นที่มีคำ trigger (เช่น "รูปไหนใส่หมวกแดง ในโฟลเดอร์") จะส่งให้โมเดลเล็กสุดแบบอ่านอย่างเดียว: Haiku บน Claude Code, `gpt-5.6-luna` บน Codex (โมเดลของบัญชีฟรี เปลี่ยนได้ที่ `word_trigger_model`) ส่วน `agy` ยังใช้ไม่ได้ เพราะโหมดไม่โต้ตอบปฏิเสธคำสั่ง shell ถ้าโมเดลเล็กล้มเหลว พรอมต์จะไปถึงโมเดลหลักตามปกติ จึงไม่มีอะไรหาย

ข้อจำกัด: ใช้ regex ทีละบรรทัด จึงไม่เจอ tag ที่ขึ้นหลายบรรทัด และ class ที่สร้างในโค้ด (`"btn-" + type`) ผลลัพธ์จำกัด 50 บรรทัด ข้ามไฟล์ใหญ่กว่า 2 MB และไฟล์ที่ไม่ใช่ข้อความ ไม่ลบหรือย้ายไฟล์ใดๆ

**เพิ่มงานใหม่** (ดู `CONTRIBUTING.md`): เขียน `fn(m, text, cwd) -> str` ใน `skills/pdistill/scripts/distill.py` แล้วเพิ่มแถว `(regex, fn)` ใน `CHORES`

## วิธีใช้

### ระดับการย่อ (ค่าเริ่มต้น `L1`)
| ระดับ | โหมด | การทำงาน |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | แปลเป็นภาษาอังกฤษเชิงเทคนิคอย่างแม่นยำ ไม่ตัดรายละเอียดใดๆ |
| **`L1`** | **Balanced *(ค่าเริ่มต้น)*** | ภาษาอังกฤษกระชับ ย่อเบาๆ เก็บพาธ error และ edge case ทั้งหมด |
| **`L2`** | **Key Bullets** | จัดเป็น bullet ภาษาอังกฤษสั้นๆ 3–5 ข้อ โดยเก็บความต้องการครบทุกข้อ |
| **`L3`** | **Ultra Short** | กลั่นเหลือ 1–3 บรรทัดแบบกระชับสุด (ความยาวคำตอบตั้งแยกด้วย `output_level`) |

### คำสั่งในแชตและ CLI
```text
/pdistill <prompt>             # รันทันที (ใช้ได้ทั้งโหมด auto และ manual)
/pdistill L0|L2|L3 <prompt>    # เปลี่ยนระดับการย่อเฉพาะ prompt นี้
/pdistill set L0|L1|L2|L3      # ตั้งระดับเริ่มต้นใน ~/.pdistill/config.json
/pdistill target en|same       # en = แปลเป็น EN + ย่อ (ค่าเริ่มต้น) | same = ย่ออย่างเดียว
/pdistill output on|off        # เปิด/ปิด add-on แปลคำตอบ
/pdistill show on|off          # แสดงข้อความอังกฤษของพรอมต์ เพื่อตรวจแปลหรือเรียนภาษา (ปิดเป็นค่าเริ่มต้น) Claude Code: hook แสดงจากโมเดลเล็ก ไม่เสียเพิ่ม CLI อื่น: โมเดลหลักพิมพ์ จึงเสียโทเค็น output เพิ่ม ตามราคา output ของแต่ละโมเดล (ต่างกันตามยี่ห้อ)
/pdistill trigger list|add|rm  # คำ trigger: list | add <คำ> | rm <คำ> (งานไฟล์และงานเว็บที่ไม่เสียโทเค็น ดูหัวข้อ Word-trigger)
/pdistill output level L0|L1|L2|L3  # ตั้งความละเอียดของคำตอบแยกจากระดับขาเข้า
/pdistill output lang <code>   # ตั้งภาษาปลายทางของการแปลคำตอบ (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # ตั้งผู้ให้บริการเบื้องหลัง (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # สลับระหว่างโหมดทำงานอัตโนมัติ กับเฉพาะ /pdistill
/pdistill log                  # ประวัติการกลั่นล่าสุด
/pdistill stats daily|weekly|monthly  # ยอดประหยัดรายวัน / สัปดาห์ / เดือน
/pdistill status               # ตั้งค่า: provider, โมเดลเล็ก, แถบสถานะ, hook
/pdistill usage                # token ที่ประหยัด วันนี้ / เมื่อวาน / สัปดาห์ / เดือน / 7 วันล่าสุด
/pdistill stats                # กิจกรรม: สตรีก, วันที่ใช้มากสุด
/pdistill config               # ระดับ, ภาษา, การแปลผลลัพธ์
/pdistill tools                # token ที่ประหยัดแยกตามเครื่องมือ (Claude Code, agy ...)
/pdistill stats today|yesterday  # token ที่ประหยัดวันนี้ / เมื่อวาน
/pdistill help                 # รายการคำสั่งทั้งหมด
/pdistill reset               # ล้างสถิติและประวัติ (สำรองไว้ให้)
/pdistill statusline on|off   # แสดงหรือซ่อนแถบสถานะใน Claude Code, agy, Qwen CLI
/pdistill hook on|off         # ย่อและนับทุกพรอมต์ที่ไม่ใช่ภาษาอังกฤษโดยอัตโนมัติ (เฉพาะ Claude Code; เปิดเซสชันใหม่)
raw: <prompt>                  # ข้าม pdistill เฉพาะข้อความเดียว
```

โครงสร้างการทำงานสำหรับนักพัฒนา: [readflows.md](readflows.md) (hook, ช่องทางส่งข้อความ, บทเรียนเรื่อง sandbox)

สถิติ, add-on แปลคำตอบ และประวัติใน terminal (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # ภาพรวม + แยกรายวัน / สัปดาห์ / เดือน
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # เฉพาะรายวัน (หรือ: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # ประวัติล่าสุด (10 รายการ)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # status bar 1 บรรทัด (พร้อมยอดประหยัดวันนี้)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # เปิด add-on แปลคำตอบ
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # ดู meta prompt โดยไม่เรียก LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # อัปเดต skill อัตโนมัติ (คง config และสถิติ)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # ตรวจหาเวอร์ชันใหม่
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # วิธีใช้
```

| ที่ดูสถิติ | CLI |
|---|---|
| แถบสถานะ (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| บรรทัดท้ายของแต่ละคำตอบ หรือ `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, อื่นๆ (ไม่รองรับ status line แบบกำหนดเอง) |


### แอป Desktop และ Web

แอปเหล่านี้ทำงานตามคำสั่งในข้อความเท่านั้น ไม่ได้รัน `distill.py` Gemini และ ChatGPT แบบแชตไม่มีคำสั่ง `/pdistill` ให้พิมพ์สั่งเป็นข้อความธรรมดา

- **ChatGPT:** วาง [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) ใน Settings → Personalization → Custom Instructions
- **Gemini (เว็บและแอป Mac):** ที่ [gemini.google.com](https://gemini.google.com/) ไปที่ Customize (หรือ More) → Skills → Upload แล้วเลือก [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md) หรือวาง `APP_PROMPT.md` ลงใน Gem ใหม่
- **แอป Claude แท็บ Chat:** อัปโหลด `SKILL.md` ที่ [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities) หรือวาง `APP_PROMPT.md` ลงใน Project
- **แอป Claude แท็บ Code** (แพ็กเกจแบบชำระเงิน): ใช้ skill ที่ติดตั้งไว้โดยอัตโนมัติ

### อัปเดตและถอนการติดตั้ง

การอัปเดตคง config และสถิติของคุณไว้

| ติดตั้งด้วย | อัปเดต | ถอนการติดตั้ง |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | รันคำสั่งติดตั้งอีกครั้ง | `npx prompt-distill-skill --uninstall --purge` (ต้องมี Node.js) |

คุณอัปเดตจากการติดตั้งแบบใดก็ได้ด้วย `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code)

หากไม่มี Node.js ให้ลบไฟล์ด้วยตนเอง แล้วลบบล็อก `PDISTILL_AUTO_RULE` ออกจาก `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` หรือ `QWEN.md`

ลบไฟล์ skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
ลบไฟล์ skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**ผู้พัฒนาและผู้ดูแล:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
