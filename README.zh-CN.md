# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**语言:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | **中文** | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **用你自己的语言写提示词，主模型收到的是简短的英文规范。**

`pdistill` 在旁路使用一个小模型，把泰语、中文、日语、阿拉伯语、俄语或冗长的英语提示词转换为结构化的技术规范。

- **删减废话：** 去掉问候语、客套话和重复内容（`L1` 及以上级别）。需求、文件路径和错误细节保留。
- **控制 token：** 输入级别和回复级别分别设置。非常短的提示词可能反而变长。*在聊天自动模式下，主模型仍会收到你的原始消息并加载该 skill。*
- **不切换模型：** 从不执行 `/model`，因此提示缓存得以保留。
- **支持：** Claude Code、Antigravity (`agy`)、Gemini CLI、OpenCode、Codex、JCode、Qwen、DeepSeek Harness (Mac/Windows)、GLM、Kimi 和 Trae。

**作者:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**仓库:** https://github.com/sufarwee/prompt-distill • **许可证:** Apache-2.0

---

## 快速安装

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*粘贴 → Enter → `y` → `1` → `1` → 完成*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*粘贴 → Enter → `1` → `1` → 完成*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*粘贴 → Enter → `1` → `1` → 完成*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*粘贴 → Enter → `1` → `1` → 完成*

### 安装选项
```bash
npx prompt-distill-skill --manual                                            # 仅在使用 /pdistill 时运行
npx prompt-distill-skill --output-translate                                  # Add-on：启用自定义输出翻译
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # 仅为检测到的 CLI/应用安装
npx prompt-distill-skill --doctor                                            # 检查安装、权限与冲突
npx prompt-distill-skill --uninstall [--purge]                               # 干净移除技能与自动规则
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # 指定 CLI
```

---

## 架构与工作流程

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## 截图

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

## 预览（Claude Code 与 Antigravity `agy` CLI）

### Claude Code (`/model opusplan` + `haiku` sub-process)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & `-s` stats)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## 安装内容

- **配置：** `~/.pdistill/config.json`，所有 CLI 共享。默认值：`level: "L1"`、`trigger_mode: "auto"`、`output_translate: false`, `output_level: "L1"`、`provider: "auto"`。
- **自动规则：** 一次性添加到 `CLAUDE.md`、`GEMINI.md`、`AGENTS.md` 和 `QWEN.md`。
- **统计：** `~/.pdistill/stats.json` 和 `history.jsonl`。
- **技能**（`SKILL.md` + `distill.py`）：

| 工具 | 技能目录 |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill`（以及应用的数据目录，如已安装） |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## 工作原理

### 输入提炼

泰语和中日韩文本消耗的 token 可能是英语的 2–3×。`pdistill` 在独立进程中用小模型对其进行翻译和压缩：

| 你使用的工具 | 小模型 |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`，回退到 `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` 或你的云提供商 |

如需节省 Haiku 额度，可在首次安装时选择通过 `agy` CLI 使用 Gemini 4 Hydrogen，或使用 `--provider=agy`，或使用 `/pdistill provider agy`。

每次运行都会显示节省量：

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

图片引用和文件路径与其所属步骤保持在一起，复合请求会拆分为带编号的任务。

### 输出翻译（可选）

旗舰模型的输出 token 价格是输入 token 的 3–5×。用 `/pdistill output on` 开启：主模型用英语回答，然后由小模型将完整回答翻译成你的语言，不做总结。

关闭时（默认），主模型用你的语言回复，`pdistill` 不处理输出。

回复长度与输入级别分开设置：`/pdistill output level L0|L1|L2|L3`。

**实测：** 同一条缺陷报告在 Claude Sonnet 5.5 上泰语为 98 个 token，英语 42 个（Gemini Flash 上为 33 和 30），2026 年 12 月。翻译回复能否省钱取决于模型和回复长度，翻译步骤本身也消耗 token。

