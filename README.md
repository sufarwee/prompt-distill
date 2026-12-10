# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Languages:** **EN** | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Prompt in your own language. Your main model gets a short English spec.**

`pdistill` turns a prompt in Thai, Chinese, Japanese, Arabic, Russian, or long-winded English into a structured technical spec, using a small model on the side.

- **Cuts filler words:** greetings, politeness, and repetition are dropped (level `L1` and up). Requirements, file paths, and error details stay.
- **Token control:** set the input level and the reply level separately. Very short prompts can come out longer. *In chat auto mode the main model still receives your original message and loads the skill.*
- **No model switching:** it never runs `/model`, so your prompt cache survives.
- **Works with:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi, and Trae.

**Author:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **License:** Apache-2.0

---

## Quick Install

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Paste → Enter → `y` → `1` → `1` → Done*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Paste → Enter → `1` → `1` → Done*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Paste → Enter → `1` → `1` → Done*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Paste → Enter → `1` → `1` → Done*

### Install Options
```bash
npx prompt-distill-skill --manual                                            # Run only on /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: enable custom output translation
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Only install for detected CLIs/Apps
npx prompt-distill-skill --doctor                                            # Verify installs, permissions & conflicts
npx prompt-distill-skill --uninstall [--purge]                               # Remove skills & auto-rules cleanly
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # Specific CLIs
```

---

## Tested status and help wanted

I (the author) only have some of these tools. Please test the rest and send the results back so pdistill can improve.

| Status | Tools |
|---|---|
| Verified with the 1.14 commands (`/pdistill status`, stats, tools) | Claude Code, OpenCode, Antigravity (`agy`), Codex CLI (`codex exec`) |
| Worked in earlier versions (screenshots above), new commands not re-tested | Gemini CLI, Codex app, JCode, DeepSeek Harness |
| Never tested (no binary or account here) | Qwen CLI, `dsh`, GLM CLI, Kimi CLI, Trae |

**How to help:** install, open a new session, then run `/pdistill status`, `/pdistill help`, and send one non-English prompt. Open an issue at https://github.com/sufarwee/prompt-distill/issues with: tool and version, OS, terminal (iTerm2, Ghostty, WezTerm, Terminal.app, Windows Terminal), what you typed, what you saw (paste or screenshot), and what you expected. Known gaps to watch for: the status table not appearing, a permission prompt, or the "tools" tab naming the wrong CLI.

## Architecture & Workflow

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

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

## Preview (Claude Code & Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & `-s` stats)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## What Gets Installed

- **Config:** `~/.pdistill/config.json`, shared by all CLIs. Defaults: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Auto rule:** added once to `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `QWEN.md`.
- **Stats:** `~/.pdistill/stats.json` and `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Tool | Skill folder |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (and the app's data folder, if installed) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## How It Works

### Input distillation

Thai and CJK text can take 2–3× more tokens than English. `pdistill` translates and compresses it with a small model in a separate process:

| You use | Small model |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, falling back to `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` or your cloud provider |

To save your Haiku quota, choose Gemini 4 Hydrogen through the `agy` CLI at first install, with `--provider=agy`, or with `/pdistill provider agy`.

Each run shows what it saved:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Image references and file paths stay with their step, and compound requests are split into numbered tasks.

### Output translation (optional)

Output tokens on flagship models cost 3–5× more than input tokens. Turn this on with `/pdistill output on`: the main model answers in English, then the small model translates the whole answer, without summarizing, into your language.

When it is off (the default), the main model replies in your language and `pdistill` leaves the output alone.

Reply length is set separately from the input level: `/pdistill output level L0|L1|L2|L3`.

**Measured:** one identical bug report was 98 tokens in Thai and 42 in English on Claude Sonnet 5.5 (33 and 30 on Gemini Flash), December 2026. Whether translating replies saves money depends on your model and reply length; the translation step costs tokens too.

Keep it off unless you measure a gain on your own usage. Early benchmark below.

### Benchmark: does answering in English save tokens? (early, small)

Thai prompts, 5 identical questions (2 for the two newest rows), one run each, December 2026. Compared the same distilled prompt answered in Thai (the default) against answered in English. Output tokens of the main model:

| Main model (CLI) | Thai answer | English answer | English saves | Translate step (small model output) |
|---|---|---|---|---|
| Opus (Claude Code) | 6,215 | 4,151 | 33% | 20,083 (haiku) |
| haiku (Claude Code) | 10,565 | 5,705 | 46% | 20,083 (haiku) |
| Gemini 4 Carbon Medium (agy) | 5,514 | 4,217 | 24% | 4,351 (Hydrogen Low) |
| Gemini 4 Carbon High (agy), 2 prompts | 4,185 | 2,080 | 50% | 856 (Hydrogen Low) |
| Fable (Claude Code), 2 prompts | 1,572 | 1,108 | 30% | 3,833 (haiku) |

What it means:
- An English answer always used fewer main-model output tokens. Thai text costs more tokens than the same English text.
- Translating the answer back adds a second model call. It pays off only when the small model is much cheaper than the main one. With a cheap main model (haiku) it cost about 140% more overall; with Opus the net saving was about 8% (may be noise); with Fable the translate step cost almost nothing, but the dollar figures are unreliable (prompt-cache writes distort them).
- Prompt-side savings are small (about 20 to 60 estimated tokens per message). The status bar numbers are estimates from character counts, not a real tokenizer.

Limits: tiny sample, single runs, thinking tokens vary a lot, short chat questions only (not long agent sessions). Alibaba Cloud (Qwen) is not measured yet. Full tables, setup and raw data: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md).

