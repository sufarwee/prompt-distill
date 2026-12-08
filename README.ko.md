# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**언어:** [English](README.md) | [ภาษาไทย](README.md#ภาษาไทย) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어**

> **메인 모델을 바꾸지 않고 입력·출력 토큰 절약 — 모든 언어 · 13+ CLI · DeepSeek Harness App (Mac + Windows) · Alibaba Cloud 지원**  
> **Claude Code**를 중심으로 **Antigravity (`agy` CLI)**, **Gemini CLI**, **OpenCode**, **Codex CLI**, **JCode**, **Qwen CLI**, **DeepSeek Harness App (Mac + Windows) & CLI (`dsh`)**, **GLM CLI**, **Kimi CLI**, **Aider CLI**, **Warp CLI**, **Trae**는 물론 **Alibaba Cloud (DashScope)**, **DeepSeek**, **Zhipu GLM**, **Moonshot**, **Volcano Engine**, **MiniMax**, **SiliconFlow**까지 폭넓게 지원합니다.

**작성자:** SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist  
**저장소:** https://github.com/sufarwee/prompt-distill • **라이선스:** Apache-2.0

---

## 빠른 설치 (Mac / Windows / Linux)

```bash
npx prompt-distill-skill                     # 기본값: 자동 백그라운드 모드 (권장)
npx prompt-distill-skill --manual            # 수동 모드: /pdistill 입력 시에만 실행
npx prompt-distill-skill --output-translate  # Phase 2 출력 번역 활성화
```

기타 설치 방법:
```bash
uvx --from git+https://github.com/sufarwee/prompt-distill pdistill-install
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
npx prompt-distill-skill --only=claude,agy,opencode,qwen,dsh,trae,kimi
```

---

## 핵심 기능

1. **Phase 1 (입력 압축 및 번역):** 한국어·태국어·중국어·일본어 프롬프트를 기본값으로 각 CLI의 경량 서브프로세스(`haiku`, `flash-lite`, `qwen-turbo`, `glm-4-flash`, `deepseek-chat`)로 간결한 기술 영어로 변환합니다. 최초 대화형 설치 시 또는 `--provider=agy` 옵션으로 Claude Code에서도 Haiku 대신 무료 Gemini `flash-lite`(`agy` CLI 경유)를 선택할 수 있으며, `/model`을 전환하지 않아 Prompt Cache가 100% 유지됩니다.
2. **Phase 2 (출력 직역 모드 — ON/OFF 가능, 요약 없음):**
   - **OFF 상태 (기본값 `output_translate: false`):** 입력만 기술 영어로 압축·번역하고, 메인 모델에는 **사용자가 입력한 언어(한국어·태국어 등)로 직접 답변**하도록 지시하며 Skill은 출력에 개입하지 않습니다.
   - **ON 상태 (`/pdistill output on`):** 메인 모델(Claude Code / OpenCode 등)은 **영어**로만 답변하여 고비용 출력 토큰을 절약하고, 가장 작은 경량 모델이 답변을 한국어로 **요약 없이 그대로 직역**합니다(코드 블록·경로·명령어 보존).
3. **Alibaba Cloud 및 중국 클라우드 지원:** 추가 패키지 없이 Python 표준 라이브러리만으로 `alibaba` / `dashscope`, `alibaba-intl`, `deepseek`, `zhipu`, `moonshot`, `volcengine`, `minimax`, `siliconflow`, `openai-compat`를 지원합니다.
4. **일별·주별·월별 토큰 절약 통계:**
   ```bash
   python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # 전체 + 일별(7일) + 주별(4주) + 월별(6개월)
   python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # 일별만 보기 (weekly / monthly / --json 지원)
   python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # 상태바용 1줄 요약
   ```

---

## 주요 명령어

```text
/pdistill <프롬프트>            # 즉시 압축 및 실행
/pdistill set L0|L1|L2|L3      # 기본 압축 레벨 설정
/pdistill target en|same       # en = 영어 번역+압축 | same = 원어 그대로 압축
/pdistill output on|off        # Phase 2 출력 직역 켜기/끄기
/pdistill output lang ko|th|auto # Phase 2 대상 언어 설정
/pdistill provider alibaba|... # 클라우드 프로바이더 변경
/pdistill stats | log          # 일별·주별·월별 통계 또는 최근 기록 보기
raw: <프롬프트>                 # 이 메시지만 pdistill 건너뛰기
```