**早期基准测试 (小样本)：** 英文回答比泰文回答少用 24%–50% 的主模型输出 token。只有当小模型便宜得多时，翻译回来才划算。在你自己测过之前请保持关闭。表格与局限： [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### 其他提供商

`distill.py` 不需要任何 Python 包。用 `/pdistill provider <name>` 选择提供商：

| 提供商 | `provider` 配置值 | 默认轻量模型 | 认证 / 环境变量 |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` 或 `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` 或 `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`（+ 可选 `CLOUDFLARE_GATEWAY_ID`） |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | 无（`LOCAL_LLM_BASE` 可选） |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Alibaba Cloud 示例：
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API 密钥：** 通过环境变量传入。`pdistill` 不会将其写入配置，并会在历史记录中遮盖敏感信息。如果完全不想使用密钥，请用 `--provider=agy` 或 `--provider=local`。

---

## 使用方法

### 压缩级别（默认 `L1`）
| 级别 | 模式 | 行为 |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | 准确的技术英语翻译，不省略任何细节。 |
| **`L1`** | **Balanced *（默认）*** | 轻度压缩的简练英语；保留所有路径、错误和边界情况。 |
| **`L2`** | **Key Bullets** | 整理为 3–5 条简洁的英语要点，保留每一项需求。 |
| **`L3`** | **Ultra Short** | 提炼为 1–3 行极简内容（回复长度由 `output_level` 单独设置）。 |

### 聊天内与 CLI 命令
```text
/pdistill <prompt>             # 立即运行（auto 和 manual 模式均可用）
/pdistill L0|L2|L3 <prompt>    # 为单条提示词覆盖压缩级别
/pdistill set L0|L1|L2|L3      # 在 ~/.pdistill/config.json 中设置默认级别
/pdistill target en|same       # en = 译为英语并压缩（默认） | same = 仅压缩
/pdistill output on|off        # 开关输出翻译 add-on
/pdistill show on|off          # 显示提示词的英文版本，用于检查或学习英语 (默认关闭)。Claude Code: 由 hook 显示小模型的结果，无额外成本。其他 CLI: 由主模型输出，会按该模型的输出单价额外消耗 OUTPUT token (因提供方和模型而异)
/pdistill trigger list|add|rm  # 触发词: list | add <词> | rm <词> (零 token 的文件和 Web 任务，见 Word-trigger)
/pdistill output level L0|L1|L2|L3  # 独立于输入级别设置回复详略
/pdistill output lang <code>   # 设置输出翻译目标语言 (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # 设置后端提供商 (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # 在后台自动模式与仅 /pdistill 之间切换
/pdistill log                  # 最近的历史
/pdistill stats daily|weekly|monthly  # 按日 / 周 / 月的节省
/pdistill status               # 设置: 提供方、轻量模型、状态栏、hook
/pdistill usage                # 节省的 token 今天 / 昨天 / 本周 / 本月 / 最近 7 天
/pdistill stats                # 活动: 连续天数、最活跃的一天
/pdistill config               # 级别、语言、输出翻译
/pdistill tools                # 按工具统计节省的 token (Claude Code, agy ...)
/pdistill stats today|yesterday  # 今天 / 昨天节省的 token
/pdistill help                 # 全部命令列表
/pdistill reset               # 清除统计和历史（保留备份）
/pdistill statusline on|off   # 在 Claude Code, agy, Qwen CLI 中显示或隐藏状态栏
/pdistill hook on|off         # 自动压缩并统计每条非英文提示 (仅 Claude Code；请新开会话)
raw: <prompt>                  # 单条消息跳过 pdistill
```

终端统计、输出翻译 add-on 与历史记录（`distill.py`）：
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # 总体 + 每日 / 每周 / 每月明细
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # 仅每日明细（另有：weekly、monthly、--json）
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # 最近历史（最后 10 条）
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # 精简单行状态栏（含今日节省量）
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # 启用输出翻译 add-on
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # 预览 meta prompt，不调用 LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # 自动更新技能（保留配置与统计）
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # 检查是否有新版本
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # 帮助
```

| 统计显示位置 | CLI |
|---|---|
| 状态栏 (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| 每条回复的最后一行，或 `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, 其他 (不支持自定义状态栏) |


### 桌面与网页应用

这些应用只执行指令文本，不运行 `distill.py`。 Gemini 和 ChatGPT 聊天中没有 `/pdistill` 命令，请直接用普通语言提出。

- **ChatGPT：** 将 [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) 粘贴到 Settings → Personalization → Custom Instructions。
- **Gemini（网页和 Mac 应用）：** 在 [gemini.google.com](https://gemini.google.com/) 进入 Customize（或 More）→ Skills → Upload，选择 [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md)。或将 `APP_PROMPT.md` 粘贴到新的 Gem 中。
- **Claude 应用，Chat 标签页：** 在 [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities) 上传 `SKILL.md`，或将 `APP_PROMPT.md` 粘贴到某个 Project。
- **Claude 应用，Code 标签页**（付费套餐）：自动识别已安装的技能。

### 更新与卸载

更新会保留你的配置和统计。

| 安装方式 | 更新 | 卸载 |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | 重新运行安装命令 | `npx prompt-distill-skill --uninstall --purge`（需要 Node.js） |

任何安装方式都可以用 `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code) 更新。

没有 Node.js 时，请手动删除文件，然后从 `CLAUDE.md`、`GEMINI.md`、`AGENTS.md` 或 `QWEN.md` 中移除 `PDISTILL_AUTO_RULE` 块。

清理技能文件（macOS / Linux） (+ `~/.pdistill`)：
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
清理技能文件（Windows PowerShell） (+ `~/.pdistill`)：
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**作者与维护者:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: 零 token 任务

在提示词里加入触发词 (默认 `in folder` / `ในโฟลเดอร์`)，文件和 Web 任务由纯 Python 完成，不调用主模型 (0 token，提示缓存不受影响)。代码无法识别的交给最小模型，只读。示例: `find class LoginForm in folder`, `zip src in folder`。管理: `/pdistill trigger list|add|rm`。完整表格: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
