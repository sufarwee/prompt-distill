# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Bahasa:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | **Indonesia** | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Hemat Token & Anggaran API Maksimal — Tanpa Mengganti Model Utama atau Menghilangkan Makna Asli.**  
> Baik saat menulis dalam **bahasa lokal** (Indonesia, Thai, Mandarin, Arab, Rusia, dll.) maupun **bahasa Inggris bergaya cerita** tanpa menyebut nama class atau file secara spesifik, `pdistill` menyaringnya menjadi **spesifikasi teknis ringkas** (`L0–L3`), **100% makna asli terjaga**, dan Prompt Cache tetap utuh.

- **Hemat ~40%–75% Input & ~45%–65% Output:** Memangkas basa-basi sambil mempertahankan seluruh syarat, path file, dan edge case. *Angka input hanya perkiraan untuk teks prompt: dalam mode auto, model utama tetap menerima pesan asli dan memuat skill.*
- **Sub-proses Ringan Aman-Cache:** Tidak pernah mengganti `/model` — mendelegasikan ke `haiku`, Gemini `flash-lite` gratis, `qwen-turbo`, atau Local LLM.
- **11+ CLI & Cloud Provider:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Penulis:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Lisensi:** Apache-2.0

---

## Instalasi Cepat (3 Cara Utama + 1 Cara Cadangan)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Tempel → Enter → `y` → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Tempel → Enter → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Tempel → Enter → Tekan `1` → Tekan `1` → Selesai*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Tempel → Enter → Tekan `1` → Tekan `1` → Selesai*

```bash
# Opsi Tambahan
npx prompt-distill-skill --manual            # Mode manual: hanya jalan saat mengetik /pdistill
npx prompt-distill-skill --output-translate  # Aktifkan Add-on terjemahan output
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Gunakan Gemini flash-lite gratis via agy CLI
```

---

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

## Arsitektur & Contoh Nyata

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## Pratinjau (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Apa yang Didapat Setelah Instalasi

- **Konfigurasi Terpusat:** `~/.pdistill/config.json` (dipakai bersama semua CLI; default `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Skill (`SKILL.md` + `distill.py`):** Terpasang untuk Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI, dan Trae.
- **Statistik & Riwayat:** Melacak penghematan token kumulatif, **harian (7 hari), mingguan (4 minggu), dan bulanan (6 bulan)** di `~/.pdistill/stats.json` dan `~/.pdistill/history.jsonl`.

---

## Fitur Inti & Add-on (Extra Settings)

### 1. Fitur Inti: Distilasi Input (Bahasa Apa Pun → Inggris Teknis)
- Bahasa non-Inggris mengonsumsi 2–3× lebih banyak token. `pdistill` menerjemahkan dan memadatkan input melalui sub-proses ringan tanpa mengganti `/model`, menjaga Prompt Cache 100% utuh.

### 2. Add-on 1: Kontrol Output (`output_translate` & `output_level`)
- **Mengapa Penting?** Token Output pada model flagship (Opus / Sonnet / GPT-4o / Qwen-Max) berharga **3–5× lebih mahal** daripada Input, dan menjawab langsung dalam bahasa lokal memakan **2–3× lebih banyak token**.
- **Saat Mati (`output_translate: false`, Default):** Model utama membalas langsung dalam **bahasa asli Anda** tanpa latensi tambahan.
- **Saat Aktif (`/pdistill output on`):** Model utama menjawab dalam bahasa Inggris ringkas (hemat **~45%–65%** biaya output), lalu model ringan menerjemahkannya **secara literal tanpa meringkas** (kode dan path tetap utuh).
- **Kontrol Panjang Output Independen (`/pdistill output level L0|L1|L2|L3`):** Misalnya kirim input `L3` (super singkat) tetapi minta jawaban `L0/L1` (detail).

| Mode | Output Model Utama | Terjemahan Model Ringan | Dampak Biaya / Kuota | Cocok Untuk |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Default)* | ~600 token lokal (100% tarif mahal) | 0 | Biaya normal, respons tercepat | Jawaban singkat |
| **`output_translate: true`** *(Add-on)* | ~250 token EN (**-58% output utama**) | ~250 masuk + ~600 keluar (10–30× lebih murah, **`agy` gratis**) | **Hemat nyata ~40–58%** (+1–2s) | Penjelasan panjang, hemat anggaran API |

### 3. Add-on 2: Routing Model Ringan Eksternal & Cloud (`provider`)

| Penyedia | Nilai `provider` | Model Ringan Default | Kunci API / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Gratis via `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Tanpa kunci (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Level Kompresi (`L1` Default — 100% Makna Asli Terjaga)

| Level | Mode | Perilaku |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Terjemahan Inggris teknis akurat tanpa menghilangkan detail |
| **`L1`** | **Balanced *(Default)*** | Inggris ringkas; menjaga semua path file, error, dan edge case |
| **`L2`** | **Key Bullets** | Disusun menjadi 3–5 poin utama dengan seluruh syarat terjaga |
| **`L3`** | **Ultra Short** | Dipadatkan menjadi 1–3 baris (panjang jawaban diatur terpisah lewat `output_level`) |

## Perintah Utama & Statistik Terminal

```text
/pdistill <prompt>                   # Ringkas dan jalankan langsung
/pdistill set L0|L1|L2|L3            # Atur level input
/pdistill target en|same             # en = terjemah EN + ringkas | same = ringkas bahasa asli
/pdistill output on|off              # Aktif/nonaktifkan Add-on terjemahan output literal
/pdistill output level L0|L1|L2|L3   # Atur panjang jawaban terpisah dari input
/pdistill output lang id|th|auto     # Atur bahasa target output
/pdistill provider <name>            # Pilih penyedia cloud/lokal
/pdistill auto | manual              # Beralih mode otomatis/manual
/pdistill stats | log                # Lihat statistik harian/mingguan/bulanan
raw: <prompt>                        # Lewati pdistill untuk satu pesan
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Statistik lengkap (harian/mingguan/bulanan)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Harian saja (atau weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 10 riwayat terbaru
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Bar status 1 baris
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Perbarui skill (config & statistik tetap aman)
```

### Aplikasi ChatGPT & Gemini + Hapus Instalasi
- **ChatGPT / Gemini:** Salin instruksi dari [`APP_PROMPT.md`](APP_PROMPT.md) ke Custom Instructions atau Gem lalu ketik `/pdistill <prompt>`.
- **Pembaruan:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Hapus (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
