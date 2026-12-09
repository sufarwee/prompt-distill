<div dir="rtl">

# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**اللغات:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | **العربية** | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **أقصى توفير للـ Tokens والميزانية — دون تبديل النموذج الأساسي أو فقدان المعنى.**  
> سواء كنت تكتب **بلغتك المحلية** (العربية، التايلاندية، الصينية، اليابانية، إلخ) أو **بالإنجليزية السردية** دون تحديد أسماء الملفات أو الكلاسات بدقة، يقوم `pdistill` بتحويل طلبك إلى **مواصفات تقنية مركزة** بمستويات قابلة للاختيار (`L0–L3`) مع **الحفاظ على المعنى الأصلي بنسبة 100%** وبقاء Prompt Cache سليماً.

- **توفير ~40%–75% من الإدخال و ~45%–65% من الإخراج:** يزيل الحشو اللغوي مع الحفاظ على جميع المتطلبات والمسارات والحالات الخاصة. *نسبة توفير الإدخال تقدير لنص الطلب فقط: في الوضع التلقائي داخل المحادثة يستلم النموذج الرئيسي رسالتك الأصلية ويحمّل المهارة أيضاً.*
- **نموذج خفيف آمن للـ Cache:** لا يبدل `/model` أبداً — يمرر الترجمة إلى `haiku` أو Gemini `flash-lite` المجاني أو `qwen-turbo` أو Local LLM.
- **يعمل في كل مكان:** يدعم **11+ أداة CLI** (Claude Code، `agy`، Gemini CLI، OpenCode، Codex، JCode، Qwen، DeepSeek Harness Mac/Win، GLM، Kimi، Trae) + **Alibaba Cloud و Cloudflare Workers AI, Google AI Studio و Vertex AI و Local LLM**.

**المؤلف:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**المستودع:** https://github.com/sufarwee/prompt-distill • **الرخصة:** Apache-2.0

---

## التثبيت السريع (3 طرق رئيسية + طريقة احتياطية)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

</div>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*لصق ← Enter ← `y` ← اضغط `1` ← اضغط `1` ← تم*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*لصق ← Enter ← اضغط `1` ← اضغط `1` ← تم*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*لصق ← Enter ← اضغط `1` ← اضغط `1` ← تم*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*لصق ← Enter ← اضغط `1` ← اضغط `1` ← تم*

```bash
# خيارات إضافية
npx prompt-distill-skill --manual            # التشغيل عند كتابة /pdistill فقط
npx prompt-distill-skill --output-translate  # تفعيل إضافة ترجمة المخرجات
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # استخدام Gemini flash-lite المجاني عبر agy CLI
```

<div dir="rtl">

---

## المخطط المعماري وأمثلة حقيقية

</div>

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

<div dir="rtl">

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

## معاينة حية (Claude Code و Antigravity `agy` CLI)

</div>

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

<div dir="rtl">

---

## ما تحصل عليه بعد التثبيت

- **ملف إعدادات مركزي:** `~/.pdistill/config.json` (مشترك عبر جميع أدوات CLI؛ الافتراضي `level: "L1"`، `trigger_mode: "auto"`، `output_translate: false`، `output_level: "L1"`، `provider: "auto"`).
- **ملفات المهارة (`SKILL.md` + `distill.py`):** تُثبّت لـ Claude Code، Antigravity (`agy`)، Gemini CLI، OpenCode، Codex CLI، JCode CLI، Qwen CLI، DeepSeek Harness App (Mac + Windows) & CLI، GLM CLI، Kimi CLI، و Trae.
- **سجل الإحصائيات والتاريخ:** يتتبع توفير الـ Tokens التراكمي، **اليومي (7 أيام)، الأسبوعي (4 أسابيع)، والشهري (6 أشهر)** في `~/.pdistill/stats.json` و `~/.pdistill/history.jsonl`.

---

## الميزات الأساسية والإضافات (Add-ons)

### 1. الميزة الأساسية: ضغط وترجمة الإدخال (أي لغة ← إنجليزية تقنية)
- تستهلك اللغات غير الإنجليزية (العربية، التايلاندية، الصينية، اليابانية، الكورية، الروسية) 2–3× من الـ Tokens مقارنة بالإنجليزية.
- يقوم `pdistill` بترجمة وتكثيف الإدخال في عملية فرعية معزولة دون تغيير `/model` الرئيسي، مما يحافظ على Prompt Cache بنسبة 100%.

