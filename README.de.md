# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Sprachen:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | **Deutsch** | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Maximale Token- & Budget-Ersparnis — ohne Modellwechsel oder Bedeutungsverlust.**  
> Egal ob Sie in Ihrer **Landessprache** (Deutsch, Thai, Chinesisch, Arabisch usw.) oder in **erzählendem Englisch** ohne exakte Klassen- oder Dateinamen schreiben: `pdistill` verdichtet Ihre Anfrage in **präzise technische Spezifikationen** (`L0–L3`), **bewahrt 100 % der ursprünglichen Absicht** und hält den Prompt Cache intakt.

- **~40%–75% Input & ~45%–65% Output sparen:** Entfernt Füllwörter und bewahrt alle Anforderungen, Dateipfade und Edge Cases. *Der Input-Wert ist eine Schätzung nur für den Prompt-Text: Im Auto-Modus erhält das Hauptmodell weiterhin die Originalnachricht und lädt den Skill.*
- **Cache-sicherer Lite-Subprozess:** Wechselt niemals `/model` — delegiert an `haiku`, kostenloses Gemini `flash-lite`, `qwen-turbo` oder Local LLM.
- **11+ CLIs & Cloud-Anbieter:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Autor:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Lizenz:** Apache-2.0

---

## Schnellinstallation (3 Hauptwege + 1 Alternative)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Einfügen → Enter → `y` → `1` → `1` → Fertig*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Einfügen → Enter → `1` → `1` → Fertig*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Einfügen → Enter → `1` → `1` → Fertig*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Einfügen → Enter → `1` → `1` → Fertig*

```bash
# Optionen
npx prompt-distill-skill --manual            # Manueller Modus: nur bei /pdistill aktiv
npx prompt-distill-skill --output-translate  # Output-Übersetzungs-Add-on aktivieren
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Kostenloses Gemini flash-lite über agy CLI nutzen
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

## Architektur & Praxisbeispiele

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## Vorschau (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Was Sie nach der Installation erhalten

- **Zentrale Konfiguration:** `~/.pdistill/config.json` (für alle CLIs gemeinsam; Standard: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):** Installiert für Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI und Trae.
- **Statistiken & Verlauf:** Erfasst kumulierte, **tägliche (7 Tage), wöchentliche (4 Wochen) und monatliche (6 Monate)** Einsparungen in `~/.pdistill/stats.json` und `~/.pdistill/history.jsonl`.

---

## Kernfunktionen & Add-ons (Extra Settings)

### 1. Kernfunktion: Input-Destillation (Jede Sprache → Technisches Englisch)
- Nicht-englische Prompts verbrauchen 2–3× mehr Tokens. `pdistill` übersetzt und verdichtet den Input in einem isolierten Subprozess, ohne `/model` zu wechseln — der Prompt Cache bleibt 100 % erhalten.

### 2. Add-on 1: Output-Steuerung (`output_translate` & `output_level`)
- **Warum sinnvoll?** Output-Tokens großer Modelle (Opus / Sonnet / GPT-4o / Qwen-Max) kosten **3–5× mehr** als Input-Tokens, und Antworten in Landessprachen benötigen **2–3×** mehr Tokens als Englisch.
- **Wenn deaktiviert (`output_translate: false`, Standard):** Das Hauptmodell antwortet direkt in **Ihrer Eingabesprache** ohne Latenzverlust.
- **Wenn aktiviert (`/pdistill output on`):** Das Hauptmodell antwortet in präzisem Englisch (**~45%–65% Output-Ersparnis**), und das Lite-Modell übersetzt **wortgetreu ohne Zusammenfassung** (Code und Pfade bleiben unverändert).
- **Unabhängige Antwortlänge (`/pdistill output level L0|L1|L2|L3`):** Z. B. extrem kurzer Input (`L3`) mit ausführlicher Antwort (`L0/L1`).

| Modus | Output Hauptmodell | Lite-Übersetzung | Kosten / Kontingent | Ideal für |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Standard)* | ~600 lokale Tokens (100 % hoher Tarif) | 0 | Reguläre Kosten, am schnellsten | Kurze Antworten |
| **`output_translate: true`** *(Add-on)* | ~250 EN-Tokens (**-58 % Haupt-Output**) | ~250 In + ~600 Out (10–30× günstiger oder **`agy` gratis**) | **Effektiv ~40–58 % günstiger** (+1–2s) | Lange Erklärungen, API-Budget |

### 3. Add-on 2: Externe & Cloud-Lite-Modelle (`provider`)

| Anbieter | `provider`-Wert | Standard-Lite-Modell | API-Key / Env-Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Kostenlos über `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Kein Key nötig (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Komprimierungsstufen (`L1` Standard — 100 % Bedeutungserhalt)

| Stufe | Modus | Verhalten |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Exakte technische Übersetzung ins Englische ohne Auslassung |
| **`L1`** | **Balanced *(Standard)*** | Prägnantes Englisch; behält alle Pfade, Fehler und Edge Cases |
| **`L2`** | **Key Bullets** | Strukturiert in 3–5 Stichpunkte mit allen Anforderungen |
| **`L3`** | **Ultra Short** | 1–3 Zeilen (Antwortlänge wird separat über `output_level` gesteuert) |

## Wichtige Befehle & Terminal-Statistiken

```text
/pdistill <prompt>                   # Sofort komprimieren und ausführen
/pdistill set L0|L1|L2|L3            # Input-Level setzen
/pdistill target en|same             # en = EN-Übersetzung + Komprimierung | same = Originalsprache
/pdistill output on|off              # Add-on für wörtliche Output-Übersetzung ein-/ausschalten
/pdistill output level L0|L1|L2|L3   # Antwortlänge unabhängig vom Input festlegen
/pdistill output lang de|th|auto     # Zielsprache für Output-Übersetzung setzen
/pdistill provider <name>            # Cloud- oder Local-Anbieter wählen
/pdistill auto | manual              # Zwischen Auto- und Manual-Modus wechseln
/pdistill stats | log                # Tägliche/wöchentliche/monatliche Sparstatistiken anzeigen
raw: <prompt>                        # pdistill für eine Nachricht überspringen
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Vollständige Statistik (Tag/Woche/Monat)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Nur täglich (oder weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # Letzte 10 Einträge
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Kompakte 1-Zeilen-Statusleiste
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Skill aktualisieren (Konfig & Statistik bleiben)
```

### ChatGPT & Gemini Apps + Deinstallation
- **ChatGPT / Gemini:** Kopieren Sie [`APP_PROMPT.md`](APP_PROMPT.md) in Custom Instructions oder ein Gem und nutzen Sie `/pdistill <prompt>`.
- **Aktualisieren:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Deinstallation (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
