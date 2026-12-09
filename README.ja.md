# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**言語:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | **日本語** | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **メインモデルを切り替えず、元の意味を 100% 保ったまま Token と API コストを最大削減。**  
> **日本語・タイ語・中国語・アラビア語などの現地語**でも、クラス名やファイル名を明示しない**口語的な英語**でも、`pdistill` が AI モデルに必要な**簡潔な技術仕様**へ変換します（`L0–L3` 選択可能・Prompt Cache 維持）。

- **入力 ~40%–75% / 出力 ~45%–65% 削減:** 冗長な表現を削りつつ、要件・ファイルパス・エッジケースを完全保持。 *入力の削減率はプロンプト本文のみの推定値です。チャットの自動モードでは、メインモデルは元のメッセージも受け取り、スキルも読み込みます。*
- **キャッシュ安全な軽量サブプロセス:** `/model` を絶対に切り替えず、`haiku`、無料 Gemini `flash-lite`、`qwen-turbo`、Local LLM へ委譲。
- **11+ CLI & クラウド対応:** Claude Code、`agy`、Gemini CLI、OpenCode、Codex、JCode、Qwen、DeepSeek Harness (Mac/Win)、GLM、Kimi、Trae + Cloudflare Workers AI, Google AI Studio、Vertex AI、Alibaba Cloud & Local LLM。

**作成者:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**リポジトリ:** https://github.com/sufarwee/prompt-distill • **ライセンス:** Apache-2.0

---

## クイックインストール（3つの主要方法 + 1つの代替方法）

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*貼り付け → Enter → `y` → `1` → `1` → 完了*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*貼り付け → Enter → `1` → `1` → 完了*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*貼り付け → Enter → `1` → `1` → 完了*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*貼り付け → Enter → `1` → `1` → 完了*

```bash
# オプション
npx prompt-distill-skill --manual            # 手動モード：/pdistill 指定時のみ実行
npx prompt-distill-skill --output-translate  # 出力翻訳 Add-on を有効化
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # クロスブランドで無料の Gemini flash-lite (agy CLI) を使用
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

## アーキテクチャ & 実例

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## プレビュー（Claude Code & Antigravity `agy` CLI）

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## インストール後の構成

- **共通設定ファイル:** `~/.pdistill/config.json`（全 CLI 共有。デフォルト `level: "L1"`、`trigger_mode: "auto"`、`output_translate: false`、`output_level: "L1"`、`provider: "auto"`）。
- **スキル導入先 (`SKILL.md` + `distill.py`):** Claude Code、Antigravity (`agy`)、Gemini CLI、OpenCode、Codex CLI、JCode CLI、Qwen CLI、DeepSeek Harness App (Mac + Windows) & CLI、GLM CLI、Kimi CLI、Trae。
- **統計・履歴ログ:** 累計および**日別 (7日)・週別 (4週)・月別 (6ヶ月)**の削減量を `~/.pdistill/stats.json` と `~/.pdistill/history.jsonl` に保存。

---

## コア機能 & Add-on (Extra Settings)

### 1. コア機能：入力の圧縮・翻訳（多言語 → 簡潔な技術英語）
- 日本語・中国語・タイ語・韓国語・アラビア語などは英語の 2〜3 倍の Token を消費します。`pdistill` は `/model` を切り替えずにサブプロセスで圧縮・翻訳し、Prompt Cache を 100% 維持します。

### 2. Add-on 1：出力コントロール（`output_translate` & `output_level`）
- **なぜ効果的か？** 上位モデル（Opus / Sonnet / GPT-4o / Qwen-Max）の出力 Token 単価は入力の **3〜5倍**であり、日本語で直接回答させると英語の **2〜3倍**の Token を消費します。
- **OFF 時（`output_translate: false`、デフォルト）：** メインモデルが直接**ユーザーの入力言語（日本語など）**で回答します。
- **ON 時（`/pdistill output on`）：** メインモデルは英語のみで回答し（高価な出力を **約45%–65%** 削減）、軽量モデルがコードやパスを保ったまま**要約せず逐語翻訳**します。
- **出力長を独立制御（`/pdistill output level L0|L1|L2|L3`）：** 入力 `L3`（超短縮）+ 出力 `L0/L1`（詳細）の組み合わせが可能です。

| モード | メインモデル出力 | 軽量モデル翻訳 | コスト / クォータへの影響 | 最適な用途 |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(デフォルト)* | ~600 日本語 tokens (100% 高単価) | 0 | 通常コスト、最速レスポンス | 短い回答 |
| **`output_translate: true`** *(Add-on)* | ~250 英語 tokens (**出力 -58%**) | ~250 入力 + ~600 出力 (10–30× 安価、**`agy` は無料**) | **実質 ~40–58% 削減** (+1–2秒) | 長文解説・API 予算節約 |

### 3. Add-on 2：外部・クロスブランド軽量モデル連携（`provider`）

| プロバイダー | `provider` 設定値 | デフォルト軽量モデル | API キー / 環境変数 |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | `agy` CLI 経由で無料 |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | キー不要 (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## 圧縮レベル（デフォルト `L1` — 元の意味を 100% 保持）

| レベル | モード | 動作 |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | 詳細を一切省かず正確な技術英語へ翻訳 |
| **`L1`** | **Balanced *(デフォルト)*** | 冗長表現を削り、パス・エラー・エッジケースを保持 |
| **`L2`** | **Key Bullets** | 全要件を保持したまま 3〜5 個の箇条書きへ整理 |
| **`L3`** | **Ultra Short** | 1〜3 行の超短縮入力（回答の長さは `output_level` で別途設定） |

## 主なコマンド & ターミナル統計

```text
/pdistill <プロンプト>               # 即座に圧縮して実行
/pdistill set L0|L1|L2|L3            # 入力圧縮レベルを設定
/pdistill target en|same             # en = 英語に翻訳+圧縮 | same = 元の言語のまま圧縮
/pdistill output on|off              # 出力翻訳 Add-on の有効/無効を切り替え
/pdistill output level L0|L1|L2|L3   # 出力の長さを入力レベルと独立して設定
/pdistill output lang ja|th|auto     # 出力翻訳の対象言語を設定
/pdistill provider <name>            # クラウド/ローカルプロバイダーを切り替え
/pdistill auto | manual              # 自動/手動モードを切り替え
/pdistill stats | log                # 日別・週別・月別統計または履歴を表示
raw: <プロンプト>                    # このメッセージのみ pdistill をスキップ
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 全体 + 日別(7日) + 週別(4週) + 月別(6ヶ月)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 日別のみ (weekly / monthly / --json 可)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 直近 10 件の履歴
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # ステータスバー用 1 行表示
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # スキル自動更新（設定と統計を保持）
```

### ChatGPT / Gemini アプリ & アンインストール
- **ChatGPT / Gemini:** [`APP_PROMPT.md`](APP_PROMPT.md) の内容を Custom Instructions または Gem に貼り付けて `/pdistill` を使用してください。
- **アップデート:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **アンインストール (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
