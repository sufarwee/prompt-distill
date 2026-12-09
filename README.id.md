# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Bahasa:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | **Indonesia** | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Tulis prompt dalam bahasa Anda sendiri. Model utama Anda menerima spesifikasi singkat berbahasa Inggris.**

`pdistill` mengubah prompt berbahasa Thai, Mandarin, Jepang, Arab, Rusia, atau bahasa Inggris yang bertele-tele menjadi spesifikasi teknis terstruktur, menggunakan model kecil di samping model utama.

- **Memangkas kata pengisi:** sapaan, basa-basi, dan pengulangan dibuang (level `L1` ke atas). Persyaratan, path file, dan detail error tetap dipertahankan.
- **Lebih sedikit token:** prompt sekitar 40–75% lebih pendek dan, bila terjemahan output aktif, output model utama 45–65% lebih sedikit. *Ini angka perkiraan. Dalam mode auto di chat, model utama tetap menerima pesan asli Anda dan memuat skill.*
- **Tanpa ganti model:** tidak pernah menjalankan `/model`, sehingga prompt cache Anda tetap ada.
- **Berfungsi dengan:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi, dan Trae.

**Penulis:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Lisensi:** Apache-2.0

---

## Instalasi Cepat

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Tempel → Enter → `y` → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Tempel → Enter → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Tempel → Enter → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Tempel → Enter → `1` → `1` → Selesai*

### Opsi Instalasi
```bash
npx prompt-distill-skill --manual                                            # Jalankan hanya saat /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: aktifkan terjemahan output kustom
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen gratis lintas merek (agy CLI)
npx prompt-distill-skill --installed-only                                    # Hanya pasang untuk CLI/Aplikasi yang terdeteksi
npx prompt-distill-skill --doctor                                            # Verifikasi instalasi, izin & konflik
npx prompt-distill-skill --uninstall [--purge]                               # Hapus skill & auto-rule dengan bersih
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # CLI tertentu
```

---

## Arsitektur & Alur Kerja

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Tangkapan Layar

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

## Pratinjau (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + sub-proses `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & statistik `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Apa yang Dipasang

- **Konfigurasi:** `~/.pdistill/config.json`, dipakai bersama semua CLI. Default: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Auto rule:** ditambahkan sekali ke `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, dan `QWEN.md`.
- **Statistik:** `~/.pdistill/stats.json` dan `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Alat | Folder skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (dan folder data aplikasi, jika terpasang) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Cara Kerja

### Distilasi input

Teks Thai dan CJK bisa memakan 2–3× lebih banyak token daripada bahasa Inggris. `pdistill` menerjemahkan dan memadatkannya dengan model kecil dalam proses terpisah:

| Yang Anda pakai | Model kecil |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, dengan cadangan `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` atau penyedia cloud Anda |

Untuk menghemat kuota Haiku, pilih Gemini 4 Hydrogen lewat `agy` CLI saat instalasi pertama, dengan `--provider=agy`, atau dengan `/pdistill provider agy`.

Setiap kali berjalan, ditampilkan apa yang dihemat:

```text
⚡ pdistill [L1] ████████░░ -76% tokens (~142→34) • haiku (cache intact)
```

Referensi gambar dan path file tetap melekat pada langkahnya, dan permintaan majemuk dipecah menjadi tugas bernomor.

### Terjemahan output (opsional)

Token output pada model flagship berharga 3–5× lebih mahal daripada token input. Aktifkan dengan `/pdistill output on`: model utama menjawab dalam bahasa Inggris, lalu model kecil menerjemahkan seluruh jawaban, tanpa meringkas, ke bahasa Anda.

Saat nonaktif (default), model utama membalas dalam bahasa Anda dan `pdistill` tidak menyentuh output.

Panjang balasan diatur terpisah dari level input: `/pdistill output level L0|L1|L2|L3`.

**Contoh: satu balasan berbahasa Thai atau CJK (perkiraan)**

| Mode | Output Model Utama | Terjemahan Model Lite | Total Biaya / Dampak Kuota | Cocok Untuk |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Default)* | ~600 token Thai (100% tarif mahal) | 0 token | Patokan (100% biaya model utama), latensi tercepat | Balasan pendek & kecepatan sehari-hari |
| **`output_translate: true`** *(Add-on)* | ~250 token EN (**-58% output model utama**) | ~250 masuk + ~600 keluar (10–30× lebih murah, atau **gratis via `agy`**) | **~40–58% lebih murah secara keseluruhan** (total token mentah di kedua model sedikit lebih banyak, latensi +1–2s) | Penjelasan panjang, menghemat anggaran Opus/Sonnet/GPT-4o |

