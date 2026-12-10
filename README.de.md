# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Sprachen:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | **Deutsch** | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Schreiben Sie Prompts in Ihrer eigenen Sprache. Ihr Hauptmodell bekommt eine kurze englische Spezifikation.**

`pdistill` macht aus einem Prompt auf Thai, Chinesisch, Japanisch, Arabisch, Russisch oder in weitschweifigem Englisch eine strukturierte technische Spezifikation, mithilfe eines kleinen Modells nebenbei.

- **Streicht Füllwörter:** Begrüßungen, Höflichkeitsfloskeln und Wiederholungen entfallen (ab Stufe `L1`). Anforderungen, Dateipfade und Fehlerdetails bleiben erhalten.
- **Token-Kontrolle:** Eingabe- und Antwortstufe getrennt einstellen. Sehr kurze Prompts können länger werden. *Im Auto-Modus im Chat erhält das Hauptmodell weiterhin Ihre ursprüngliche Nachricht und lädt den Skill.*
- **Kein Modellwechsel:** `/model` wird nie ausgeführt, Ihr Prompt Cache bleibt also erhalten.
- **Funktioniert mit:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi und Trae.

**Autor:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **Lizenz:** Apache-2.0

---

## Schnellinstallation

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

### Installationsoptionen
```bash
npx prompt-distill-skill --manual                                            # Läuft nur bei /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: eigene Ausgabeübersetzung aktivieren
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Nur für erkannte CLIs/Apps installieren
npx prompt-distill-skill --doctor                                            # Installationen, Berechtigungen & Konflikte prüfen
npx prompt-distill-skill --uninstall [--purge]                               # Skills & Auto-Regeln sauber entfernen
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # Bestimmte CLIs
```

---

## Architektur & Ablauf

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Bildschirmfotos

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

## Vorschau (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku`-Subprozess)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & `-s`-Statistik)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Was installiert wird

- **Konfiguration:** `~/.pdistill/config.json`, gemeinsam für alle CLIs. Standardwerte: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Auto-Regel:** wird einmalig zu `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` und `QWEN.md` hinzugefügt.
- **Statistiken:** `~/.pdistill/stats.json` und `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Tool | Skill-Ordner |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (und der Datenordner der App, falls installiert) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## So funktioniert es

### Destillation der Eingabe

Thai- und CJK-Text kann 2–3× mehr Tokens benötigen als Englisch. `pdistill` übersetzt und komprimiert ihn mit einem kleinen Modell in einem separaten Prozess:

| Sie nutzen | Kleines Modell |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, mit Rückfall auf `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` oder Ihr Cloud-Anbieter |

Um Ihr Haiku-Kontingent zu schonen, wählen Sie Gemini 4 Hydrogen über die `agy` CLI: bei der Erstinstallation, mit `--provider=agy` oder mit `/pdistill provider agy`.

Jeder Lauf zeigt, was er eingespart hat:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Bildverweise und Dateipfade bleiben bei ihrem Schritt, und zusammengesetzte Anfragen werden in nummerierte Aufgaben aufgeteilt.

### Ausgabeübersetzung (optional)

Ausgabe-Tokens kosten bei Spitzenmodellen 3–5× mehr als Eingabe-Tokens. Aktivieren Sie die Funktion mit `/pdistill output on`: Das Hauptmodell antwortet auf Englisch, dann übersetzt das kleine Modell die gesamte Antwort ohne Zusammenfassen in Ihre Sprache.

Ist sie deaktiviert (Standard), antwortet das Hauptmodell in Ihrer Sprache und `pdistill` lässt die Ausgabe unverändert.

Die Antwortlänge wird getrennt von der Eingabestufe eingestellt: `/pdistill output level L0|L1|L2|L3`.

**Gemessen:** Derselbe Fehlerbericht hatte auf Claude Sonnet 5.5 auf Thai 98 Token, auf Englisch 42 (auf Gemini Flash 33 und 30), Dezember 2026. Ob das Übersetzen der Antworten Geld spart, hängt vom Modell und der Antwortlänge ab; auch die Übersetzung kostet Token.

**Früher Benchmark (kleine Stichprobe):** Englische Antworten brauchten 24–50 % weniger Output-Tokens des Hauptmodells als thailändische. Die Rückübersetzung lohnt sich nur, wenn das kleine Modell deutlich billiger ist. Lassen Sie sie aus, bis Sie es selbst messen. Tabellen und Grenzen: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Weitere Anbieter

`distill.py` benötigt keine Python-Pakete. Wählen Sie einen Anbieter mit `/pdistill provider <name>`:

| Anbieter | `provider` in der Konfiguration | Standard-Lite-Modell | Authentifizierung / Umgebungsvariable |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ optional `CLOUDFLARE_GATEWAY_ID`) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Keine (`LOCAL_LLM_BASE` optional) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Beispiel mit Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API-Schlüssel:** Übergeben Sie sie als Umgebungsvariablen. `pdistill` schreibt sie nicht in seine Konfiguration und schwärzt Geheimnisse in seinem Verlauf. Ganz ohne Schlüssel nutzen Sie `--provider=agy` oder `--provider=local`.

---

## Verwendung

### Komprimierungsstufen (`L1` Standard)
| Stufe | Modus | Verhalten |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Genaue technische Übersetzung ins Englische, ohne Details auszulassen. |
| **`L1`** | **Balanced *(Standard)*** | Prägnantes Englisch mit leichter Komprimierung; behält alle Pfade, Fehler und Randfälle. |
| **`L2`** | **Key Bullets** | Gegliedert in 3–5 knappe englische Stichpunkte, die jede Anforderung bewahren. |
| **`L3`** | **Ultra Short** | Verdichtet auf 1–3 äußerst kompakte Zeilen (die Antwortlänge wird separat über `output_level` eingestellt). |

### Befehle im Chat & in der CLI
```text
/pdistill <prompt>             # Sofort ausführen (im Auto- und im manuellen Modus)
/pdistill L0|L2|L3 <prompt>    # Komprimierungsstufe für einen Prompt überschreiben
/pdistill set L0|L1|L2|L3      # Standardstufe in ~/.pdistill/config.json setzen
/pdistill target en|same       # en = ins EN übersetzen + komprimieren (Standard) | same = nur komprimieren
/pdistill output on|off        # Add-on Ausgabeübersetzung ein-/ausschalten
/pdistill show on|off          # Englische Version deines Prompts anzeigen, zum Prüfen oder Englischlernen (standardmäßig aus). Claude Code: der Hook zeigt sie vom kleinen Modell, ohne Mehrkosten. Andere CLIs: das Hauptmodell gibt sie aus, das kostet zusätzliche OUTPUT-Tokens zum Output-Preis des Modells (je nach Anbieter und Modell verschieden)
/pdistill trigger list|add|rm  # Trigger-Wörter: list | add <Wort> | rm <Wort> (Datei- und Web-Aufgaben ohne Tokens, siehe Word-trigger)
/pdistill output level L0|L1|L2|L3  # Ausführlichkeit der Antwort unabhängig von der Eingabestufe setzen
/pdistill output lang <code>   # Zielsprache der Ausgabeübersetzung setzen (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Backend-Anbieter setzen (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Zwischen automatischem Hintergrundmodus und nur /pdistill wechseln
/pdistill log                  # Letzter Destillations-Verlauf
/pdistill stats daily|weekly|monthly  # Einsparung pro Tag / Woche / Monat
/pdistill status               # Einstellungen: Provider, Lite-Modelle, Statusleiste, Hook
/pdistill usage                # Gesparte Tokens heute / gestern / Woche / Monat / letzte 7 Tage
/pdistill stats                # Aktivität: Serien, aktivster Tag
/pdistill config               # Stufen, Sprache, Ausgabeübersetzung
/pdistill tools                # Gesparte Tokens je Tool (Claude Code, agy ...)
/pdistill stats today|yesterday  # Gesparte Tokens heute / gestern
/pdistill help                 # Liste aller Befehle
/pdistill reset               # Statistik und Verlauf löschen (Backup bleibt)
/pdistill statusline on|off   # Statusleiste in Claude Code, agy, Qwen CLI ein- oder ausblenden
/pdistill hook on|off         # Jeden nicht-englischen Prompt automatisch destillieren und zählen (nur Claude Code; neue Sitzung öffnen)
raw: <prompt>                  # pdistill für eine einzelne Nachricht umgehen
```

Statistiken im Terminal, Add-on Ausgabeübersetzung & Verlauf (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Gesamt + Aufschlüsselung nach Tag / Woche / Monat
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Nur nach Tagen (auch: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Letzter Verlauf (10 Einträge)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Kompakte 1-zeilige Statusleiste (mit heutigen Einsparungen)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Add-on Ausgabeübersetzung aktivieren
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Meta-Prompt ansehen, ohne ein LLM aufzurufen
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Skills automatisch aktualisieren (Konfiguration & Statistiken bleiben)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Auf neuere Version prüfen
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Hilfe
```

