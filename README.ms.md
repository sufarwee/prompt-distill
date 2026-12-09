# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Bahasa:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | **Melayu** | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Penjimatan Token & Bajet Maksimum — Tanpa Menukar Model Utama atau Kehilangan Maksud Asal.**  
> Sama ada anda menulis dalam **bahasa tempatan** (Melayu, Thai, Cina, Arab, Rusia, dll.) atau **bahasa Inggeris berbentuk penceritaan** tanpa nama kelas atau fail yang tepat, `pdistill` meringkaskan arahan anda menjadi **spesifikasi teknikal yang padat** (`L0–L3`), **100% maksud asal dikekalkan**, dan Prompt Cache kekal utuh.

- **Jimat ~40%–75% Input & ~45%–65% Output:** Membuang kata-kata tidak perlu sambil mengekalkan setiap syarat, laluan fail, dan kes pinggir. *Angka input ialah anggaran untuk teks prompt sahaja: dalam mod auto, model utama masih menerima mesej asal dan memuatkan skill.*
- **Sub-proses Ringan Selamat-Cache:** Tidak pernah menukar `/model` — menggunakan `haiku`, Gemini `flash-lite` percuma, `qwen-turbo`, atau Local LLM.
- **11+ CLI & Awan:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Pengarang:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repositori:** https://github.com/sufarwee/prompt-distill • **Lesen:** Apache-2.0

---

## Pemasangan Pantas (3 Cara Utama + 1 Cara Alternatif)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Tampal → Enter → `y` → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Tampal → Enter → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Tampal → Enter → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Tampal → Enter → Tekan `1` → Tekan `1` → Selesai*

```bash
# Pilihan Tambahan
npx prompt-distill-skill --manual            # Mod manual: hanya bila taip /pdistill
npx prompt-distill-skill --output-translate  # Aktifkan Add-on terjemahan output
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Guna Gemini flash-lite percuma melalui agy CLI
```

---

## Seni Bina & Contoh Sebenar

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## Screenshots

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

## Pratonton (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Apa Yang Anda Dapat Selepas Pemasangan

- **Konfigurasi Pusat:** `~/.pdistill/config.json` (dikongsi merentas semua CLI; lalai `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Kemahiran (`SKILL.md` + `distill.py`):** Dipasang untuk Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI, dan Trae.
- **Statistik & Log Sejarah:** Menjejak penjimatan token terkumpul, **harian (7 hari), mingguan (4 minggu), dan bulanan (6 bulan)** dalam `~/.pdistill/stats.json` dan `~/.pdistill/history.jsonl`.

---

## Ciri Teras & Add-on (Extra Settings)

### 1. Ciri Teras: Penyulingan Input (Sebarang Bahasa → Inggeris Teknikal)
- Bahasa bukan Inggeris menggunakan 2–3× lebih banyak token. `pdistill` menterjemah dan memadatkan input melalui sub-proses ringan tanpa menukar `/model`, mengekalkan Prompt Cache 100%.

### 2. Add-on 1: Kawalan Output (`output_translate` & `output_level`)
- **Mengapa Penting?** Token Output pada model utama (Opus / Sonnet / GPT-4o / Qwen-Max) berharga **3–5× lebih mahal** daripada Input, dan membalas terus dalam bahasa tempatan membakar **2–3× lebih banyak token**.
- **Bila Ditutup (`output_translate: false`, Lalai):** Model utama membalas terus dalam **bahasa asal anda** tanpa kelewatan tambahan.
- **Bila Dibuka (`/pdistill output on`):** Model utama membalas dalam bahasa Inggeris ringkas (jimat **~45%–65%** kos output), dan model ringan menterjemahnya **secara literal tanpa meringkaskan** (kod dan laluan fail kekal utuh).
- **Kawalan Panjang Output Bebas (`/pdistill output level L0|L1|L2|L3`):** Contohnya hantar input `L3` (sangat pendek) tetapi minta output `L0/L1` (terperinci).

| Mod | Output Model Utama | Terjemahan Model Ringan | Kesan Kos / Kuota | Sesuai Untuk |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Lalai)* | ~600 token tempatan (100% kadar mahal) | 0 | Kos biasa, paling pantas | Jawapan ringkas |
| **`output_translate: true`** *(Add-on)* | ~250 token EN (**-58% output utama**) | ~250 masuk + ~600 keluar (10–30× lebih murah, **`agy` percuma**) | **Jimat sebenar ~40–58%** (+1–2s) | Penjelasan panjang, jimat bajet API |

### 3. Add-on 2: Penghalaan Model Ringan Luaran & Awan (`provider`)

| Penyedia | Nilai `provider` | Model Ringan Lalai | Kunci API / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Percuma melalui `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Tiada kunci (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Tahap Pemampatan (`L1` Lalai — 100% Maksud Asal Kekal)

| Tahap | Mod | Kelakuan |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Terjemahan Inggeris teknikal penuh tanpa membuang sebarang butiran |
| **`L1`** | **Balanced *(Lalai)*** | Inggeris padat; kekalkan semua laluan fail, ralat, dan kes pinggir |
| **`L2`** | **Key Bullets** | Disusun kepada 3–5 poin utama dengan semua syarat dikekalkan |
| **`L3`** | **Ultra Short** | Dipadatkan kepada 1–3 baris (panjang jawapan ditetapkan berasingan melalui `output_level`) |

## Arahan Utama & Statistik Terminal

```text
/pdistill <prompt>                   # Ringkas dan jalankan serta-merta
/pdistill set L0|L1|L2|L3            # Tetapkan tahap input
/pdistill target en|same             # en = terjemah EN + ringkas | same = ringkas dalam bahasa asal
/pdistill output on|off              # Hidup/matikan Add-on terjemahan output literal
/pdistill output level L0|L1|L2|L3   # Tetapkan panjang jawapan secara berasingan daripada input
/pdistill output lang ms|th|auto     # Tetapkan bahasa sasaran output
/pdistill provider <name>            # Tukar penyedia awan/tempatan
/pdistill auto | manual              # Tukar mod automatik/manual
/pdistill stats | log                # Lihat statistik harian/mingguan/bulanan
raw: <prompt>                        # Langkau pdistill untuk satu mesej
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Statistik penuh (harian/mingguan/bulanan)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Harian sahaja (atau weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 10 sejarah terkini
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Bar status 1 baris
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Kemas kini kemahiran (kekal config & statistik)
```

### Aplikasi ChatGPT & Gemini + Nyahpasang
- **ChatGPT / Gemini:** Salin arahan daripada [`APP_PROMPT.md`](APP_PROMPT.md) ke Custom Instructions atau Gem dan taip `/pdistill <prompt>`.
- **Kemas Kini:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Nyahpasang (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