### 2. إضافة 1: التحكم في المخرجات (`output_translate` و `output_level`)
- **لماذا نحتاجها؟** تكلفة Output Tokens في النماذج الرائدة (Opus، Sonnet، GPT-4o، Qwen-Max) أعلى بـ **3–5×** من Input Tokens، والرد مباشرة بالعربية أو الصينية يستهلك **2–3×** أكثر من الإنجليزية.
- **عند الإيقاف (`output_translate: false` — الافتراضي):** يرد النموذج الرئيسي مباشرة **بلغتك الأصلية** دون تدخل إضافي.
- **عند التفعيل (`/pdistill output on`):** يرد النموذج الرئيسي بالإنجليزية المركزة (توفير **~45%–65%** من تكلفة الإخراج)، ثم يترجم النموذج الخفيف الرد **حرفياً دون تلخيص** مع الحفاظ على الأكواد والمسارات.
- **تحكم مستقل بطول الرد (`/pdistill output level L0|L1|L2|L3`):** يمكنك مثلاً إرسال إدخال `L3` (مختصر جداً) وطلب رد `L0` أو `L1` (مفصل).

| الوضع | مخرجات النموذج الرئيسي | ترجمة النموذج الخفيف | التأثير على التكلفة | الأنسب لـ |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(افتراضي)* | ~600 token عربي (سعر كامل) | 0 | التكلفة العادية، أسرع استجابة | الردود السريعة القصيرة |
| **`output_translate: true`** *(إضافة)* | ~250 token إنجليزي (**-58% من مخرجات الرئيسي**) | ~250 إدخال + ~600 إخراج (أرخص 10–30× أو **مجاني عبر `agy`**) | **توفير فعلي ~40–58%** (+1–2 ثانية) | الشروحات الطويلة وميزانية API |

### 3. إضافة 2: توجيه النماذج الخفيفة الخارجية والسحابية (`provider`)

| المزود | قيمة `provider` | النموذج الخفيف الافتراضي | متغير البيئة / المفتاح |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | مجاني عبر `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | بدون مفتاح (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## مستويات الضغط (`L1` افتراضي — الحفاظ على المعنى 100%)

| المستوى | الوضع | السلوك |
| :--- | :--- | :--- |
| **`L0`** | **تفصيل كامل** | ترجمة إنجليزية تقنية دقيقة دون حذف أي تفاصيل |
| **`L1`** | **متوازن *(افتراضي)*** | إنجليزية مركزة تحذف الحشو وتحافظ على المسارات والحالات الخاصة |
| **`L2`** | **نقاط رئيسية** | تلخيص منظم في 3–5 نقاط تقنية مع حفظ كل المتطلبات |
| **`L3`** | **مختصر جداً** | تكثيف في 1–3 أسطر (طول الرد يُضبط بشكل منفصل عبر `output_level`) |

## الأوامر الأساسية وإحصائيات الطرفية

</div>

```text
/pdistill <prompt>                   # ضغط وتنفيذ فوري
/pdistill set L0|L1|L2|L3            # ضبط مستوى ضغط الإدخال
/pdistill output on|off              # تفعيل/إيقاف ترجمة المخرجات الحرفية
/pdistill output level L0|L1|L2|L3   # ضبط طول الإجابة بشكل مستقل عن الإدخال
/pdistill output lang <code|auto>    # تحديد لغة المخرجات
/pdistill provider <name>            # اختيار المزود السحابي أو المحلي
/pdistill auto | manual              # التبديل بين الوضع التلقائي واليدوي
/pdistill stats | log                # عرض إحصائيات التوفير اليومية/الأسبوعية/الشهرية
raw: <prompt>                        # تجاوز pdistill لرسالة واحدة
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # الإحصائيات الكاملة (يومي/أسبوعي/شهري)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # اليومي فقط (أو weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # آخر 10 عمليات
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # شريط حالة من سطر واحد
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # تحديث المهارة مع الحفاظ على الإعدادات
```

<div dir="rtl">

### تطبيقات ChatGPT و Gemini (macOS / Web) وإلغاء التثبيت
- **ChatGPT / Gemini:** انسخ التعليمات من [`APP_PROMPT.md`](APP_PROMPT.md) إلى Custom Instructions أو Gem ثم اكتب `/pdistill <prompt>`.
- **التحديث:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **إلغاء التثبيت (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`

</div>