### Penyedia lain

`distill.py` tidak memerlukan paket Python apa pun. Pilih penyedia dengan `/pdistill provider <name>`:

| Penyedia | `provider` di konfigurasi | Model Lite Default | Auth / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | Gratis via `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` atau `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` atau `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` opsional) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Tidak ada (`LOCAL_LLM_BASE` opsional) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Kustom (kompatibel OpenAI)** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Contoh di Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API key:** berikan sebagai environment variable. `pdistill` tidak menuliskannya ke konfigurasi, dan menyamarkan rahasia di riwayatnya. Jika tidak ingin memakai key sama sekali, gunakan `--provider=agy` atau `--provider=local`.

---

## Cara Menggunakan

### Level Kompresi (Default `L1`)
| Level | Mode | Perilaku |
| :--- | :--- | :--- |
| **`L0`** | **Detail Penuh** | Terjemahan bahasa Inggris teknis yang akurat tanpa menghilangkan detail apa pun. |
| **`L1`** | **Seimbang *(Default)*** | Bahasa Inggris lugas dengan kompresi ringan; mempertahankan semua path, error, dan edge case. |
| **`L2`** | **Poin Utama** | Disusun menjadi 3–5 poin ringkas berbahasa Inggris dengan setiap persyaratan terjaga. |
| **`L3`** | **Sangat Singkat** | Didistilasi menjadi 1–3 baris yang sangat padat (panjang balasan diatur terpisah lewat `output_level`). |

### Perintah di Chat & CLI
```text
/pdistill <prompt>             # Jalankan segera (berfungsi di mode auto & manual)
/pdistill L0|L2|L3 <prompt>    # Ganti level kompresi untuk satu prompt
/pdistill set L0|L1|L2|L3      # Atur level default di ~/.pdistill/config.json
/pdistill target en|same       # en = terjemahkan ke EN + kompres (default) | same = kompres saja
/pdistill output on|off        # Aktif/nonaktifkan add-on terjemahan output
/pdistill output level L0|L1|L2|L3  # Atur panjang balasan terpisah dari level input
/pdistill output lang <code>   # Atur bahasa target terjemahan output (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Atur penyedia backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Beralih antara mode auto di latar belakang dan hanya /pdistill
/pdistill stats | log          # Lihat penghematan total + harian/mingguan/bulanan atau riwayat
raw: <prompt>                  # Lewati pdistill untuk satu pesan
```

Statistik terminal, add-on terjemahan output & riwayat (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Total + rincian harian / mingguan / bulanan
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Rincian harian saja (juga: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Riwayat terbaru (10 terakhir)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Status bar ringkas 1 baris (dengan penghematan hari ini)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Aktifkan add-on terjemahan output
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Pratinjau meta prompt tanpa memanggil LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Perbarui skill otomatis (konfigurasi & statistik tetap)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Periksa versi yang lebih baru
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Bantuan
```

### Aplikasi desktop dan web

Aplikasi ini hanya menjalankan instruksinya, bukan `distill.py`.

- **ChatGPT:** tempel [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) ke Settings → Personalization → Custom Instructions.
- **Gemini (web dan aplikasi Mac):** di [gemini.google.com](https://gemini.google.com/), buka Customize (atau More) → Skills → Upload, lalu pilih [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Atau tempel `APP_PROMPT.md` ke Gem baru.
- **Aplikasi Claude, tab Chat:** unggah `SKILL.md` di [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), atau tempel `APP_PROMPT.md` ke sebuah Project.
- **Aplikasi Claude, tab Code** (paket berbayar): otomatis memakai skill yang sudah terpasang.

### Pembaruan dan hapus instalasi

Pembaruan mempertahankan konfigurasi dan statistik Anda.

| Dipasang dengan | Pembaruan | Hapus instalasi |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | jalankan lagi perintah instalasi | `npx prompt-distill-skill --uninstall --purge` (butuh Node.js) |

Anda juga bisa memperbarui dari instalasi mana pun dengan `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Tanpa Node.js, hapus file secara manual, lalu buang blok `PDISTILL_AUTO_RULE` dari `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, atau `QWEN.md` Anda.

Bersihkan file skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Bersihkan file skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Penulis & Pengelola:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee
