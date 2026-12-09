# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**ภาษา:** [EN](README.md) | **ไทย** | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **ประหยัด Token และงบ API สูงสุด — โดยยังคงความหมายเดิมครบ 100% และไม่สลับโมเดลหลัก**  
> ไม่ว่าคุณจะพิมพ์ด้วย **ภาษาท้องถิ่น** (ไทย, จีน, ญี่ปุ่น, เกาหลี, อาหรับ, รัสเซีย ฯลฯ) หรือ **ภาษาอังกฤษแนวเล่าเรื่อง** ที่ไม่ได้ระบุชื่อ class หรือไฟล์ชัดเจน `pdistill` จะช่วยย่อและจัดโครงสร้างให้เหลือเฉพาะสิ่งที่ AI Model ต้องรู้จริงๆ เลือกระดับได้เอง (`L0–L3`) พร้อมรักษา Prompt Cache 100%

- **ประหยัด ~40%–75% ขาเข้า & ~45%–65% ขาออก:** ตัดคำฟุ่มเฟือยโดยไม่ตัดความต้องการ เงื่อนไข พาธไฟล์ หรือ edge cases ทิ้ง *ตัวเลขขาเข้าเป็นค่าประมาณของข้อความ prompt เท่านั้น: โหมด auto ในแชต โมเดลหลักยังได้รับข้อความต้นฉบับและโหลด skill เพิ่ม*
- **Lite Sub-process รักษา Cache:** ไม่เคยสลับ `/model` — ส่งงานแปลให้ `haiku`, Gemini `flash-lite` ฟรี, `qwen-turbo` หรือ Local LLM แทน
- **รองรับครบ 11+ CLIs & ค่าย Cloud:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM

**ผู้พัฒนา:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

---

## ติดตั้ง

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*วาง → Enter → `y` → กด `1` → กด `1` → เสร็จ*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*วาง → Enter → กด `1` → กด `1` → เสร็จ*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*วาง → Enter → กด `1` → กด `1` → เสร็จ*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*วาง → Enter → กด `1` → กด `1` → เสร็จ*

```bash
# ตัวเลือกเพิ่มเติม
npx prompt-distill-skill --manual            # ทำงานเฉพาะตอนพิมพ์ /pdistill
npx prompt-distill-skill --output-translate  # เปิด Add-on แปลคำตอบกลับอัตโนมัติ
npx prompt-distill-skill --provider=agy      # ใช้ Gemini flash-lite ฟรีผ่าน agy CLI
npx prompt-distill-skill --installed-only    # ติดตั้งเฉพาะ CLI/แอปที่ตรวจพบบนเครื่อง
npx prompt-distill-skill --doctor            # ตรวจเช็กการติดตั้ง, สิทธิ์ไฟล์ และสกิลชนกัน
npx prompt-distill-skill --uninstall [--purge] # ถอนสกิลและกฎออกอย่างสะอาด
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi
```

---

## สถาปัตยกรรมและตัวอย่างการทำงาน

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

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

## ตัวอย่างการใช้งานจริง (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## ติดตั้งแล้วได้อะไรบ้าง?

- **ไฟล์ตั้งค่ากลาง:** `~/.pdistill/config.json` (ใช้ร่วมกันทุก CLI; ค่าเริ่มต้น `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`)
- **ติดตั้ง Skill (`SKILL.md` + `distill.py`) ให้ครบ:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI และ Trae
- **ระบบเก็บสถิติและประวัติ:** บันทึกยอดประหยัดสะสม, **รายวัน (7 วัน), รายสัปดาห์ (4 สัปดาห์) และรายเดือน (6 เดือน)** ใน `~/.pdistill/stats.json` และ `~/.pdistill/history.jsonl`

---

## ฟีเจอร์หลัก & Add-on เสริม (Extra Settings)

### 1. ฟีเจอร์หลัก: บีบอัดคำสั่งขาเข้า (ทุกภาษา → อังกฤษเชิงเทคนิค)
- ภาษาที่ไม่ใช่อังกฤษกิน Token มากกว่า 2–3 เท่า `pdistill` แปลและย่อให้กระชับผ่าน sub-process แยกโดยไม่สลับ `/model` รักษา Prompt Cache 100%