| Wo die Statistik erscheint | CLI |
|---|---|
| Statusleiste (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Letzte Zeile jeder Antwort oder `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, weitere (keine benutzerdefinierte Statuszeile) |


### Desktop- und Web-Apps

Diese führen nur die Anweisungen aus, nicht `distill.py`. Im Chat von Gemini und ChatGPT gibt es keinen Befehl `/pdistill`: Bitten Sie in normalen Worten darum.

- **ChatGPT:** Fügen Sie [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) unter Settings → Personalization → Custom Instructions ein.
- **Gemini (Web und Mac-App):** Gehen Sie auf [gemini.google.com](https://gemini.google.com/) zu Customize (oder More) → Skills → Upload und wählen Sie [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Oder fügen Sie `APP_PROMPT.md` in ein neues Gem ein.
- **Claude-App, Tab Chat:** Laden Sie `SKILL.md` unter [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities) hoch oder fügen Sie `APP_PROMPT.md` in ein Projekt ein.
- **Claude-App, Tab Code** (kostenpflichtige Tarife): übernimmt den installierten Skill automatisch.

### Aktualisieren und deinstallieren

Beim Aktualisieren bleiben Konfiguration und Statistiken erhalten.

| Installiert mit | Aktualisieren | Deinstallieren |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | Installationsbefehl erneut ausführen | `npx prompt-distill-skill --uninstall --purge` (benötigt Node.js) |

Sie können auch bei jeder Installationsart mit `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code) aktualisieren.

Ohne Node.js löschen Sie die Dateien von Hand und entfernen dann den Block `PDISTILL_AUTO_RULE` aus Ihrer `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` oder `QWEN.md`.

Skill-Dateien entfernen (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Skill-Dateien entfernen (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Autor & Maintainer:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: Aufgaben ohne Tokens

Mit einem Trigger-Wort (Standard `in folder` / `ในโฟลเดอร์`) im Prompt werden Datei- und Web-Aufgaben von reinem Python erledigt, ohne das Hauptmodell (0 Tokens, Prompt-Cache bleibt unberührt). Was der Code nicht kennt, geht an das kleinste Modell, nur lesend. Beispiele: `find class LoginForm in folder`, `zip src in folder`. Verwaltung: `/pdistill trigger list|add|rm`. Vollständige Tabelle: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
