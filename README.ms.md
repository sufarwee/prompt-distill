# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Bahasa:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | **Melayu** | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Tulis prompt dalam bahasa anda sendiri. Model utama anda menerima spesifikasi ringkas dalam bahasa Inggeris.**

`pdistill` menukar prompt dalam bahasa Thai, Cina, Jepun, Arab, Rusia, atau bahasa Inggeris yang berjela-jela kepada spesifikasi teknikal berstruktur, menggunakan model kecil secara sampingan.

- **Membuang kata pengisi:** sapaan, bahasa sopan, dan pengulangan digugurkan (tahap `L1` ke atas). Keperluan, laluan fail, dan butiran ralat dikekalkan.
- **Kawalan token:** tetapkan tahap input dan tahap jawapan secara berasingan. Prompt yang sangat pendek boleh menjadi lebih panjang. *Dalam mod auto di sembang, model utama masih menerima mesej asal anda dan memuatkan skill.*
- **Tiada pertukaran model:** ia tidak pernah menjalankan `/model`, jadi prompt cache anda kekal.
- **Berfungsi dengan:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi, dan Trae.

**Pengarang:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repositori:** https://github.com/sufarwee/prompt-distill • **Lesen:** Apache-2.0

---

## Pemasangan Pantas

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Tampal → Enter → `y` → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Tampal → Enter → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Tampal → Enter → `1` → `1` → Selesai*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Tampal → Enter → `1` → `1` → Selesai*

### Pilihan Pemasangan
```bash
npx prompt-distill-skill --manual                                            # Jalankan hanya pada /pdistill
npx prompt-distill-skill --output-translate                                  # Tambahan: aktifkan terjemahan output tersuai
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Pasang hanya untuk CLI/App yang dikesan
npx prompt-distill-skill --doctor                                            # Sahkan pemasangan, kebenaran & konflik
npx prompt-distill-skill --uninstall [--purge]                               # Buang skill & peraturan auto dengan bersih
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # CLI tertentu
```

---

## Seni Bina & Aliran Kerja

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Tangkapan Skrin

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

### Claude Code (`/model opusplan` + sub-proses `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & statistik `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Apa Yang Dipasang

- **Konfigurasi:** `~/.pdistill/config.json`, dikongsi oleh semua CLI. Lalai: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Peraturan auto:** ditambah sekali ke `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, dan `QWEN.md`.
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
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (dan folder data aplikasi, jika dipasang) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Cara Ia Berfungsi

### Penyulingan input

Teks Thai dan CJK boleh menggunakan 2–3× lebih banyak token daripada bahasa Inggeris. `pdistill` menterjemah dan memampatkannya dengan model kecil dalam proses berasingan:

| Anda guna | Model kecil |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, beralih ke `gemini-4-hydrogen-medium` jika gagal |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` atau penyedia awan anda |

Untuk menjimatkan kuota Haiku, pilih Gemini 4 Hydrogen melalui `agy` CLI semasa pemasangan pertama, dengan `--provider=agy`, atau dengan `/pdistill provider agy`.

Setiap larian memaparkan jumlah yang dijimatkan:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Rujukan imej dan laluan fail kekal bersama langkahnya, dan permintaan majmuk dipecahkan kepada tugasan bernombor.

### Terjemahan output (pilihan)

Token output pada model perdana berharga 3–5× lebih mahal daripada token input. Hidupkan ciri ini dengan `/pdistill output on`: model utama menjawab dalam bahasa Inggeris, kemudian model kecil menterjemah keseluruhan jawapan, tanpa meringkaskan, ke dalam bahasa anda.

Apabila dimatikan (lalai), model utama membalas dalam bahasa anda dan `pdistill` tidak mengusik output.

Panjang balasan ditetapkan berasingan daripada tahap input: `/pdistill output level L0|L1|L2|L3`.

**Diukur:** satu laporan pepijat yang sama pada Claude Sonnet 5.5 menggunakan 98 token dalam bahasa Thai dan 42 dalam bahasa Inggeris (33 dan 30 pada Gemini Flash), Disember 2026. Sama ada menterjemah jawapan menjimatkan wang bergantung pada model dan panjang jawapan; terjemahan juga menggunakan token.

**Penanda aras awal (sampel kecil):** jawapan bahasa Inggeris menggunakan 24–50% token output model utama yang lebih sedikit berbanding bahasa Thai. Menterjemah semula hanya berbaloi jika model kecil jauh lebih murah. Biarkan dimatikan sehingga anda mengukurnya sendiri. Jadual dan had: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Penyedia lain

`distill.py` tidak memerlukan pakej Python. Pilih penyedia dengan `/pdistill provider <name>`:

