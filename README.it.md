# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Lingue:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | **Italiano** | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Scrivi i prompt nella tua lingua. Il modello principale riceve una breve specifica in inglese.**

`pdistill` trasforma un prompt in thailandese, cinese, giapponese, arabo, russo o in un inglese prolisso in una specifica tecnica strutturata, usando un piccolo modello a parte.

- **Taglia le parole di riempimento:** saluti, formule di cortesia e ripetizioni vengono eliminati (dal livello `L1` in su). Requisiti, percorsi dei file e dettagli degli errori restano.
- **Controllo dei token:** imposta separatamente il livello di input e quello della risposta. I prompt molto brevi possono allungarsi. *In modalità automatica in chat, il modello principale riceve comunque il messaggio originale e carica la skill.*
- **Nessun cambio di modello:** non esegue mai `/model`, quindi la prompt cache resta intatta.
- **Funziona con:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi e Trae.

**Autore:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **Licenza:** Apache-2.0

---

## Installazione rapida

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

### Opzioni di installazione
```bash
npx prompt-distill-skill --manual                                            # Si esegue solo con /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: attiva la traduzione personalizzata dell'output
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Installa solo per le CLI/app rilevate
npx prompt-distill-skill --doctor                                            # Verifica installazioni, permessi e conflitti
npx prompt-distill-skill --uninstall [--purge]                               # Rimuove in modo pulito skill e regole automatiche
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # CLI specifiche
```

---

## Architettura e flusso di lavoro

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Schermate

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

## Anteprima (Claude Code e Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + sotto-processo `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` e statistiche `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Cosa viene installato

- **Configurazione:** `~/.pdistill/config.json`, condivisa da tutte le CLI. Valori predefiniti: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Regola automatica:** aggiunta una sola volta a `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` e `QWEN.md`.
- **Statistiche:** `~/.pdistill/stats.json` e `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Strumento | Cartella della skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (e la cartella dati dell'app, se installata) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Come funziona

### Distillazione dell'input

Il testo in thailandese e CJK può richiedere 2–3× più token rispetto all'inglese. `pdistill` lo traduce e lo comprime con un piccolo modello in un processo separato:

| Se usi | Modello piccolo |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, con ripiego su `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` o il tuo provider cloud |

Per risparmiare la quota di Haiku, scegli Gemini 4 Hydrogen tramite `agy` CLI alla prima installazione, con `--provider=agy` oppure con `/pdistill provider agy`.

Ogni esecuzione mostra quanto ha risparmiato:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

I riferimenti alle immagini e i percorsi dei file restano legati al proprio passaggio, e le richieste composte vengono divise in attività numerate.

### Traduzione dell'output (facoltativa)

Sui modelli di punta i token di output costano 3–5× più di quelli di input. Attivala con `/pdistill output on`: il modello principale risponde in inglese, poi il modello piccolo traduce l'intera risposta nella tua lingua, senza riassumere.

Quando è disattivata (impostazione predefinita), il modello principale risponde nella tua lingua e `pdistill` non tocca l'output.

La lunghezza delle risposte si imposta separatamente dal livello di input: `/pdistill output level L0|L1|L2|L3`.

**Misurato:** la stessa segnalazione di bug su Claude Sonnet 5.5 contava 98 token in thailandese e 42 in inglese (33 e 30 su Gemini Flash), dicembre 2026. Che tradurre le risposte faccia risparmiare dipende dal modello e dalla lunghezza; anche la traduzione consuma token.

**Benchmark preliminare (campione piccolo):** le risposte in inglese hanno usato dal 24% al 50% di token di output in meno del modello principale rispetto al tailandese. La ritraduzione conviene solo se il modello piccolo costa molto meno. Lasciala disattivata finché non misuri. Tabelle e limiti: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Altri provider

`distill.py` non richiede pacchetti Python. Scegli un provider con `/pdistill provider <name>`:

| Provider | `provider` nella configurazione | Modello lite predefinito | Autenticazione / variabile d'ambiente |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` facoltativo) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Nessuna (`LOCAL_LLM_BASE` facoltativo) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Esempio con Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **Chiavi API:** passale come variabili d'ambiente. `pdistill` non le scrive nella sua configurazione e oscura i segreti nella cronologia. Per non usare alcuna chiave, usa `--provider=agy` o `--provider=local`.

---

## Come si usa

### Livelli di compressione (`L1` predefinito)
| Livello | Modalità | Comportamento |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traduzione tecnica accurata in inglese senza omettere alcun dettaglio. |
| **`L1`** | **Balanced *(Predefinito)*** | Inglese asciutto con compressione leggera; mantiene tutti i percorsi, gli errori e i casi limite. |
| **`L2`** | **Key Bullets** | Strutturato in 3–5 punti concisi in inglese che conservano ogni requisito. |
| **`L3`** | **Ultra Short** | Distillato in 1–3 righe ultracompatte (la lunghezza della risposta si imposta a parte con `output_level`). |

