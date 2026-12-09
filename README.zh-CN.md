# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**语言:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | **中文** | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **最大化节省 Token 与 API 预算 —— 无需切换主模型，100% 保留原始语义。**  
> 无论你使用**本地语言**（中文、泰文、日文、韩文、阿拉伯语、俄语等）还是**叙述式英文**（未写明具体类名或文件名），`pdistill` 都能将其提炼为 **AI 模型真正需要的精简技术规范**，支持自定义压缩等级（`L0–L3`）并保持 Prompt Cache 完整。

- **节省 ~40%–75% 输入 & ~45%–65% 输出：** 剔除口语废话，完整保留需求、文件路径与边界条件。 *输入节省仅为提示文本的估算值：聊天自动模式下，主模型仍会收到原始消息并加载技能。*
- **缓存安全的轻量子进程：** 绝不执行 `/model` 切换主模型 —— 委派给 `haiku`、免费 Gemini `flash-lite`、`qwen-turbo` 或 Local LLM。
- **11+ CLI 与云厂商：** Claude Code、`agy`、Gemini CLI、OpenCode、Codex、JCode、Qwen、DeepSeek Harness (Mac/Win)、GLM、Kimi、Trae + Cloudflare Workers AI, Google AI Studio、Vertex AI、阿里云百炼与 Local LLM。

**作者:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**仓库:** https://github.com/sufarwee/prompt-distill • **协议:** Apache-2.0

---

## 快速安装（3 种主要方式 + 1 种备用方式）

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*粘贴 → Enter → `y` → 按 `1` → 按 `1` → 完成*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*粘贴 → Enter → 按 `1` → 按 `1` → 完成*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*粘贴 → Enter → 按 `1` → 按 `1` → 完成*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*粘贴 → Enter → 按 `1` → 按 `1` → 完成*

```bash
# 常用参数
npx prompt-distill-skill --manual            # 手动模式：仅在使用 /pdistill 时触发
npx prompt-distill-skill --output-translate  # 开启自定义输出直译 Add-on
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # 可选：跨平台使用免费的 Gemini flash-lite (agy CLI)
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi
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

## 架构图与实战示例

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## 实机预览（Claude Code & Antigravity `agy` CLI）

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## 安装后包含内容

- **全局配置文件：** `~/.pdistill/config.json`（所有 CLI 共享；默认 `level: "L1"`、`trigger_mode: "auto"`、`output_translate: false`、`output_level: "L1"`、`provider: "auto"`）。
- **技能文件（`SKILL.md` + `distill.py`）：** 自动安装至 Claude Code、Antigravity (`agy`)、Gemini CLI、OpenCode、Codex CLI、JCode CLI、Qwen CLI、DeepSeek Harness App (Mac + Windows) & CLI、GLM CLI、Kimi CLI 与 Trae。
- **统计与历史日志：** 在 `~/.pdistill/stats.json` 和 `~/.pdistill/history.jsonl` 中记录累计、**每日（7天）、每周（4周）和每月（6个月）** Token 节省明细。

---

## 核心功能与扩展设置（Add-ons）

### 1. 核心功能：输入压缩与翻译（任意语言 → 精简技术英文）
- 非英文（中文、泰文、日文、韩文、俄语、阿拉伯语）的 Token 消耗通常是英文的 2–3 倍。
- `pdistill` 通过独立轻量子进程翻译并压缩提示词，绝不切换 `/model`，保持主模型 Prompt Cache 100% 完整。

### 2. Add-on 1：自定义输出控制（`output_translate` 与 `output_level`）
- **解决什么问题？** 主力模型（Opus / Sonnet / GPT-4o / Qwen-Max）的 Output Token 单价通常是 Input 的 **3–5 倍**，直接用中文或泰文回复还会多耗 **2–3 倍** 输出 Token。
- **关闭时（`output_translate: false`，默认）：** 主模型直接使用**你的输入语言**回复，零额外延迟。
- **开启后（`/pdistill output on`）：** 主模型仅用精简英文回复（减少 **~45%–65%** 昂贵输出消耗），随后由轻量模型**逐字完整直译**（绝不总结或删减代码块与路径）。
- **独立输出长度（`/pdistill output level L0|L1|L2|L3`）：** 可独立于输入等级设置回复详略（如输入 `L3` 极简 + 输出 `L0/L1` 详细）。

| 模式 | 主模型输出 | 轻量模型翻译 | 总体费用 / 额度影响 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(默认)* | ~600 中文 tokens (100% 高价) | 0 | 基准费用，响应最快 | 简短问答 |
| **`output_translate: true`** *(Add-on)* | ~250 英文 tokens (**主模型输出 -58%**) | ~250 输入 + ~600 输出 (便宜 10–30× 或 **`agy` 免费**) | **实际节省 ~40–58% 费用** (+1–2秒) | 长篇解析、节省 Opus/Sonnet 预算 |

### 3. Add-on 2：外部 / 跨品牌轻量模型路由（`provider`）

| 提供商 | `provider` 配置值 | 默认轻量模型 | 密钥 / 环境变量 |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | 通过 `agy` CLI 免费使用 |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | 无需密钥 (`LOCAL_LLM_BASE`) |
| **阿里云百炼 (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / 智谱 GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **火山引擎 / MiniMax / 硅基流动** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## 压缩等级（默认 `L1` — 100% 保留原意）

| 等级 | 模式 | 行为说明 |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | 完整技术英文翻译，不遗漏任何细节 |
| **`L1`** | **Balanced *(默认)*** | 精简英文并去除冗余词，保留路径、报错与边界条件 |
| **`L2`** | **Key Bullets** | 提炼为 3–5 条结构化技术要点，保留全部需求 |
| **`L3`** | **Ultra Short** | 极简 1–3 行输入（回复长度由 `output_level` 单独控制） |

## 常用指令与终端统计

```text
/pdistill <内容>                     # 立即压缩并执行
/pdistill set L0|L1|L2|L3            # 设置输入压缩级别
/pdistill target en|same             # en = 译为英文并压缩 | same = 保留原语言压缩
/pdistill output on|off              # 开启/关闭自定义输出直译 Add-on
/pdistill output level L0|L1|L2|L3   # 独立设置输出详略程度
/pdistill output lang zh|th|auto     # 设置输出直译目标语言
/pdistill provider <name>            # 切换云厂商或本地模型后端
/pdistill auto | manual              # 切换自动/手动触发模式
/pdistill stats | log                # 查看统计或历史记录
raw: <内容>                          # 本条消息跳过 pdistill
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 总计 + 每日(7天) + 每周(4周) + 每月(6个月)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 仅查看每日统计 (支持 weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 查看最近 10 条历史记录
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # 状态栏单行输出（含今日节省）
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # 自动更新技能（保留配置与统计）
```

### ChatGPT / Gemini 桌面端与网页端 & 卸载
- **ChatGPT / Gemini:** 复制 [`APP_PROMPT.md`](APP_PROMPT.md) 内容到 Custom Instructions 或 Gem 即可使用 `/pdistill`。
- **更新:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **卸载 (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