### 2. Add-on 1: จัดการ Output ด้วยตัวเอง (`output_translate` & `output_level`)
- **ช่วยเรื่องอะไร?** ปกติ **Output Token ของโมเดลหลัก (Opus / Sonnet / GPT-4o / Qwen-Max) แพงกว่า Input Token ถึง 3–5 เท่า** และการให้มันตอบเป็นภาษาไทย/จีน/ญี่ปุ่นโดยตรงจะกิน Output Token มากกว่าภาษาอังกฤษ 2–3 เท่า
- **เมื่อปิด (`output_translate: false`, ค่าเริ่มต้น):** โมเดลหลัก **ตอบเป็นภาษาที่ผู้ใช้พิมพ์เข้ามาโดยตรง** รวดเร็วที่สุด ไม่มีดีเลย์เพิ่ม
- **เมื่อเปิด (`/pdistill output on`):** โมเดลหลักตอบเป็นภาษาอังกฤษทั้งหมด (ประหยัด Output Token ของโมเดลแพงลง **~45%–65%**) แล้วให้โมเดลเล็กสุด **แปลตรงตัวไม่สรุป** กลับเป็นภาษาไทย (คงโค้ดและพาธไฟล์ครบถ้วน)
- **คุมความยาว Output แยกจาก Input ได้อิสระ (`/pdistill output level L0|L1|L2|L3`):** เช่น ส่ง Input แบบ `L3` (สั้นสุด) แต่ตั้ง Output เป็น `L1` หรือ `L0` (อธิบายละเอียด) ได้ทันที โดยเลือกโมเดลแปลครั้งเดียวใช้ได้ทั้งขาเข้าและขาออก

| โหมด | Output ของโมเดลหลัก | การแปลของ Lite Model | ผลต่อค่าใช้จ่าย / โควตา | เหมาะกับ |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(ค่าเริ่มต้น)* | ~600 Thai tokens (เรตแพง 100%) | 0 tokens | ค่าใช้จ่ายปกติ, เร็วที่สุด | คำตอบสั้นๆ ทั่วไป |
| **`output_translate: true`** *(Add-on)* | ~250 EN tokens (**ลด output โมเดลแพง ~58%**) | ~250 in + ~600 out (ถูกกว่า 10–30 เท่า หรือ **ฟรีผ่าน `agy`**) | **ประหยัดค่าใช้จ่ายจริง ~40–58%** (+1–2 วินาที) | คำตอบยาวๆ, ประหยัดงบ Opus/Sonnet |

### 3. Add-on 2: ใช้ Lite Model จากภายนอก / ข้ามยี่ห้อ (`provider`)

| ค่ายผู้ให้บริการ | ค่า `provider` | โมเดลเริ่มต้น | API Key / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | ฟรีผ่าน `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` ถ้ามี) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | ไม่ต้องใช้ Key (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope CN/Intl)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

> **ความปลอดภัยของ API Key:**  
> `pdistill` ไม่เก็บ API Key ลงใน `~/.pdistill/config.json` หรือ `history.jsonl` (ตัด/ซ่อน key อัตโนมัติ และล็อกโฟลเดอร์ `~/.pdistill` เป็น `chmod 700`) แนะนำให้ใส่ผ่าน Environment Variable (`export GEMINI_API_KEY="..."` ใน `~/.zshrc` พร้อม `chmod 600`), ตั้งวงเงินจำกัด (Spending Cap) บน Dashboard ค่ายนั้นๆ หรือเลือกแบบ **ไม่ต้องใช้ API Key เลย** (`--provider=agy` หรือ `--provider=local` ผ่าน Ollama)

---

## ระดับการบีบอัด (`L1` ค่าเริ่มต้น — คงความหมายเดิม 100%)

| ระดับ | โหมด | รายละเอียด |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | แปลเป็นอังกฤษเชิงเทคนิคตรงตัว ไม่ตัดรายละเอียดใดๆ |
| **`L1`** | **Balanced *(ค่าเริ่มต้น)*** | แปลและตัดคำฟุ่มเฟือย คงพาธไฟล์, error และเงื่อนไขครบ |
| **`L2`** | **Key Bullets** | จัดโครงสร้างเป็น Bullet 3–5 ข้อ ครบทุกความต้องการ |
| **`L3`** | **Ultra Short** | บีบเหลือ 1–3 บรรทัด (ความยาวคำตอบตั้งแยกด้วย `output_level`) |

## คำสั่งใช้งานหลัก & สถิติใน Terminal

