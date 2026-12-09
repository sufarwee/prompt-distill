# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Языки:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | **Русский** | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Максимальная экономия токенов и бюджета API — без смены основной модели и потери смысла.**  
> Пишете ли вы на **родном языке** (русский, тайский, китайский, арабский и др.) или **разговорным английским** без точных имён классов и файлов, `pdistill` превращает запрос в **чёткую техническую спецификацию** (`L0–L3`), **сохраняя 100% исходного смысла** и оставляя Prompt Cache нетронутым.

- **Экономия ~40%–75% на входе и ~45%–65% на выходе:** Убирает лишнюю воду, сохраняя все требования, пути к файлам и граничные случаи. *Экономия на входе — оценка только для текста запроса: в авторежиме чата основная модель всё равно получает исходное сообщение и загружает навык.*
- **Лёгкий подпроцесс без сброса кэша:** Никогда не переключает `/model` — делегирует перевод `haiku`, бесплатному Gemini `flash-lite`, `qwen-turbo` или Local LLM.
- **11+ CLI и облачные провайдеры:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud и Local LLM.

**Автор:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Репозиторий:** https://github.com/sufarwee/prompt-distill • **Лицензия:** Apache-2.0

---

## Быстрая установка (3 основных способа + 1 резервный)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Вставить → Enter → `y` → `1` → `1` → Готово*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Вставить → Enter → `1` → `1` → Готово*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Вставить → Enter → `1` → `1` → Готово*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Вставить → Enter → `1` → `1` → Готово*

```bash
# Дополнительные опции
npx prompt-distill-skill --manual            # Ручной режим: запуск только по /pdistill
npx prompt-distill-skill --output-translate  # Включить Add-on перевода ответа
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Использовать бесплатный Gemini flash-lite через agy CLI
```

---

## Архитектура и реальные примеры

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

## Предпросмотр (Claude Code и Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Что вы получаете после установки

- **Единый конфиг:** `~/.pdistill/config.json` (общий для всех CLI; по умолчанию `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Навыки (`SKILL.md` + `distill.py`):** Устанавливаются для Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI и Trae.
- **Статистика и история:** Отслеживает совокупную, **дневную (7 дней), недельную (4 недели) и месячную (6 месяцев)** экономию токенов в `~/.pdistill/stats.json` и `~/.pdistill/history.jsonl`.

---

## Основные функции и Add-ons (Extra Settings)

### 1. Основная функция: дистилляция ввода (Любой язык → технический английский)
- Неанглийские языки тратят в 2–3× больше токенов. `pdistill` переводит и сжимает ввод в отдельном лёгком подпроцессе без смены `/model`, сохраняя Prompt Cache на 100%.

### 2. Add-on 1: Управление выводом (`output_translate` и `output_level`)
- **Зачем это нужно?** Выходные токены флагманских моделей (Opus / Sonnet / GPT-4o / Qwen-Max) стоят в **3–5× дороже** входных, а прямой ответ на русском/тайском/китайском тратит в **2–3×** больше токенов.
- **Когда выключено (`output_translate: false`, по умолчанию):** Основная модель отвечает сразу на **вашем исходном языке** без лишней задержки.
- **Когда включено (`/pdistill output on`):** Основная модель отвечает на лаконичном английском (экономия **~45%–65%** стоимости вывода), а лёгкая модель переводит ответ **дословно без сокращений** (сохраняя код и пути).
- **Независимая длина ответа (`/pdistill output level L0|L1|L2|L3`):** Можно отправить вход `L3` (ультракороткий) и получить подробный ответ `L0/L1`.

| Режим | Вывод основной модели | Перевод лёгкой моделью | Влияние на бюджет | Для каких задач |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(По умолч.)* | ~600 локальных токенов (100% дорогой тариф) | 0 | Обычная цена, макс. скорость | Короткие ответы |
| **`output_translate: true`** *(Add-on)* | ~250 EN токенов (**-58% вывода**) | ~250 вход + ~600 выход (в 10–30× дешевле или **`agy` бесплатно**) | **Реальная экономия ~40–58%** (+1–2с) | Длинные разборы, экономия API |

### 3. Add-on 2: Внешние и облачные лёгкие модели (`provider`)

| Провайдер | Значение `provider` | Лёгкая модель по умолчанию | API-ключ / переменная |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Бесплатно через `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Без ключа (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Уровни сжатия (`L1` по умолчанию — 100% сохранение смысла)

| Уровень | Режим | Поведение |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Точный технический перевод на английский без потери деталей |
| **`L1`** | **Balanced *(По умолч.)*** | Лаконичный английский; сохраняет пути, ошибки и граничные случаи |
| **`L2`** | **Key Bullets** | 3–5 структурированных пунктов с сохранением всех требований |
| **`L3`** | **Ultra Short** | 1–3 строки (длина ответа задаётся отдельно через `output_level`) |

## Основные команды и статистика в терминале

```text
/pdistill <prompt>                   # Сжать и выполнить сразу
/pdistill set L0|L1|L2|L3            # Уровень сжатия входа
/pdistill target en|same             # en = перевод EN + сжатие | same = сжатие на исходном языке
/pdistill output on|off              # Вкл/выкл Add-on дословного перевода ответа
/pdistill output level L0|L1|L2|L3   # Длина ответа независимо от уровня входа
/pdistill output lang ru|th|auto     # Целевой язык перевода ответа
/pdistill provider <name>            # Выбор облачного/локального провайдера
/pdistill auto | manual              # Автоматический / ручной режим
/pdistill stats | log                # Статистика по дням/неделям/месяцам
raw: <prompt>                        # Пропустить pdistill для одного сообщения
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Полная статистика (день/неделя/месяц)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Только по дням (или weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # Последние 10 записей
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Строка статуса в 1 строку
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Обновить навык (сохраняя конфиг и статистику)
```

### Приложения ChatGPT и Gemini + Удаление
- **ChatGPT / Gemini:** Скопируйте инструкции из [`APP_PROMPT.md`](APP_PROMPT.md) в Custom Instructions или Gem и введите `/pdistill <prompt>`.
- **Обновление:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Удаление (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