### Comandi in chat e CLI
```text
/pdistill <prompt>             # Esegue subito (sia in modalità auto sia manuale)
/pdistill L0|L2|L3 <prompt>    # Cambia il livello di compressione per un solo prompt
/pdistill set L0|L1|L2|L3      # Imposta il livello predefinito in ~/.pdistill/config.json
/pdistill target en|same       # en = traduce in EN + comprime (predefinito) | same = solo compressione
/pdistill output on|off        # Attiva/disattiva l'add-on di traduzione dell'output
/pdistill show on|off          # Mostra la versione inglese del prompt, per controllarla o imparare l'inglese (disattivato di default). Claude Code: la mostra l'hook con il modello piccolo, senza costi extra. Altri CLI: la stampa il modello principale, con token di OUTPUT aggiuntivi al prezzo di output del modello (varia per provider e modello)
/pdistill trigger list|add|rm  # Parole trigger: list | add <parola> | rm <parola> (attività su file e web senza token, vedi Word-trigger)
/pdistill output level L0|L1|L2|L3  # Imposta la verbosità delle risposte indipendentemente dal livello di input
/pdistill output lang <code>   # Imposta la lingua di destinazione della traduzione dell'output (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Imposta il provider di backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Passa tra modalità automatica in background e solo /pdistill
/pdistill log                  # Cronologia recente
/pdistill stats daily|weekly|monthly  # Risparmio per giorno / settimana / mese
/pdistill status               # Impostazioni: provider, modelli leggeri, barra di stato, hook
/pdistill usage                # Token risparmiati oggi / ieri / settimana / mese / ultimi 7 giorni
/pdistill stats                # Attività: serie, giorno più attivo
/pdistill config               # Livelli, lingua, traduzione dell'output
/pdistill tools                # Token risparmiati per strumento (Claude Code, agy ...)
/pdistill stats today|yesterday  # Token risparmiati oggi / ieri
/pdistill help                 # Elenco di tutti i comandi
/pdistill reset               # Cancella statistiche e cronologia (backup conservato)
/pdistill statusline on|off   # Mostra o nascondi la barra di stato in Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Distilla e conta automaticamente ogni prompt non inglese (solo Claude Code; apri una nuova sessione)
raw: <prompt>                  # Salta pdistill per un singolo messaggio
```

Statistiche da terminale, add-on di traduzione dell'output e cronologia (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Totale + dettaglio giornaliero / settimanale / mensile
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Solo dettaglio giornaliero (anche: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Cronologia recente (ultime 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Barra di stato compatta su 1 riga (con i risparmi di oggi)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Attiva l'add-on di traduzione dell'output
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Anteprima del meta-prompt senza chiamare un LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Aggiorna automaticamente le skill (mantiene config e statistiche)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Controlla se esiste una versione più recente
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Aiuto
```

| Dove vedere le statistiche | CLI |
|---|---|
| Barra di stato (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Ultima riga di ogni risposta o `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, altri (nessuna riga di stato personalizzabile) |


### App desktop e web

Eseguono solo le istruzioni, non `distill.py`. La chat di Gemini e ChatGPT non ha il comando `/pdistill`: chiedilo con parole normali.

- **ChatGPT:** incolla [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) in Settings → Personalization → Custom Instructions.
- **Gemini (web e app per Mac):** su [gemini.google.com](https://gemini.google.com/), vai su Customize (o More) → Skills → Upload e scegli [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). In alternativa incolla `APP_PROMPT.md` in un nuovo Gem.
- **App Claude, scheda Chat:** carica `SKILL.md` in [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), oppure incolla `APP_PROMPT.md` in un Progetto.
- **App Claude, scheda Code** (piani a pagamento): rileva automaticamente la skill installata.

### Aggiornamento e disinstallazione

L'aggiornamento mantiene configurazione e statistiche.

| Installato con | Aggiornamento | Disinstallazione |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | esegui di nuovo il comando di installazione | `npx prompt-distill-skill --uninstall --purge` (richiede Node.js) |

Puoi anche aggiornare qualsiasi installazione con `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Senza Node.js, elimina i file a mano, poi rimuovi il blocco `PDISTILL_AUTO_RULE` da `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` o `QWEN.md`.

Rimozione dei file della skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Rimozione dei file della skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Autore e manutentore:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: attività senza token

Con una parola trigger (default `in folder` / `ในโฟลเดอร์`) nel prompt, le attività su file e web sono risolte da Python puro senza chiamare il modello principale (0 token, cache del prompt intatta). Ciò che il codice non riconosce va al modello più piccolo, sola lettura. Esempi: `find class LoginForm in folder`, `zip src in folder`. Gestione: `/pdistill trigger list|add|rm`. Tabella completa: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