```text
/pdistill <ข้อความ>                  # สั่งย่อทันที
/pdistill set L0|L1|L2|L3            # ตั้งค่าระดับความสั้นของ Input
/pdistill target en|same             # en = แปล EN + ย่อ | same = ย่อในภาษาเดิม
/pdistill output on|off              # เปิด/ปิด Add-on แปลคำตอบกลับ (แปลอย่างเดียว ไม่สรุป)
/pdistill output level L0|L1|L2|L3   # ตั้งระดับความสั้น-ยาวของ Output แยกอิสระจาก Input
/pdistill output lang th|zh|auto     # ตั้งภาษาปลายทางสำหรับ Add-on แปลคำตอบ
/pdistill provider <name>            # เลือกค่าย Cloud / Local LLM สำหรับงานแปล
/pdistill auto | manual              # สลับโหมดอัตโนมัติ / เรียกเอง
/pdistill stats | log                # ดูสถิติรายวัน-รายสัปดาห์-รายเดือน หรือประวัติล่าสุด
raw: <ข้อความ>                       # ข้าม pdistill เฉพาะข้อความนี้
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # สรุปรวม + วันต่อวัน + สัปดาห์ + เดือน
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # ดูเฉพาะรายวัน (หรือ weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # ประวัติ 10 รายการล่าสุด
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # แสดง 1 บรรทัดสำหรับ Status Bar
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<ข้อความ>" # ดู meta prompt ก่อนส่งจริง
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # อัปเดตเวอร์ชันใหม่ (คง config & stats เดิม)
```

### แอป Desktop & Web (Gemini Web/App, Claude App & ChatGPT) + อัปเดต & ถอนการติดตั้ง

> [!NOTE]
> **Gemini บนเว็บ & Gemini App for Mac ([`gemini.google.com`](https://gemini.google.com/)):**  
> ตอนนี้ Gemini รองรับสกิลแบบ `SKILL.md` และคำสั่ง `/` แล้ว — เปิด **[Gemini](https://gemini.google.com/) → Customize (หรือ More) → Skills → Upload** แล้วเลือกไฟล์ [`skills/pdistill/SKILL.md`](skills/pdistill/SKILL.md) (หรือบีบอัดโฟลเดอร์ `skills/pdistill/` เป็น `.zip`) กด **Create** ก็พิมพ์ `/pdistill` ได้ทั้งบนเว็บและ Gemini App for Mac *(หรือวาง [`APP_PROMPT.md`](APP_PROMPT.md) ใน Gems / Saved Info — บนเว็บจะทำงานผ่านคำสั่งใน `SKILL.md` โดยตรง ไม่ได้รัน `distill.py` ในเครื่อง)*

> [!NOTE]
> **Claude Desktop App ([`claude.ai`](https://claude.ai/)):**  
> - **แท็บ Code (`</>`):** อ่าน `~/.claude/skills/pdistill` และ `~/.claude/CLAUDE.md` อัตโนมัติ **ต้องใช้แพ็กเกจ Pro / Max ขึ้นไป** (บัญชี Free จะขึ้นปุ่ม upgrade)  
> - **แท็บ Chat ปกติ (Free / Pro / Max):** ไม่อ่านไฟล์ใน `~/.claude/skills/` ต้องเพิ่มสกิลผ่าน **[Claude → Settings → Capabilities → Skills](https://claude.ai/settings/capabilities)**, วาง [`APP_PROMPT.md`](APP_PROMPT.md) ใน Custom Instructions / Projects หรือรัน `claude` CLI ใน Terminal แทน

*(การอัปเดตจะไม่เขียนทับ `~/.pdistill/config.json` และไม่ลบสถิติเดิมของคุณครับ)*

| วิธี | ติดตั้ง (Install) | อัปเดต (Update) | ถอนการติดตั้ง (Uninstall) |
| :--- | :--- | :--- | :--- |
| **คำสั่งในตัว** | *(วิธีใดก็ได้)* | `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` | รันคำสั่งลบไฟล์ด้านล่าง |
| **npm (`npx`)** | `npx prompt-distill-skill` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| **Python (`uvx`)** | `uvx --from prompt-distill pdistill-install` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| **Python (`pip`)** | `pip install prompt-distill && pdistill-install` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| **curl / PowerShell** | `curl ... \| bash` / `irm ... \| iex` | รันคำสั่ง `curl` / `irm` เดิมซ้ำ | รันคำสั่งลบไฟล์ด้านล่าง |

- **ChatGPT / Gemini:** ก๊อปปี้คำสั่งจาก [`APP_PROMPT.md`](APP_PROMPT.md) ไปวางใน Custom Instructions หรือ Gem แล้วพิมพ์ `/pdistill <ข้อความ>`
- **แนะนำ** (ลบกฎ auto ออกด้วย ต้องมี Node.js): `npx prompt-distill-skill --uninstall --purge`
- **ถอนการติดตั้ง (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