| Penyedia | Konfigurasi `provider` | Model Lite Lalai | Pengesahan / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` atau `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` atau `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` pilihan) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Tiada (`LOCAL_LLM_BASE` pilihan) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Serasi OpenAI Tersuai** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Contoh pada Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **Kunci API:** hantarkannya sebagai pemboleh ubah persekitaran. `pdistill` tidak menulisnya ke dalam konfigurasinya, dan ia menyunting keluar rahsia dalam sejarahnya. Jika mahu tanpa sebarang kunci, guna `--provider=agy` atau `--provider=local`.

---

## Cara Menggunakan

### Tahap Pemampatan (`L1` Lalai)
| Tahap | Mod | Kelakuan |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Terjemahan Inggeris teknikal yang tepat tanpa menggugurkan sebarang butiran. |
| **`L1`** | **Balanced *(Lalai)*** | Inggeris padat dengan pemampatan ringan; mengekalkan semua laluan, ralat, dan kes pinggir. |
| **`L2`** | **Key Bullets** | Disusun kepada 3–5 poin ringkas bahasa Inggeris yang mengekalkan setiap keperluan. |
| **`L3`** | **Ultra Short** | Disuling kepada 1–3 baris ultra padat (panjang balasan ditetapkan berasingan melalui `output_level`). |

### Arahan Dalam Sembang & CLI
```text
/pdistill <prompt>             # Jalankan serta-merta (berfungsi dalam mod auto & manual)
/pdistill L0|L2|L3 <prompt>    # Ubah tahap pemampatan untuk satu prompt
/pdistill set L0|L1|L2|L3      # Tetapkan tahap lalai dalam ~/.pdistill/config.json
/pdistill target en|same       # en = terjemah ke EN + mampatkan (lalai) | same = mampatkan sahaja
/pdistill output on|off        # Hidup/matikan tambahan terjemahan output
/pdistill show on|off          # Papar versi Inggeris prompt anda, untuk semakan atau belajar bahasa Inggeris (mati secara lalai). Claude Code: hook memaparkannya daripada model kecil, tanpa kos tambahan. CLI lain: model utama mencetaknya, jadi token OUTPUT tambahan dikenakan pada harga output model (berbeza mengikut pembekal dan model)
/pdistill trigger list|add|rm  # Perkataan pencetus: list | add <perkataan> | rm <perkataan> (tugas fail dan web tanpa token, lihat Word-trigger)
/pdistill output level L0|L1|L2|L3  # Tetapkan kepanjangan balasan secara berasingan daripada tahap input
/pdistill output lang <code>   # Tetapkan bahasa sasaran terjemahan output (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Tetapkan penyedia backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Tukar antara mod latar auto dan /pdistill sahaja
/pdistill log                  # Sejarah terkini
/pdistill stats daily|weekly|monthly  # Penjimatan mengikut hari / minggu / bulan
/pdistill status               # Tetapan: pembekal, model ringan, bar status, hook
/pdistill usage                # Token dijimatkan hari ini / semalam / minggu / bulan / 7 hari lepas
/pdistill stats                # Aktiviti: streak, hari paling aktif
/pdistill config               # Tahap, bahasa, terjemahan output
/pdistill tools                # Token dijimat mengikut alat (Claude Code, agy ...)
/pdistill stats today|yesterday  # Token dijimat hari ini / semalam
/pdistill help                 # Senarai semua arahan
/pdistill reset               # Kosongkan statistik dan sejarah (sandaran disimpan)
/pdistill statusline on|off   # Tunjuk atau sembunyi bar status dalam Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Suling dan kira secara automatik setiap prompt bukan Inggeris (Claude Code sahaja; buka sesi baharu)
raw: <prompt>                  # Langkau pdistill untuk satu mesej
```

Statistik terminal, tambahan terjemahan output & sejarah (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Keseluruhan + pecahan Harian / Mingguan / Bulanan
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Pecahan harian sahaja (juga: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Sejarah terkini (10 terakhir)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Bar status padat 1 baris (dengan penjimatan hari ini)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Aktifkan tambahan terjemahan output
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Pratonton meta prompt tanpa memanggil LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Kemas kini skill secara automatik (konfigurasi & statistik kekal)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Semak versi lebih baharu
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Bantuan
```

| Tempat melihat statistik | CLI |
|---|---|
| Bar status (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Baris terakhir setiap balasan atau `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, lain-lain (tiada status line tersuai) |


### Aplikasi desktop dan web

Aplikasi ini hanya menjalankan arahan, bukan `distill.py`. Sembang Gemini dan ChatGPT tiada arahan `/pdistill`: minta dengan ayat biasa.

- **ChatGPT:** tampal [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) ke dalam Settings → Personalization → Custom Instructions.
- **Gemini (web dan aplikasi Mac):** di [gemini.google.com](https://gemini.google.com/), pergi ke Customize (atau More) → Skills → Upload, dan pilih [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Atau tampal `APP_PROMPT.md` ke dalam Gem baharu.
- **Aplikasi Claude, tab Chat:** muat naik `SKILL.md` di bawah [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), atau tampal `APP_PROMPT.md` ke dalam Project.
- **Aplikasi Claude, tab Code** (pelan berbayar): mengesan skill yang dipasang secara automatik.

### Kemas kini dan nyahpasang

Mengemas kini mengekalkan konfigurasi dan statistik anda.

| Dipasang dengan | Kemas kini | Nyahpasang |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | jalankan arahan pemasangan sekali lagi | `npx prompt-distill-skill --uninstall --purge` (perlukan Node.js) |

Anda juga boleh mengemas kini daripada mana-mana pemasangan dengan `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Tanpa Node.js, padam fail secara manual, kemudian buang blok `PDISTILL_AUTO_RULE` daripada `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, atau `QWEN.md` anda.

Bersihkan fail skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Bersihkan fail skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Pengarang & Penyelenggara:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: tugas tanpa token

Letakkan perkataan pencetus (lalai `in folder` / `ในโฟลเดอร์`) dalam prompt, maka tugas fail dan web dilakukan oleh Python biasa tanpa memanggil model utama (0 token, cache prompt tidak terusik). Apa yang tidak dikenali kod diserahkan kepada model terkecil, baca sahaja. Contoh: `find class LoginForm in folder`, `zip src in folder`. Urus: `/pdistill trigger list|add|rm`. Jadual penuh: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