### Other providers

`distill.py` needs no Python packages. Pick a provider with `/pdistill provider <name>`:

| Provider | Config `provider` | Default Lite Model | Auth / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ optional `CLOUDFLARE_GATEWAY_ID`) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | None (`LOCAL_LLM_BASE` optional) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Example on Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API keys:** pass them as environment variables. `pdistill` does not write them to its config, and it redacts secrets in its history. For no key at all, use `--provider=agy` or `--provider=local`.

---

## Word-trigger: file and web-dev chores that cost no tokens

Put a trigger word (default `in folder` or `ในโฟลเดอร์`) in a prompt and the hook answers it **without calling your main model**: no main-model tokens, and your 5-minute and 1-hour prompt cache stays untouched. It needs the hook (`/pdistill hook on`). Start a prompt with `raw:` to skip it. Manage the words with `/pdistill trigger list|add <word>|rm <word>`; the installer asks whether to turn it on.

**Zero tokens (plain Python, any provider, read-only except zip/unzip):**

| You type | It does |
|---|---|
| `find file notes in folder` | files whose name contains `notes` |
| `find class LoginForm in folder` | `class`/`interface`/`struct` definitions |
| `หาคำว่า ส่งฟอร์ม ในโฟลเดอร์นี้อยู่ไฟล์ไหน` or `"ส่งฟอร์ม" in folder` | every line with that text, path and line number |
| `find css class btn-primary in folder` | where `.btn-primary` is defined (css/scss/less) and where it is used |
| `find div class card in folder` | `<div class="card">` (any tag: span, a, button, li, h1...) |
| `find id top in folder` | `id="top"` and `#top {` |
| `find component Navbar in folder` | definition and `<Navbar` uses |
| `find function submitForm in folder` | `function` / `def` / arrow-function definitions |
| `find api /api/users in folder` | where that route or URL string appears |
| `find env DATABASE_URL in folder` | `.env` and code that reads it |
| `who imports Navbar in folder` | `import` / `require` / `from` lines |
| `find event click in folder` | `onClick=`, `addEventListener('click'`, `@click` |
| `img without alt in folder` | `<img>` tags with no `alt` |
| `find meta description in folder` | `<meta name="description">` |
| `find package axios in folder` | `package.json`, `pyproject.toml`, `requirements.txt` ... |
| `list todo in folder` | `TODO` / `FIXME` lines |
| `list files in folder` | tree, 3 levels deep |
| `recent files in folder` / `largest files in folder` | 20 newest / biggest files |
| `how many files in folder` | total and top 10 extensions |
| `files older than 30 days in folder` | report only; **you** decide what to delete |
| `all .css in folder` | every file with that extension |
| `zip src in folder` / `unzip src.zip in folder` | new `.zip` / new folder, never overwrites; skips `.git`, `node_modules` |
| `/pdistill status`, `stats`, `help`, `commands`, `log` | the screen, from the hook |

Anything else with a trigger word (for example "which image shows a red hat in folder") goes to the smallest model, read-only: Haiku on Claude Code, `gpt-5.6-luna` on Codex (the free-plan model; set `word_trigger_model` to change). `agy` is not working yet: headless mode refuses its shell commands. If the lite model fails, the prompt goes to your main model as normal, so nothing is lost.

Limits: regex on one line at a time, so tags split over several lines and class names built in code (`"btn-" + type`) are missed. Results are capped at 50 lines; files over 2 MB and non-text files are skipped. It never deletes or moves anything.

**Adding a chore** (see `CONTRIBUTING.md`): write `fn(m, text, cwd) -> str` in `skills/pdistill/scripts/distill.py` and add one `(regex, fn)` row to `CHORES`.

## How to Use

### Compression Levels (`L1` Default)
| Level | Mode | Behavior |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Accurate technical English translation without omitting any detail. |
| **`L1`** | **Balanced *(Default)*** | Crisp English with light compression; keeps all paths, errors, and edge cases. |
| **`L2`** | **Key Bullets** | Structured into 3–5 concise English bullet points preserving every requirement. |
| **`L3`** | **Ultra Short** | Distilled into 1–3 ultra-compact lines (reply length is set separately by `output_level`). |

