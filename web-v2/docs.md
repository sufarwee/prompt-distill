<!-- Sufarwee Dunyamat (SufarweeDeDev) — source of docs.html -->
## Install

Pick one. Each asks for a default level and a backend, then writes the skill into your tools.

### npx (Node.js)

```bash
npx prompt-distill-skill
```

### curl (macOS, Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

### uvx

```bash
uvx --from prompt-distill pdistill-install
```

### pip

```bash
pip install prompt-distill && pdistill-install
```

Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

Restart your CLI, then type `/pdistill`.

## Install options

Add these after `npx prompt-distill-skill` or `pdistill-install`. With curl, write `| bash -s -- --manual`.

| Option | What it does |
|---|---|
| `--yes` or `-y` | Skip the questions and use the defaults |
| `--level=L0` … `--level=L3` | Set the default compression level |
| `--manual` | Run only when you type `/pdistill` |
| `--auto` | Run on non-English prompts (default) |
| `--output-translate` / `--no-output-translate` | Turn reply translation on or off |
| `--provider=<name>` | Choose the backend, see [Providers](#providers) |
| `--installed-only` | Install only for tools found on this machine |
| `--only=claude,agy` | Install for the named tools. Keys: `claude, agy, gemini, opencode, codex, jcode, qwen, dsh, glm, kimi, trae` |
| `--doctor` | Check installs, permissions and conflicts |
| `--help` | Show usage |

## Update

Updating keeps your settings and stats.

| Installed with | Update command |
|---|---|
| npx | `npx --yes prompt-distill-skill@latest` |
| uvx | `uvx --refresh --from prompt-distill pdistill-install` |
| pip | `pip install -U prompt-distill && pdistill-install` |
| curl or irm | Run the install command again |

From Claude Code, `/pdistill update` also works. To only check for a new version:

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check
```

## Uninstall

### Normal: remove the skill, keep your settings

```bash
npx prompt-distill-skill --uninstall
```

Removes the skill files and the auto-rule block. `~/.pdistill` (settings and stats) stays, so a reinstall picks up where you left off.

### Clean: remove everything

```bash
npx prompt-distill-skill --uninstall --purge
```

Without Node.js:

```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash -s -- --uninstall --purge
```

If you installed with pip, remove the package too:

```bash
pdistill-install --uninstall --purge && pip uninstall -y prompt-distill
```

### Advanced: one tool only

```bash
npx prompt-distill-skill --uninstall --only=opencode
```

### Advanced: delete by hand

Use this only if the commands above cannot run. Afterwards remove the `PDISTILL_AUTO_RULE` block from `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` or `QWEN.md`.

macOS and Linux:

```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```

Windows PowerShell:

```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

## Commands in chat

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
/pdistill log                  # Recent distill history
/pdistill stats daily|weekly|monthly  # Savings by day / week / month
/pdistill reset               # Clear stats and history (backup kept)
/pdistill statusline on|off   # Show or hide the status bar (Claude Code, agy, Qwen CLI)
/pdistill hook on|off         # Auto-distill and count every non-English prompt (Claude Code only; open a new session)
raw: <prompt>                  # Bypass pdistill for a single message
/pdistill lang auto|th         # Set the source language
/pdistill status               # Settings: provider, lite models, status bar, hook
/pdistill usage                # Tokens saved today / yesterday / week / month / last 7 days
/pdistill stats                # Activity: streaks, busiest day
/pdistill config               # Levels, language, output translation
/pdistill tools                # Tokens saved per tool (Claude Code, agy ...)
/pdistill stats today|yesterday  # Tokens saved today / yesterday
/pdistill help                 # List every command
/pdistill update               # Update the skill
```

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

## Terminal commands

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                      # Help
python3 ~/.claude/skills/pdistill/scripts/distill.py -v                      # Version
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                      # Stats (also: -s daily|weekly|monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                    # Recent history
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline            # One-line status
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"    # Preview without calling a model
python3 ~/.claude/skills/pdistill/scripts/distill.py --level L2 "<prompt>"   # Distill once at a level
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider=local "<prompt>"   # Distill once with another backend
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on             # Reply translation on or off
python3 ~/.claude/skills/pdistill/scripts/distill.py --output-level L1       # Reply length
python3 ~/.claude/skills/pdistill/scripts/distill.py --output-lang th        # Reply language
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done."
python3 ~/.claude/skills/pdistill/scripts/distill.py --hook on               # Count and distill every non-English prompt in Claude Code (off to remove)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline off        # Hide the status bar in Claude Code, agy and Qwen CLI (on to show it again)
python3 ~/.claude/skills/pdistill/scripts/distill.py --reset                 # Clear stats and history (backup kept)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update                # Update
```

## Where you see the stats

| Where you see the stats | CLI |
|---|---|
| Status bar (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Last line of each reply, or `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, others (no custom status line support) |

The status bar only reads `~/.pdistill/stats.json`; it costs no tokens. The numbers grow when a prompt is distilled: automatically in Claude Code after `--hook on`, and when the model runs the skill in the other tools. Token counts are estimates from character counts.

## Benchmark: should replies be in English?

A small early test (5 Thai prompts, one run each) found English replies used 24% to 50% fewer output tokens of the main model than Thai replies, but translating the reply back only pays off when the small model is much cheaper than the main one. Keep output translation off unless you measure a gain. Tables, setup and limits: [bench/thai-output/RESULTS.md](https://github.com/sufarwee/prompt-distill/blob/main/bench/thai-output/RESULTS.md).

## Levels

| Level | Mode | Behavior |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Accurate technical English translation without omitting any detail. |
| **`L1`** | **Balanced *(Default)*** | Crisp English with light compression; keeps all paths, errors, and edge cases. |
| **`L2`** | **Key Bullets** | Structured into 3–5 concise English bullet points preserving every requirement. |
| **`L3`** | **Ultra Short** | Distilled into 1–3 ultra-compact lines (reply length is set separately by `output_level`). |

## Settings file

All tools read `~/.pdistill/config.json`.

| Key | Default | Values |
|---|---|---|
| `level` | `L1` | `L0` to `L3` |
| `trigger_mode` | `auto` | `auto`, `manual` |
| `source_lang` | `auto` | `auto`, `th`, `non-en` |
| `target_lang` | `en` | `en`, `same` (compress without translating) |
| `output_translate` | `false` | `true`, `false` |
| `output_level` | `L1` | `L0` to `L3` |
| `output_lang` | `auto` | `auto`, `th`, `zh`, `ja`, `ko` and others |
| `provider` | `auto` | see Providers |
| `translate_model` | empty | any model ID for the chosen provider |
| `api_base`, `api_key_env` | empty | for OpenAI-compatible endpoints |

## Providers

Set with `/pdistill provider <name>`. API keys are read from environment variables.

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

## Apps

| App | How |
|---|---|
| Claude app, Code tab (paid plans) | Full `/pdistill` with the installed skill |
| Claude app, Chat tab | Upload `SKILL.md` under Skills. Instructions only |
| Gemini web and Mac app | Skills page, Create, Upload `SKILL.md`. No `/pdistill`; ask in plain words |
| ChatGPT chat | Paste `APP_PROMPT.md` into Custom Instructions. No `/pdistill` |

## Troubleshooting

| Problem | Try |
|---|---|
| `/pdistill` does not appear | Restart the CLI, then run `npx prompt-distill-skill --doctor` |
| The installer asked no questions | Run it in a normal terminal, or pass options such as `--level=L2` |
| A model is "no longer available" | Update, then check `translate_model` in the settings file |
| One message should skip pdistill | Start it with `raw:` |
