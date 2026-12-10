# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Langues :** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | **Français** | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Rédigez vos prompts dans votre langue. Votre modèle principal reçoit une courte spécification en anglais.**

`pdistill` transforme un prompt en thaï, chinois, japonais, arabe, russe ou en anglais verbeux en une spécification technique structurée, à l'aide d'un petit modèle exécuté à côté.

- **Supprime les mots de remplissage :** salutations, formules de politesse et répétitions sont retirées (à partir du niveau `L1`). Les exigences, les chemins de fichiers et les détails d'erreur sont conservés.
- **Maîtrise des tokens :** réglez séparément le niveau d'entrée et celui de la réponse. Les prompts très courts peuvent s'allonger. *En mode automatique dans le chat, le modèle principal reçoit toujours votre message d'origine et charge la skill.*
- **Aucun changement de modèle :** il n'exécute jamais `/model`, votre prompt cache est donc préservé.
- **Compatible avec :** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi et Trae.

**Auteur :** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Dépôt :** https://github.com/sufarwee/prompt-distill • **Licence :** Apache-2.0

---

## Installation rapide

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

### Options d'installation
```bash
npx prompt-distill-skill --manual                                            # S'exécute uniquement avec /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on : activer la traduction de sortie personnalisée
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Installer uniquement pour les CLI/applications détectés
npx prompt-distill-skill --doctor                                            # Vérifier les installations, permissions et conflits
npx prompt-distill-skill --uninstall [--purge]                               # Supprimer proprement les skills et les règles automatiques
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # CLI spécifiques
```

---

## Architecture et fonctionnement

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Captures d'écran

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

## Aperçu (Claude Code et Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + sous-processus `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` et statistiques `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Ce qui est installé

