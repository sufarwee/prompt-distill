# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Langues :** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | **Français** | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Économie maximale de Tokens et de Budget — sans changer de modèle ni perdre le sens original.**  
> Que vous écriviez dans votre **langue locale** (français, thaï, chinois, arabe, etc.) ou en **anglais narratif** sans préciser les noms exacts de classes ou de fichiers, `pdistill` transforme votre demande en **spécifications techniques concises** (`L0–L3`), **en préservant 100 % de l'intention** et en gardant le Prompt Cache intact.

- **~40%–75% d'économies en entrée & ~45%–65% en sortie :** Supprime le superflu tout en conservant chaque contrainte, chemin de fichier et cas limite. *Le chiffre en entrée est une estimation pour le seul texte du prompt : en mode auto, le modèle principal reçoit toujours le message original et charge le skill.*
- **Sous-processus léger sûr pour le Cache :** Ne change jamais `/model` — délègue à `haiku`, Gemini `flash-lite` gratuit, `qwen-turbo` ou Local LLM.
- **11+ CLI & Fournisseurs Cloud :** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Auteur :** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Dépôt :** https://github.com/sufarwee/prompt-distill • **Licence :** Apache-2.0

---

## Installation Rapide (3 Méthodes Principales + 1 Alternative)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Coller → Entrée → `y` → `1` → `1` → Terminé*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Coller → Entrée → `1` → `1` → Terminé*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Coller → Entrée → `1` → `1` → Terminé*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Coller → Entrée → `1` → `1` → Terminé*

```bash
# Options supplémentaires
npx prompt-distill-skill --manual            # Mode manuel : actif uniquement avec /pdistill
npx prompt-distill-skill --output-translate  # Activer l'Add-on de traduction des réponses
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Utiliser Gemini flash-lite gratuit via agy CLI
```

---

## Architecture & Exemples Réels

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

## Aperçu (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Ce que vous obtenez après installation

- **Configuration centrale :** `~/.pdistill/config.json` (partagée entre tous les CLI ; par défaut `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Compétences (`SKILL.md` + `distill.py`) :** Installées pour Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI et Trae.
- **Statistiques & Historique :** Suit les économies cumulées, **quotidiennes (7 jours), hebdomadaires (4 semaines) et mensuelles (6 mois)** dans `~/.pdistill/stats.json` et `~/.pdistill/history.jsonl`.

---

## Fonctionnalités Clés & Add-ons (Extra Settings)

### 1. Cœur : Distillation d'Entrée (Toute Langue → Anglais Technique)
- Les langues non anglaises consomment 2–3× plus de tokens. `pdistill` traduit et condense l'entrée via un sous-processus léger sans changer `/model`, préservant le Prompt Cache à 100 %.

### 2. Add-on 1 : Contrôle de Sortie (`output_translate` & `output_level`)
- **Pourquoi ?** Les tokens de sortie des modèles phares (Opus / Sonnet / GPT-4o / Qwen-Max) coûtent **3–5× plus cher** que l'entrée, et répondre directement dans une langue locale consomme **2–3×** plus que l'anglais.
- **Désactivé (`output_translate: false`, Défaut) :** Le modèle principal répond directement dans **votre langue d'origine** sans latence ajoutée.
- **Activé (`/pdistill output on`) :** Le modèle principal répond en anglais concis (**~45%–65% d'économie en sortie**), puis le modèle léger traduit **littéralement sans résumer** (code et chemins conservés).
- **Longueur de réponse indépendante (`/pdistill output level L0|L1|L2|L3`) :** Ex. : entrée `L3` (ultra-courte) avec réponse `L0/L1` (détaillée).

| Mode | Sortie Modèle Principal | Traduction Modèle Léger | Impact Coût / Quota | Idéal pour |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Défaut)* | ~600 tokens locaux (100 % tarif élevé) | 0 | Coût standard, plus rapide | Réponses courtes |
| **`output_translate: true`** *(Add-on)* | ~250 tokens EN (**-58 % sortie principale**) | ~250 entrée + ~600 sortie (10–30× moins cher ou **`agy` gratuit**) | **Économie réelle ~40–58 %** (+1–2s) | Longues explications, budget API |

### 3. Add-on 2 : Routage vers Modèles Légers Externes & Cloud (`provider`)

| Fournisseur | Valeur `provider` | Modèle Léger par Défaut | Clé API / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Gratuit via `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Aucune clé (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Niveaux de Compression (`L1` Défaut — 100 % du Sens Préservé)

| Niveau | Mode | Comportement |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traduction technique anglaise exacte sans aucune omission |
| **`L1`** | **Balanced *(Défaut)*** | Anglais concis ; conserve chemins de fichiers, erreurs et cas limites |
| **`L2`** | **Key Bullets** | Structuré en 3–5 points clés conservant chaque exigence |
| **`L3`** | **Ultra Short** | 1–3 lignes (la longueur de réponse se règle à part via `output_level`) |

## Commandes Principales & Statistiques Terminal

```text
/pdistill <prompt>                   # Compresser et exécuter immédiatement
/pdistill set L0|L1|L2|L3            # Définir le niveau d'entrée
/pdistill target en|same             # en = traduire EN + compresser | same = langue d'origine
/pdistill output on|off              # Activer/désactiver l'Add-on de traduction littérale
/pdistill output level L0|L1|L2|L3   # Régler la longueur des réponses indépendamment de l'entrée
/pdistill output lang fr|th|auto     # Définir la langue cible en sortie
/pdistill provider <name>            # Choisir le fournisseur cloud/local
/pdistill auto | manual              # Basculer entre mode auto et manuel
/pdistill stats | log                # Voir les statistiques quotidiennes/hebdomadaires/mensuelles
raw: <prompt>                        # Ignorer pdistill pour un message
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Statistiques complètes (jour/semaine/mois)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Quotidien uniquement (ou weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 10 derniers historiques
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Barre d'état sur 1 ligne
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Mettre à jour (conserve config et stats)
```

### Applications ChatGPT & Gemini + Désinstallation
- **ChatGPT / Gemini :** Copiez les instructions depuis [`APP_PROMPT.md`](APP_PROMPT.md) dans Custom Instructions ou un Gem puis tapez `/pdistill <prompt>`.
- **Mise à jour :** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Désinstallation (macOS / Linux) :** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
