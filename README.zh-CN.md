# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**语言:** [English](README.md) | [ภาษาไทย](README.md#ภาษาไทย) | **简体中文** | [日本語](README.ja.md) | [한국어](README.ko.md)

> **无需切换主模型，节省输入与输出 Token —— 全面支持所有语言、13+ CLI 工具、DeepSeek Harness App (Mac + Windows) 与阿里云等中国云厂商。**  
> 专为 **Claude Code** 打造，兼容 **Antigravity (`agy` CLI)**、**Gemini CLI**、**OpenCode**、**Codex CLI**、**JCode**、**Qwen CLI**、**DeepSeek Harness App (Mac + Windows) & CLI (`dsh`)**、**GLM CLI**、**Kimi CLI**、**Aider CLI**、**Warp CLI**、**Trae**，并原生支持 **阿里云百炼 (DashScope)**、**DeepSeek**、**智谱 GLM**、**Moonshot (Kimi)**、**火山引擎 (豆包)**、**MiniMax**、**硅基流动 (SiliconFlow)**。

**作者:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**仓库:** https://github.com/sufarwee/prompt-distill • **协议:** Apache-2.0

---

## 快速安装 (Mac / Windows / Linux)

```bash
npx prompt-distill-skill                     # 默认：后台自动模式（推荐）
npx prompt-distill-skill --manual            # 手动模式：仅在使用 /pdistill 时触发
npx prompt-distill-skill --output-translate  # 启用 Phase 2 输出翻译
```

其他安装方式：
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
npx prompt-distill-skill --only=claude,agy,opencode,qwen,dsh,trae,kimi
```

---

## 核心特性

### 1. Phase 1：输入压缩与翻译（非英文 → 精简技术英文）
- 中文、泰文、日文、韩文等非英文文本的 Token 消耗通常是英文的 2–3 倍。`pdistill` 默认使用当前 CLI 自带的轻量级子进程模型（`haiku`、`flash-lite`、`qwen-turbo`、`glm-4-flash`、`deepseek-chat`）将提示词转为精简技术英文后再交给主模型；首次交互安装时也可选择跨平台方案（`--provider=agy`），在 Claude Code 中改用免费的 Gemini `flash-lite`（通过 `agy` CLI）代替 `haiku`。
- **绝不切换主模型 (`/model`)：** 在 Claude Code（如 `/model opusplan`）中保持 Prompt Cache 100% 完整。
- 保留 `[Image #n]` 图片锚点与文件路径，并将逗号/句号分隔的多任务拆分为编号步骤。

### 2. Phase 2：输出直译模式（可开关、只翻译不总结）
- **关闭时（默认 `output_translate: false`）：** `pdistill` 仅压缩并翻译输入为英文，同时自动指示主模型**直接使用用户输入语言（如中文/泰文）回复**，Skill 不干预输出内容。
- **开启后（`/pdistill output on`）：** 主模型（Claude Code / OpenCode 等）仅用**英文**生成回复，大幅节省昂贵主模型的输出 Token；随后由**最小模型**将英文回复**逐字完整翻译**为中文（或对话语言）。
- **严格直译、不总结、不删减：** 完整保留所有代码块、文件路径、命令与细节。
- 可随时通过 `/pdistill output on` 或 `/pdistill output off` 开关。

### 3. 原生支持阿里云与中国云厂商（零额外依赖）

| 云厂商 | `provider` 配置值 | 默认轻量模型 | 环境变量 |
| :--- | :--- | :--- | :--- |
| **阿里云百炼 (DashScope 国内)** | `alibaba` / `dashscope` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **阿里云百炼 (DashScope 国际)** | `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **智谱 AI (GLM)** | `zhipu` / `glm` | `glm-4-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **火山引擎 (豆包 Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **硅基流动 (SiliconFlow)** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **自定义 OpenAI 兼容接口** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` + `PDISTILL_API_BASE` |

阿里云使用示例：
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "帮我修复登录接口的报错"
```

### 4. 按日 / 按周 / 按月 Token 节省统计
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 总计 + 每日(7天) + 每周(4周) + 每月(6个月)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 仅查看每日统计 (支持 weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 查看最近 10 条历史记录
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # 状态栏单行输出（含今日节省）
```

---

## 常用指令

```text
/pdistill <内容>               # 立即压缩并执行
/pdistill set L0|L1|L2|L3      # 设置默认压缩级别 (L0=仅翻译, L1=轻度, L2=中度, L3=极简)
/pdistill target en|same       # en = 译为英文并压缩 | same = 保留原语言压缩
/pdistill output on|off        # 开启/关闭 Phase 2 输出直译
/pdistill output lang zh|th|auto # 设置 Phase 2 目标语言
/pdistill provider alibaba|... # 切换云厂商后端
/pdistill auto | manual        # 切换自动/手动触发模式
/pdistill stats | log          # 查看统计或历史记录
raw: <内容>                    # 本条消息跳过 pdistill
```
