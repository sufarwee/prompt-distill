# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**언어:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어** | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **메인 모델을 바꾸지 않고, 원래 의미를 100% 유지하면서 토큰과 API 예산을 최대 절감.**  
> **한국어·태국어·중국어·아랍어 같은 현지 언어**는 물론, 정확한 클래스나 파일명을 적지 않은 **서술형 영어** 프롬프트도 AI 모델이 실제로 필요로 하는 **핵심 기술 명세**로 정제합니다 (`L0–L3` 선택 가능 · Prompt Cache 유지).

- **입력 ~40%–75% / 출력 ~45%–65% 절감:** 불필요한 수식어를 제거하고 요구사항·파일 경로·엣지 케이스는 그대로 보존합니다. *입력 절감률은 프롬프트 텍스트만의 추정치입니다. 채팅 자동 모드에서는 메인 모델이 원문도 받고 스킬도 로드합니다.*
- **캐시 안전 경량 서브프로세스:** `/model`을 절대 전환하지 않으며 `haiku`, 무료 Gemini `flash-lite`, `qwen-turbo` 또는 Local LLM에 위임합니다.
- **11+ CLI & 클라우드 지원:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**작성자:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**저장소:** https://github.com/sufarwee/prompt-distill • **라이선스:** Apache-2.0

---

## 빠른 설치 (3가지 주요 방법 + 1가지 대체 방법)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*붙여넣기 → Enter → `y` → `1` → `1` → 완료*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*붙여넣기 → Enter → `1` → `1` → 완료*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*붙여넣기 → Enter → `1` → `1` → 완료*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*붙여넣기 → Enter → `1` → `1` → 완료*

```bash
# 추가 옵션
npx prompt-distill-skill --manual            # 수동 모드: /pdistill 입력 시에만 실행
npx prompt-distill-skill --output-translate  # 출력 번역 Add-on 활성화
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # 크로스 브랜드 무료 Gemini flash-lite (agy CLI) 사용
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

## 아키텍처 & 실전 예시

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## 미리보기 (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## 설치 구성 요소

- **중앙 설정 파일:** `~/.pdistill/config.json` (모든 CLI 공유; 기본값 `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **스킬 설치 대상 (`SKILL.md` + `distill.py`):** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI, Trae.
- **통계 및 기록:** 누적 및 **일별(7일)·주별(4주)·월별(6개월)** 토큰 절약 내역을 `~/.pdistill/stats.json` 및 `~/.pdistill/history.jsonl`에 저장.

---

## 핵심 기능 & Add-on (Extra Settings)

### 1. 핵심 기능: 입력 압축 및 번역 (모든 언어 → 간결한 기술 영어)
- 한국어·태국어·중국어·일본어·아랍어 등은 영어보다 2~3배 많은 토큰을 소비합니다. `pdistill`은 `/model` 전환 없이 서브프로세스로 변환해 Prompt Cache를 100% 유지합니다.

### 2. Add-on 1: 출력 제어 (`output_translate` & `output_level`)
- **왜 필요한가요?** 상위 모델(Opus / Sonnet / GPT-4o / Qwen-Max)의 출력 토큰 단가는 입력보다 **3~5배 비싸며**, 한국어로 직접 답변하면 영어보다 **2~3배 많은 출력 토큰**이 소모됩니다.
- **OFF 상태 (`output_translate: false`, 기본값):** 메인 모델이 **사용자의 입력 언어(한국어 등)**로 직접 답변합니다.
- **ON 상태 (`/pdistill output on`):** 메인 모델은 영어로만 답변해 고비용 출력을 **~45%–65%** 절감하고, 경량 모델이 코드·경로를 보존해 **요약 없이 직역**합니다.
- **독립적 출력 길이 설정 (`/pdistill output level L0|L1|L2|L3`):** 입력은 `L3`(초단축)로 보내고 출력은 `L0/L1`(상세)로 받을 수 있습니다.

| 모드 | 메인 모델 출력 | 경량 모델 번역 | 비용 / 할당량 영향 | 추천 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(기본값)* | ~600 한국어 토큰 (100% 고단가) | 0 | 기본 비용, 가장 빠른 응답 | 짧은 질의응답 |
| **`output_translate: true`** *(Add-on)* | ~250 영어 토큰 (**메인 출력 -58%**) | ~250 입력 + ~600 출력 (10–30× 저렴, **`agy` 무료**) | **실제 ~40–58% 비용 절감** (+1–2초) | 긴 설명, API 예산 절약 |

### 3. Add-on 2: 외부 · 크로스 브랜드 경량 모델 라우팅 (`provider`)

| 제공사 | `provider` 값 | 기본 경량 모델 | API 키 / 환경변수 |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | `agy` CLI로 무료 |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | 키 불필요 (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## 압축 레벨 (기본 `L1` — 원래 의미 100% 유지)

| 레벨 | 모드 | 동작 |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | 세부 사항을 생략하지 않고 정확한 기술 영어로 번역 |
| **`L1`** | **Balanced *(기본값)*** | 군더더기를 줄이고 경로·오류·엣지 케이스 보존 |
| **`L2`** | **Key Bullets** | 모든 요구사항을 유지하며 3~5개 핵심 요점으로 구조화 |
| **`L3`** | **Ultra Short** | 1~3줄 초단축 입력 (응답 길이는 `output_level`로 별도 설정) |

## 주요 명령어 & 터미널 통계

```text
/pdistill <프롬프트>                 # 즉시 압축 및 실행
/pdistill set L0|L1|L2|L3            # 입력 압축 레벨 설정
/pdistill target en|same             # en = 영어 번역+압축 | same = 원어 그대로 압축
/pdistill output on|off              # 출력 직역 Add-on 켜기/끄기
/pdistill output level L0|L1|L2|L3   # 입력 레벨과 독립적으로 출력 길이 설정
/pdistill output lang ko|th|auto     # 출력 직역 대상 언어 설정
/pdistill provider <name>            # 클라우드/로컬 프로바이더 변경
/pdistill auto | manual              # 자동/수동 모드 전환
/pdistill stats | log                # 일별·주별·월별 통계 또는 최근 기록 보기
raw: <프롬프트>                      # 이 메시지만 pdistill 건너뛰기
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 전체 + 일별(7일) + 주별(4주) + 월별(6개월)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 일별만 보기 (weekly / monthly / --json 지원)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 최근 10건 기록
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # 상태바용 1줄 요약
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # 스킬 자동 업데이트 (설정 및 통계 유지)
```

### ChatGPT / Gemini 앱 & 제거
- **ChatGPT / Gemini:** [`APP_PROMPT.md`](APP_PROMPT.md) 내용을 Custom Instructions 또는 Gem에 붙여넣고 `/pdistill`을 입력하세요.
- **업데이트:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **제거 (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