- **Configuration :** `~/.pdistill/config.json`, partagée par tous les CLI. Valeurs par défaut : `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Règle automatique :** ajoutée une seule fois à `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` et `QWEN.md`.
- **Statistiques :** `~/.pdistill/stats.json` et `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Outil | Dossier du skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (et le dossier de données de l'application, si elle est installée) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Fonctionnement

### Distillation de l'entrée

Un texte en thaï ou en CJK peut consommer 2 à 3 fois plus de tokens qu'en anglais. `pdistill` le traduit et le compresse avec un petit modèle dans un processus séparé :

| Vous utilisez | Petit modèle |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, avec repli sur `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` ou votre fournisseur cloud |

Pour économiser votre quota Haiku, choisissez Gemini 4 Hydrogen via `agy` CLI à la première installation, avec `--provider=agy` ou avec `/pdistill provider agy`.

Chaque exécution indique ce qu'elle a économisé :

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Les références d'images et les chemins de fichiers restent attachés à leur étape, et les demandes composées sont découpées en tâches numérotées.

### Traduction de la sortie (facultatif)

Sur les modèles phares, les tokens de sortie coûtent 3 à 5 fois plus que les tokens d'entrée. Activez cette fonction avec `/pdistill output on` : le modèle principal répond en anglais, puis le petit modèle traduit la réponse entière dans votre langue, sans la résumer.

Lorsqu'elle est désactivée (par défaut), le modèle principal répond dans votre langue et `pdistill` ne touche pas à la sortie.

La longueur des réponses se règle indépendamment du niveau d'entrée : `/pdistill output level L0|L1|L2|L3`.

**Mesuré :** un même rapport de bug comptait sur Claude Sonnet 5.5 98 tokens en thaï et 42 en anglais (33 et 30 sur Gemini Flash), décembre 2026. Traduire les réponses fait économiser ou non selon le modèle et leur longueur ; la traduction coûte aussi des tokens.

**Benchmark préliminaire (petit échantillon) :** les réponses en anglais ont utilisé 24 % à 50 % de tokens de sortie en moins du modèle principal que celles en thaï. La retraduction n'est rentable que si le petit modèle est bien moins cher. Laissez-la désactivée tant que vous n'avez pas mesuré. Tableaux et limites : [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Autres fournisseurs

`distill.py` ne nécessite aucun paquet Python. Choisissez un fournisseur avec `/pdistill provider <name>` :

| Fournisseur | `provider` dans la configuration | Modèle léger par défaut | Authentification / variable d'environnement |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` facultatif) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Aucune (`LOCAL_LLM_BASE` facultatif) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Exemple avec Alibaba Cloud :
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **Clés API :** transmettez-les par variables d'environnement. `pdistill` ne les écrit pas dans sa configuration et masque les secrets dans son historique. Pour vous passer de clé, utilisez `--provider=agy` ou `--provider=local`.

---

## Utilisation

### Niveaux de compression (`L1` par défaut)
| Niveau | Mode | Comportement |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traduction technique fidèle en anglais, sans omettre aucun détail. |
| **`L1`** | **Balanced *(Par défaut)*** | Anglais net avec compression légère ; conserve tous les chemins, erreurs et cas limites. |
| **`L2`** | **Key Bullets** | Structuré en 3 à 5 puces concises en anglais préservant chaque exigence. |
| **`L3`** | **Ultra Short** | Condensé en 1 à 3 lignes ultra-compactes (la longueur des réponses se règle à part avec `output_level`). |

### Commandes dans le chat et le CLI
```text
/pdistill <prompt>             # Exécuter immédiatement (en mode auto comme manuel)
/pdistill L0|L2|L3 <prompt>    # Changer le niveau de compression pour un seul prompt
/pdistill set L0|L1|L2|L3      # Définir le niveau par défaut dans ~/.pdistill/config.json
/pdistill target en|same       # en = traduire en EN + compresser (par défaut) | same = compresser seulement
/pdistill output on|off        # Activer/désactiver l'add-on de traduction de sortie
/pdistill show on|off          # Affiche la version anglaise de votre prompt, pour la vérifier ou apprendre l'anglais (désactivé par défaut). Claude Code : le hook l'affiche via le petit modèle, sans surcoût. Autres CLI : le modèle principal l'écrit, ce qui coûte des tokens de SORTIE supplémentaires au tarif de sortie du modèle (variable selon le fournisseur et le modèle)
/pdistill trigger list|add|rm  # Mots déclencheurs : list | add <mot> | rm <mot> (tâches fichiers et web sans tokens, voir Word-trigger)
/pdistill output level L0|L1|L2|L3  # Régler la verbosité des réponses indépendamment du niveau d'entrée
/pdistill output lang <code>   # Définir la langue cible de la traduction de sortie (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Définir le fournisseur backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Basculer entre le mode auto en arrière-plan et /pdistill seul
/pdistill log                  # Historique récent
/pdistill stats daily|weekly|monthly  # Économies par jour / semaine / mois
/pdistill status               # Réglages : fournisseur, modèles légers, barre d'état, hook
/pdistill usage                # Tokens économisés aujourd'hui / hier / semaine / mois / 7 derniers jours
/pdistill stats                # Activité : séries, jour le plus actif
/pdistill config               # Niveaux, langue, traduction de sortie
/pdistill tools                # Tokens économisés par outil (Claude Code, agy ...)
/pdistill stats today|yesterday  # Tokens économisés aujourd'hui / hier
/pdistill help                 # Liste de toutes les commandes
/pdistill reset               # Effacer stats et historique (sauvegarde conservée)
/pdistill statusline on|off   # Afficher ou masquer la barre d'état dans Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Distiller et compter automatiquement chaque prompt non anglais (Claude Code uniquement ; ouvrir une nouvelle session)
raw: <prompt>                  # Contourner pdistill pour un seul message
```

Statistiques en terminal, add-on de traduction de sortie et historique (`distill.py`) :
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Total + détail par jour / semaine / mois
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Détail par jour uniquement (aussi : weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Historique récent (10 derniers)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Barre d'état compacte sur 1 ligne (avec les économies du jour)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Activer l'add-on de traduction de sortie
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Prévisualiser le méta-prompt sans appeler de LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Mise à jour automatique des skills (conserve config et statistiques)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Vérifier si une version plus récente existe
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Aide
```

| Où voir les statistiques | CLI |
|---|---|
| Barre d'état (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Dernière ligne de chaque réponse ou `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, autres (pas de ligne d'état personnalisable) |


### Applications de bureau et web

Elles exécutent uniquement les instructions, pas `distill.py`. Le chat Gemini et ChatGPT n'a pas de commande `/pdistill` : demandez-le en langage courant.

- **ChatGPT :** collez [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) dans Settings → Personalization → Custom Instructions.
- **Gemini (web et application Mac) :** sur [gemini.google.com](https://gemini.google.com/), allez dans Customize (ou More) → Skills → Upload et choisissez [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Ou collez `APP_PROMPT.md` dans un nouveau Gem.
- **Application Claude, onglet Chat :** téléversez `SKILL.md` dans [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), ou collez `APP_PROMPT.md` dans un Projet.
- **Application Claude, onglet Code** (offres payantes) : détecte automatiquement le skill installé.

### Mise à jour et désinstallation

La mise à jour conserve votre configuration et vos statistiques.

| Installé avec | Mise à jour | Désinstallation |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | relancez la commande d'installation | `npx prompt-distill-skill --uninstall --purge` (nécessite Node.js) |

Vous pouvez aussi mettre à jour n'importe quelle installation avec `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Sans Node.js, supprimez les fichiers à la main, puis retirez le bloc `PDISTILL_AUTO_RULE` de votre `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` ou `QWEN.md`.

Supprimer les fichiers du skill (macOS / Linux)  (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Supprimer les fichiers du skill (Windows PowerShell)  (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Auteur et mainteneur :** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger : tâches sans tokens

Avec un mot déclencheur (par défaut `in folder` / `ในโฟลเดอร์`) dans votre prompt, les tâches fichiers et web sont traitées par du Python pur sans appeler le modèle principal (0 token, cache du prompt intact). Ce que le code ne reconnaît pas va au plus petit modèle, en lecture seule. Exemples : `find class LoginForm in folder`, `zip src in folder`. Gestion : `/pdistill trigger list|add|rm`. Tableau complet : [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
