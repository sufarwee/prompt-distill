# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Языки:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | **Русский** | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Пишите запросы на своём языке. Основная модель получает короткую спецификацию на английском.**

`pdistill` превращает запрос на тайском, китайском, японском, арабском, русском или многословном английском в структурированную техническую спецификацию с помощью небольшой вспомогательной модели.

- **Убирает слова-паразиты:** приветствия, вежливые обороты и повторы отбрасываются (уровень `L1` и выше). Требования, пути к файлам и подробности ошибок остаются.
- **Контроль токенов:** уровень запроса и уровень ответа задаются отдельно. Очень короткие запросы могут стать длиннее. *В автоматическом режиме в чате основная модель всё равно получает исходное сообщение и загружает навык.*
- **Без переключения модели:** `/model` никогда не запускается, поэтому кэш промптов сохраняется.
- **Работает с:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi и Trae.

**Автор:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Репозиторий:** https://github.com/sufarwee/prompt-distill • **Лицензия:** Apache-2.0

---

## Быстрая установка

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

### Параметры установки
```bash
npx prompt-distill-skill --manual                                            # Запуск только по /pdistill
npx prompt-distill-skill --output-translate                                  # Дополнение: включить настраиваемый перевод ответов
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Установить только для обнаруженных CLI/приложений
npx prompt-distill-skill --doctor                                            # Проверить установку, права и конфликты
npx prompt-distill-skill --uninstall [--purge]                               # Чисто удалить навыки и авто-правила
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # Конкретные CLI
```

---

## Архитектура и схема работы

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Скриншоты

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

### Claude Code (`/model opusplan` + подпроцесс `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` и статистика `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Что устанавливается

- **Конфиг:** `~/.pdistill/config.json`, общий для всех CLI. Значения по умолчанию: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Авто-правило:** добавляется один раз в `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` и `QWEN.md`.
- **Статистика:** `~/.pdistill/stats.json` и `history.jsonl`.
- **Навык** (`SKILL.md` + `distill.py`):

| Инструмент | Папка навыка |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (и папка данных приложения, если оно установлено) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Как это работает

### Дистилляция ввода

Тайский и CJK-текст может занимать в 2–3× больше токенов, чем английский. `pdistill` переводит и сжимает его небольшой моделью в отдельном процессе:

| Что вы используете | Малая модель |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, резервный вариант — `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` или ваш облачный провайдер |

Чтобы сберечь квоту Haiku, выберите Gemini 4 Hydrogen через `agy` CLI при первой установке, с помощью `--provider=agy` или `/pdistill provider agy`.

Каждый запуск показывает, сколько удалось сэкономить:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Ссылки на изображения и пути к файлам остаются при своём шаге, а составные запросы разбиваются на пронумерованные задачи.

### Перевод вывода (опционально)

Выходные токены флагманских моделей стоят в 3–5× дороже входных. Включается командой `/pdistill output on`: основная модель отвечает на английском, затем малая модель переводит весь ответ на ваш язык, без сокращений.

Когда функция выключена (по умолчанию), основная модель отвечает на вашем языке, а `pdistill` не трогает вывод.

Длина ответа задаётся отдельно от уровня ввода: `/pdistill output level L0|L1|L2|L3`.

**Измерено:** один и тот же отчёт об ошибке на Claude Sonnet 5.5 занял 98 токенов на тайском и 42 на английском (на Gemini Flash 33 и 30), декабрь 2026. Экономит ли перевод ответов деньги, зависит от модели и длины ответа: перевод тоже расходует токены.

**Ранний бенчмарк (малая выборка):** ответы на английском использовали на 24–50% меньше выходных токенов основной модели, чем ответы на тайском. Обратный перевод окупается, только если малая модель намного дешевле. Держите его выключенным, пока не измерите на своих задачах. Таблицы и ограничения: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Другие провайдеры

`distill.py` не требует никаких пакетов Python. Провайдер выбирается командой `/pdistill provider <name>`:

| Провайдер | `provider` в конфиге | Lite-модель по умолчанию | Авторизация / переменная окружения |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` или `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` или `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ необязательно `CLOUDFLARE_GATEWAY_ID`) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Не требуется (`LOCAL_LLM_BASE` необязательно) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Свой (совместимый с OpenAI)** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Пример для Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API-ключи:** передавайте их через переменные окружения. `pdistill` не записывает их в свой конфиг и скрывает секреты в истории. Чтобы обойтись вообще без ключа, используйте `--provider=agy` или `--provider=local`.

---

## Как пользоваться

### Уровни сжатия (по умолчанию `L1`)
| Уровень | Режим | Поведение |
| :--- | :--- | :--- |
| **`L0`** | **Все детали** | Точный перевод на технический английский без пропуска каких-либо деталей. |
| **`L1`** | **Сбалансированный *(по умолчанию)*** | Чёткий английский с лёгким сжатием; сохраняет все пути, ошибки и граничные случаи. |
| **`L2`** | **Ключевые пункты** | 3–5 кратких пунктов на английском с сохранением всех требований. |
| **`L3`** | **Сверхкратко** | Дистиллируется в 1–3 сверхкомпактные строки (длина ответа задаётся отдельно через `output_level`). |

