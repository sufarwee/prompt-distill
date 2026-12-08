# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**言語:** [English](README.md) | [ภาษาไทย](README.md#ภาษาไทย) | [简体中文](README.zh-CN.md) | **日本語** | [한국어](README.ko.md)

> **メインモデルを切り替えずに入力・出力トークンを削減 — 全言語・13+ CLI・DeepSeek Harness App (Mac + Windows)・Alibaba Cloud 対応**  
> **Claude Code** を中心に設計され、**Antigravity (`agy` CLI)**、**Gemini CLI**、**OpenCode**、**Codex CLI**、**JCode**、**Qwen CLI**、**DeepSeek Harness App (Mac + Windows) & CLI (`dsh`)**、**GLM CLI**、**Kimi CLI**、**Aider CLI**、**Warp CLI**、**Trae**、さらに **Alibaba Cloud (DashScope)**、**DeepSeek**、**Zhipu GLM**、**Moonshot**、**Volcano Engine**、**MiniMax**、**SiliconFlow** に対応しています。

**作成者:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**リポジトリ:** https://github.com/sufarwee/prompt-distill • **ライセンス:** Apache-2.0

---

## クイックインストール (Mac / Windows / Linux)

```bash
npx prompt-distill-skill                     # デフォルト：自動バックグラウンドモード（推奨）
npx prompt-distill-skill --manual            # 手動モード：/pdistill 指定時のみ実行
npx prompt-distill-skill --output-translate  # Phase 2 出力翻訳を有効化
```

その他のインストール方法:
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
npx prompt-distill-skill --only=claude,agy,opencode,qwen,dsh,trae,kimi
```

---

## 主な機能

1. **Phase 1（入力の圧縮・翻訳）：** 日本語・タイ語・中国語などのプロンプトをデフォルトでは各 CLI の軽量サブプロセス（`haiku`、`flash-lite`、`qwen-turbo`、`glm-4-flash`、`deepseek-chat`）で簡潔な技術英語に変換。初回対話インストール時または `--provider=agy` で、Claude Code 上でも Haiku の代わりに無料の Gemini `flash-lite`（`agy` CLI 経由）を選択可能です。`/model` を切り替えないため Prompt Cache を 100% 維持します。
2. **Phase 2（出力の逐語翻訳 — ON/OFF 切替可能・要約なし）：**
   - **OFF の場合（デフォルト `output_translate: false`）：** 入力のみを技術英語へ圧縮・翻訳し、メインモデルには**ユーザーの入力言語（日本語やタイ語など）で直接回答**するよう指示します（Skill は出力に介入しません）。
   - **ON の場合（`/pdistill output on`）：** メインモデル（Claude Code / OpenCode 等）は**英語のみ**で回答し、高価な出力トークンを節約します。
   - その後、最小の軽量モデルが英語の回答を日本語へ**要約せずそのまま逐語翻訳**します（コードブロックやパスも完全保持）。
3. **Alibaba Cloud & 中国系クラウド対応：** 標準ライブラリのみで動作し、`alibaba` / `dashscope`、`alibaba-intl`、`deepseek`、`zhipu`、`moonshot`、`volcengine`、`minimax`、`siliconflow`、`openai-compat` をサポート。
4. **日別・週別・月別トークン削減統計：**
   ```bash
   python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 全体 + 日別(7日) + 週別(4週) + 月別(6ヶ月)
   python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 日別のみ（weekly / monthly / --json も可）
   python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # ステータスバー用1行表示
   ```

---

## 主なコマンド

```text
/pdistill <プロンプト>          # 即座に圧縮して実行
/pdistill set L0|L1|L2|L3      # デフォルト圧縮レベルを設定
/pdistill target en|same       # en = 英語に翻訳+圧縮 | same = 元の言語のまま圧縮
/pdistill output on|off        # Phase 2 出力翻訳の有効/無効を切り替え
/pdistill output lang ja|th|auto # Phase 2 の出力言語を設定
/pdistill provider alibaba|... # クラウドプロバイダーを切り替え
/pdistill stats | log          # 日別・週別・月別統計または履歴を表示
raw: <プロンプト>               # このメッセージのみ pdistill をスキップ
```