### In-Chat & CLI Commands
```text
/pdistill <prompt>             # Run immediately (works in both auto & manual modes)
/pdistill L0|L2|L3 <prompt>    # Override compression level for one prompt
/pdistill set L0|L1|L2|L3      # Set default level in ~/.pdistill/config.json
/pdistill target en|same       # en = translate to EN + compress (default) | same = compress only
/pdistill output on|off        # Toggle output translation add-on
/pdistill show on|off          # Show the English version of your prompt, to check it or learn English (off by default). Claude Code: shown by the hook from the small model, no extra cost. Other CLIs: the main model prints it, which costs extra OUTPUT tokens at its output price (differs by provider and model)
/pdistill trigger list|add|rm  # Word-trigger words: list | add <word> | rm <word> (zero-token file and web chores, see Word-trigger)
/pdistill output level L0|L1|L2|L3  # Set reply verbosity independently from input level
/pdistill output lang <code>   # Set output translation target language (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Set backend provider (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Switch between auto background mode and /pdistill-only
/pdistill status               # Settings: provider, lite models, status bar, hook
/pdistill usage                # Tokens saved today / yesterday / week / month / last 7 days
/pdistill stats                # Activity: streaks, busiest day
/pdistill config               # Levels, language, output translation
/pdistill tools                # Tokens saved per tool (Claude Code, agy ...)
/pdistill stats today|yesterday  # Tokens saved today / yesterday
/pdistill help                 # List every command, most-used first
/pdistill line                 # One-line savings for CLIs without a status bar
/pdistill update               # Update skills, keep config and stats
/pdistill log                  # Recent distill history
/pdistill stats daily|weekly|monthly  # Savings by day / week / month
/pdistill reset               # Clear stats and history (backup kept)
/pdistill statusline on|off   # Show or hide the status bar (Claude Code, agy, Qwen CLI)
/pdistill hook on|off         # Auto-distill and count every non-English prompt (Claude Code only; open a new session)
raw: <prompt>                  # Bypass pdistill for a single message
```

How it works, for developers: [readflows.md](readflows.md) (hooks, message channels, sandbox lessons).

Terminal stats, output translation add-on & history (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Overall + Daily / Weekly / Monthly breakdown
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Daily breakdown only (also: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Recent history (last 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Compact 1-line status bar (with today's savings)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Enable output translation add-on
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Preview meta prompt without calling LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Auto-update skills (keeps config & stats)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Check for newer version
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Help
```

| Where you see the stats | CLI |
|---|---|
| Status bar (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Last line of each reply, or `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, others (no custom status line support) |


### Desktop and web apps

These run the instructions only, not `distill.py`. Gemini and ChatGPT chat have no `/pdistill` command: ask in plain words.

- **ChatGPT:** paste [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) into Settings → Personalization → Custom Instructions.
- **Gemini (web and Mac app):** at [gemini.google.com](https://gemini.google.com/), go to Customize (or More) → Skills → Upload, and choose [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Or paste `APP_PROMPT.md` into a new Gem.
- **Claude app, Chat tab:** upload `SKILL.md` under [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), or paste `APP_PROMPT.md` into a Project.
- **Claude app, Code tab** (paid plans): picks up the installed skill automatically.

### Update and uninstall

Updating keeps your config and stats.

| Installed with | Update | Uninstall |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | run the install command again | `npx prompt-distill-skill --uninstall --purge` (needs Node.js) |

With the Claude Code skill installed, you can also update with `python3 ~/.claude/skills/pdistill/scripts/distill.py --update`.

Without Node.js, delete the files by hand, then remove the `PDISTILL_AUTO_RULE` block from your `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, or `QWEN.md`.

Cleanup skill files (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Cleanup skill files (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

## ภาษาไทย (สรุป)

พิมพ์ภาษาไทยได้ตามปกติ `pdistill` ใช้โมเดลเล็กแปลและย่อเป็นสเปกภาษาอังกฤษสั้นๆ ให้โมเดลหลัก โดยไม่สลับโมเดลที่คุณใช้อยู่ เลือกระดับการย่อได้ `L0–L3` ตั้งแต่ `L1` ขึ้นไปจะตัดคำสร้อยและคำฟุ่มเฟือยออก โดยเก็บความต้องการ พาธไฟล์ และรายละเอียด error ไว้

**ติดตั้งด่วน** (เลือกอย่างใดอย่างหนึ่ง)

```bash
npx prompt-distill-skill
```

```bash
uvx --from prompt-distill pdistill-install
```

```bash
pip install prompt-distill && pdistill-install
```

อ่านฉบับเต็ม: [README.th.md](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md)

---

**Author & Maintainer:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