### Команды в чате и CLI
```text
/pdistill <prompt>             # Выполнить сразу (работает и в авто-, и в ручном режиме)
/pdistill L0|L2|L3 <prompt>    # Переопределить уровень сжатия для одного запроса
/pdistill set L0|L1|L2|L3      # Задать уровень по умолчанию в ~/.pdistill/config.json
/pdistill target en|same       # en = перевод на EN + сжатие (по умолчанию) | same = только сжатие
/pdistill output on|off        # Вкл/выкл дополнение для перевода вывода
/pdistill show on|off          # Показать английскую версию промпта, чтобы проверить её или учить английский (по умолчанию выключено). Claude Code: показывает hook от малой модели, без доп. затрат. Другие CLI: печатает основная модель, это стоит дополнительных OUTPUT-токенов по выходной цене модели (зависит от провайдера и модели)
/pdistill trigger list|add|rm  # Слова-триггеры: list | add <слово> | rm <слово> (файловые и веб-задачи без токенов, см. Word-trigger)
/pdistill output level L0|L1|L2|L3  # Задать подробность ответа независимо от уровня ввода
/pdistill output lang <code>   # Задать язык перевода вывода (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Задать бэкенд-провайдера (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Переключить между фоновым авторежимом и запуском только по /pdistill
/pdistill log                  # Недавняя история
/pdistill stats daily|weekly|monthly  # Экономия по дням / неделям / месяцам
/pdistill status               # Настройки: провайдер, лёгкие модели, строка состояния, hook
/pdistill usage                # Сэкономлено токенов сегодня / вчера / неделя / месяц / последние 7 дней
/pdistill stats                # Активность: серии, самый активный день
/pdistill config               # Уровни, язык, перевод вывода
/pdistill tools                # Сэкономленные токены по инструментам (Claude Code, agy ...)
/pdistill stats today|yesterday  # Сэкономленные токены сегодня / вчера
/pdistill help                 # Список всех команд
/pdistill reset               # Очистить статистику и историю (копия сохраняется)
/pdistill statusline on|off   # Показать или скрыть строку состояния в Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Автоматически сжимать и считать каждый неанглийский запрос (только Claude Code; откройте новую сессию)
raw: <prompt>                  # Обойти pdistill для одного сообщения
```

Статистика в терминале, дополнение для перевода вывода и история (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Общая сводка + разбивка по дням / неделям / месяцам
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Только по дням (также: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Недавняя история (последние 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Компактная строка статуса в 1 строку (с экономией за сегодня)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Включить дополнение для перевода вывода
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Посмотреть мета-промпт без вызова LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Автообновление навыков (конфиг и статистика сохраняются)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Проверить наличие новой версии
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Справка
```

| Где видна статистика | CLI |
|---|---|
| Строка состояния (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Последняя строка каждого ответа или `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, другие (без настраиваемой строки состояния) |


### Настольные и веб-приложения

В них работают только инструкции, но не `distill.py`. В чате Gemini и ChatGPT нет команды `/pdistill`: просите обычными словами.

- **ChatGPT:** вставьте [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) в Settings → Personalization → Custom Instructions.
- **Gemini (веб и приложение для Mac):** на [gemini.google.com](https://gemini.google.com/) откройте Customize (или More) → Skills → Upload и выберите [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Или вставьте `APP_PROMPT.md` в новый Gem.
- **Приложение Claude, вкладка Chat:** загрузите `SKILL.md` в [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities) или вставьте `APP_PROMPT.md` в Project.
- **Приложение Claude, вкладка Code** (платные тарифы): подхватывает установленный навык автоматически.

### Обновление и удаление

При обновлении конфиг и статистика сохраняются.

| Способ установки | Обновление | Удаление |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | запустите команду установки ещё раз | `npx prompt-distill-skill --uninstall --purge` (нужен Node.js) |

Обновиться при любом способе установки можно также командой `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Без Node.js удалите файлы вручную, а затем уберите блок `PDISTILL_AUTO_RULE` из своих `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` или `QWEN.md`.

Очистка файлов навыка (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Очистка файлов навыка (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Автор и сопровождающий:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: задачи без токенов

Добавьте слово-триггер (по умолчанию `in folder` / `ในโฟลเดอร์`) в промпт, и файловые и веб-задачи выполнит чистый Python без вызова основной модели (0 токенов, кэш промпта не затрагивается). Что код не распознал, уходит самой маленькой модели, только чтение. Примеры: `find class LoginForm in folder`, `zip src in folder`. Управление: `/pdistill trigger list|add|rm`. Полная таблица: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
