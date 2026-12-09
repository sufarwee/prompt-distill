# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Lingue:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | **Italiano** | [Español](README.es.md)</sub>

> **Massimo risparmio di Token e Budget — senza cambiare modello né perdere il significato originale.**  
> Che tu scriva nella tua **lingua locale** (italiano, thailandese, cinese, arabo, ecc.) o in **inglese discorsivo** senza specificare nomi esatti di classi o file, `pdistill` distilla la tua richiesta in **specifiche tecniche essenziali** (`L0–L3`), **preservando il 100% dell'intento** e mantenendo intatta la Prompt Cache.

- **Risparmia ~40%–75% in Input e ~45%–65% in Output:** Elimina le parole superflue mantenendo ogni requisito, percorso file e caso limite. *Il dato sull'input è una stima del solo testo del prompt: in modalità auto il modello principale riceve comunque il messaggio originale e carica la skill.*
- **Sotto-processo leggero sicuro per la Cache:** Non cambia mai `/model` — delega a `haiku`, Gemini `flash-lite` gratuito, `qwen-turbo` o Local LLM.
- **11+ CLI e Provider Cloud:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Autore:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Licenza:** Apache-2.0

---

## Installazione Rapida (3 Metodi Principali + 1 Alternativo)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Incolla → Invio → `y` → `1` → `1` → Fatto*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Incolla → Invio → `1` → `1` → Fatto*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Incolla → Invio → `1` → `1` → Fatto*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Incolla → Invio → `1` → `1` → Fatto*

```bash
# Opzioni aggiuntive
npx prompt-distill-skill --manual            # Modalità manuale: attivo solo con /pdistill
npx prompt-distill-skill --output-translate  # Attiva Add-on traduzione output
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Usa Gemini flash-lite gratuito via agy CLI
```

---

## Architettura & Esempi Reali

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

## Anteprima (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Cosa Ottieni Dopo l'Installazione

- **Configurazione Centrale:** `~/.pdistill/config.json` (condivisa tra tutte le CLI; predefiniti `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Skill (`SKILL.md` + `distill.py`):** Installate per Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI e Trae.
- **Statistiche & Cronologia:** Traccia i risparmi cumulativi, **giornalieri (7 giorni), settimanali (4 settimane) e mensili (6 mesi)** in `~/.pdistill/stats.json` e `~/.pdistill/history.jsonl`.

---

## Funzionalità Principali & Add-on (Extra Settings)

### 1. Funzione Base: Distillazione Input (Qualsiasi Lingua → Inglese Tecnico)
- Le lingue non inglesi consumano 2–3× più token. `pdistill` traduce e comprime l'input in un sotto-processo leggero senza cambiare `/model`, mantenendo la Prompt Cache al 100%.

### 2. Add-on 1: Controllo Output (`output_translate` & `output_level`)
- **Perché è utile?** I token di output sui modelli principali (Opus / Sonnet / GPT-4o / Qwen-Max) costano **3–5× di più** rispetto all'input, e rispondere direttamente in italiano/thailandese/cinese consuma **2–3×** più dell'inglese.
- **Quando Disattivato (`output_translate: false`, Predefinito):** Il modello principale risponde direttamente nella **tua lingua originale** senza latenza extra.
- **Quando Attivato (`/pdistill output on`):** Il modello principale risponde in inglese conciso (**~45%–65% di risparmio sull'output**), poi il modello leggero traduce **letteralmente senza riassumere** (codice e percorsi intatti).
- **Lunghezza Risposta Indipendente (`/pdistill output level L0|L1|L2|L3`):** Es. invia input `L3` (ultra-corto) e ricevi output `L0/L1` (dettagliato).

| Modalità | Output Modello Principale | Traduzione Modello Leggero | Impatto Costi / Quota | Ideale per |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Predefinito)* | ~600 token locali (100% tariffa alta) | 0 | Costo standard, massima velocità | Risposte brevi |
| **`output_translate: true`** *(Add-on)* | ~250 token EN (**-58% output principale**) | ~250 in + ~600 out (10–30× più economico o **`agy` gratis**) | **Risparmio reale ~40–58%** (+1–2s) | Spiegazioni lunghe, budget API |

### 3. Add-on 2: Routing Modelli Leggeri Esterni & Cloud (`provider`)

| Provider | Valore `provider` | Modello Leggero Predefinito | Chiave API / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Gratuito via `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Nessuna chiave (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Livelli di Compressione (`L1` Predefinito — 100% Intento Preservato)

| Livello | Modalità | Comportamento |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traduzione tecnica inglese accurata senza omettere dettagli |
| **`L1`** | **Balanced *(Predefinito)*** | Inglese conciso; mantiene percorsi file, errori ed edge case |
| **`L2`** | **Key Bullets** | Strutturato in 3–5 punti chiave mantenendo tutti i requisiti |
| **`L3`** | **Ultra Short** | 1–3 righe (la lunghezza della risposta si imposta a parte con `output_level`) |

## Comandi Principali & Statistiche Terminale

```text
/pdistill <prompt>                   # Comprimi ed esegui subito
/pdistill set L0|L1|L2|L3            # Imposta livello input
/pdistill target en|same             # en = traduci EN + comprimi | same = lingua originale
/pdistill output on|off              # Attiva/disattiva Add-on traduzione letterale output
/pdistill output level L0|L1|L2|L3   # Imposta lunghezza risposta indipendente dall'input
/pdistill output lang it|th|auto     # Imposta lingua di destinazione output
/pdistill provider <name>            # Scegli provider cloud/locale
/pdistill auto | manual              # Passa tra modalità auto e manuale
/pdistill stats | log                # Visualizza statistiche giornaliere/settimanali/mensili
raw: <prompt>                        # Salta pdistill per un messaggio
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Statistiche complete (giorno/settimana/mese)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Solo giornaliero (o weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # Ultimi 10 record
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Barra di stato su 1 riga
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Aggiorna skill (mantiene config e statistiche)
```

### App ChatGPT & Gemini + Disinstallazione
- **ChatGPT / Gemini:** Copia le istruzioni da [`APP_PROMPT.md`](APP_PROMPT.md) in Custom Instructions o Gem e digita `/pdistill <prompt>`.
- **Aggiornamento:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Disinstallazione (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
