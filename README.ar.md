<div dir="rtl">

# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**اللغات:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | **العربية** | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **اكتب طلبك بلغتك. يستلم نموذجك الرئيسي مواصفة قصيرة بالإنجليزية.**

يحوّل `pdistill` الطلب المكتوب بالتايلاندية أو الصينية أو اليابانية أو العربية أو الروسية أو بإنجليزية مسهبة إلى مواصفة تقنية منظمة، باستخدام نموذج صغير يعمل على الجانب.

- **يحذف الحشو:** تُسقط التحيات وعبارات المجاملة والتكرار (من المستوى `L1` فما فوق). تبقى المتطلبات ومسارات الملفات وتفاصيل الأخطاء.
- **تحكّم في الرموز:** اضبط مستوى المدخلات ومستوى الرد كلًّا على حدة. قد تصبح المطالبات القصيرة جدًا أطول. *في الوضع التلقائي داخل المحادثة، يظل النموذج الرئيسي يستلم رسالتك الأصلية ويحمّل المهارة.*
- **دون تبديل النموذج:** لا يشغّل `/model` أبداً، فيبقى prompt cache لديك.
- **يعمل مع:** Claude Code و Antigravity (`agy`) و Gemini CLI و OpenCode و Codex و JCode و Qwen و DeepSeek Harness (Mac/Windows) و GLM و Kimi و Trae.

**المؤلف:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**المستودع:** https://github.com/sufarwee/prompt-distill • **الرخصة:** Apache-2.0

---

## التثبيت السريع

</div>

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

<div dir="rtl">

*الصق ← Enter ← `y` ← `1` ← `1` ← تم*

</div>

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

<div dir="rtl">

*الصق ← Enter ← `1` ← `1` ← تم*

</div>

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

<div dir="rtl">

*الصق ← Enter ← `1` ← `1` ← تم*

</div>

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

<div dir="rtl">

*الصق ← Enter ← `1` ← `1` ← تم*

### خيارات التثبيت

</div>

```bash
npx prompt-distill-skill --manual                                            # التشغيل عند /pdistill فقط
npx prompt-distill-skill --output-translate                                  # إضافة: تفعيل ترجمة المخرجات المخصصة
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # التثبيت لأدوات CLI/التطبيقات المكتشفة فقط
npx prompt-distill-skill --doctor                                            # فحص التثبيت والأذونات والتعارضات
npx prompt-distill-skill --uninstall [--purge]                               # إزالة المهارات والقواعد التلقائية بشكل نظيف
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # أدوات CLI محددة
```

<div dir="rtl">

---

## البنية وسير العمل

</div>

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

<div dir="rtl">

## لقطات الشاشة

</div>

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

<div dir="rtl">

## معاينة (Claude Code و Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + عملية `haiku` الفرعية)

</div>

![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

<div dir="rtl">

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` وإحصائيات `-s`)

</div>

![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

<div dir="rtl">

---

## ما الذي يُثبَّت

- **الإعدادات:** `~/.pdistill/config.json`، مشتركة بين جميع أدوات CLI. القيم الافتراضية: `level: "L1"`، `trigger_mode: "auto"`، `output_translate: false`, `output_level: "L1"`، `provider: "auto"`.
- **القاعدة التلقائية:** تُضاف مرة واحدة إلى `CLAUDE.md` و `GEMINI.md` و `AGENTS.md` و `QWEN.md`.
- **الإحصائيات:** `~/.pdistill/stats.json` و `history.jsonl`.
- **المهارة** (`SKILL.md` + `distill.py`):

| الأداة | مجلد المهارة |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`، `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (ومجلد بيانات التطبيق إن كان مثبتاً) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## كيف يعمل

### تقطير الإدخال

قد يستهلك النص التايلاندي ونصوص CJK عدد Tokens أكبر بـ 2–3× من الإنجليزية. يترجمه `pdistill` ويضغطه بنموذج صغير في عملية منفصلة:

| ما تستخدمه | النموذج الصغير |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`، مع الرجوع إلى `gemini-4-hydrogen-medium` عند التعذر |
| OpenCode و Codex و Qwen و DeepSeek Harness و Trae و Kimi, Gemini CLI, JCode, GLM | `auto-lite` أو مزودك السحابي |

للحفاظ على حصة Haiku لديك، اختر Gemini 4 Hydrogen عبر `agy` CLI عند التثبيت الأول، أو باستخدام `--provider=agy`، أو بالأمر `/pdistill provider agy`.

تعرض كل عملية تشغيل مقدار ما وفرته:

</div>

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

<div dir="rtl">

تبقى مراجع الصور ومسارات الملفات مع خطوتها، وتُقسّم الطلبات المركبة إلى مهام مرقمة.

### ترجمة المخرجات (اختيارية)

تكلّف Output tokens في النماذج الرائدة 3–5× أكثر من Input tokens. شغّل هذه الميزة بالأمر `/pdistill output on`: يجيب النموذج الرئيسي بالإنجليزية، ثم يترجم النموذج الصغير الإجابة كاملة، دون تلخيص، إلى لغتك.

عندما تكون متوقفة (الوضع الافتراضي)، يرد النموذج الرئيسي بلغتك ولا يمس `pdistill` المخرجات.

يُضبط طول الرد بشكل منفصل عن مستوى الإدخال: `/pdistill output level L0|L1|L2|L3`.

**قياس فعلي:** تقرير خطأ واحد بلغ على Claude Sonnet 5.5 ‏98 رمزًا بالتايلندية و42 بالإنجليزية (33 و30 على Gemini Flash)، ديسمبر 2026. يعتمد توفير المال بترجمة الردود على نموذجك وطول الرد، فخطوة الترجمة تستهلك رموزًا أيضًا.

**قياس أولي (عينة صغيرة):** استخدمت الإجابات بالإنجليزية رموز إخراج أقل بنسبة 24–50% من النموذج الرئيسي مقارنة بالتايلاندية. الترجمة العكسية لا تجدي إلا إذا كان النموذج الصغير أرخص بكثير. أبقِها معطلة حتى تقيس بنفسك. الجداول والقيود: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### مزودون آخرون

لا يحتاج `distill.py` إلى أي حزم Python. اختر مزوداً بالأمر `/pdistill provider <name>`:

| المزود | إعداد `provider` | النموذج الخفيف الافتراضي | المصادقة / متغير البيئة |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` أو `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` أو `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` اختياري) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | لا شيء (`LOCAL_LLM_BASE` اختياري) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **مزود مخصص متوافق مع OpenAI** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

مثال على Alibaba Cloud:

</div>

```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

<div dir="rtl">

> **مفاتيح API:** مرّرها كمتغيرات بيئة. لا يكتبها `pdistill` في ملف إعداداته، ويحجب الأسرار في سجله. وإن أردت العمل دون أي مفتاح، استخدم `--provider=agy` أو `--provider=local`.

---

## طريقة الاستخدام

### مستويات الضغط (`L1` افتراضي)

| المستوى | الوضع | السلوك |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | ترجمة إنجليزية تقنية دقيقة دون حذف أي تفصيل. |
| **`L1`** | **Balanced *(افتراضي)*** | إنجليزية محكمة بضغط خفيف؛ تحتفظ بكل المسارات والأخطاء والحالات الحدّية. |
| **`L2`** | **Key Bullets** | منظمة في 3–5 نقاط إنجليزية موجزة تحفظ كل متطلب. |
| **`L3`** | **Ultra Short** | مقطّرة في 1–3 أسطر شديدة الاختصار (طول الرد يُضبط بشكل منفصل عبر `output_level`). |

### أوامر المحادثة و CLI

</div>

```text
/pdistill <prompt>             # تشغيل فوري (يعمل في الوضعين auto و manual)
/pdistill L0|L2|L3 <prompt>    # تغيير مستوى الضغط لطلب واحد
/pdistill set L0|L1|L2|L3      # ضبط المستوى الافتراضي في ~/.pdistill/config.json
/pdistill target en|same       # en = ترجمة إلى EN + ضغط (افتراضي) | same = ضغط فقط
/pdistill output on|off        # تفعيل/إيقاف إضافة ترجمة المخرجات
/pdistill show on|off          # عرض النسخة الإنجليزية من الطلب، للتحقق أو لتعلّم الإنجليزية (معطّل افتراضيًا). Claude Code: يعرضها hook من النموذج الصغير دون تكلفة إضافية. واجهات CLI الأخرى: يطبعها النموذج الرئيسي فتُستهلك رموز OUTPUT إضافية بسعر المخرجات لذلك النموذج (يختلف حسب المزوّد والنموذج)
/pdistill trigger list|add|rm  # كلمات التفعيل: list | add <كلمة> | rm <كلمة> (مهام الملفات والويب بلا رموز، انظر Word-trigger)
/pdistill output level L0|L1|L2|L3  # ضبط إسهاب الرد بشكل مستقل عن مستوى الإدخال
/pdistill output lang <code>   # ضبط اللغة الهدف لترجمة المخرجات (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # ضبط مزود الواجهة الخلفية (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # التبديل بين الوضع التلقائي في الخلفية ووضع /pdistill فقط
/pdistill log                  # السجل الأخير
/pdistill stats daily|weekly|monthly  # التوفير حسب اليوم / الأسبوع / الشهر
/pdistill status               # الإعدادات: المزوّد، النماذج الخفيفة، شريط الحالة، hook
/pdistill usage                # الرموز الموفَّرة اليوم / أمس / الأسبوع / الشهر / آخر 7 أيام
/pdistill stats                # النشاط: التتابع، أكثر الأيام نشاطًا
/pdistill config               # المستويات، اللغة، ترجمة المخرجات
/pdistill tools                # الرموز الموفَّرة حسب الأداة (Claude Code, agy ...)
/pdistill stats today|yesterday  # الرموز الموفَّرة اليوم / أمس
/pdistill help                 # قائمة كل الأوامر
/pdistill reset               # مسح الإحصاءات والسجل (تُحفظ نسخة احتياطية)
/pdistill statusline on|off   # إظهار شريط الحالة في Claude Code, agy, Qwen CLI أو إخفاؤه
/pdistill hook on|off         # اختزال وإحصاء كل موجّه غير إنجليزي تلقائيًا (Claude Code فقط؛ افتح جلسة جديدة)
raw: <prompt>                  # تجاوز pdistill لرسالة واحدة
```

<div dir="rtl">

إحصائيات الطرفية وإضافة ترجمة المخرجات والسجل (`distill.py`):

</div>

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # الإجمالي + التفصيل اليومي / الأسبوعي / الشهري
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # التفصيل اليومي فقط (أيضاً: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # السجل الأخير (آخر 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # شريط حالة مختصر من سطر واحد (مع توفير اليوم)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # تفعيل إضافة ترجمة المخرجات
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # معاينة meta prompt دون استدعاء LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # تحديث المهارات تلقائياً (مع الاحتفاظ بالإعدادات والإحصائيات)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # التحقق من وجود إصدار أحدث
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # المساعدة
```

| مكان عرض الإحصاءات | CLI |
|---|---|
| شريط الحالة (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| السطر الأخير من كل رد أو `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, أخرى (بلا شريط حالة مخصص) |


<div dir="rtl">

### تطبيقات سطح المكتب والويب

تشغّل هذه التطبيقات التعليمات فقط، لا `distill.py`. لا يوجد أمر `/pdistill` في محادثة Gemini أو ChatGPT: اطلب ذلك بعبارة عادية.

- **ChatGPT:** الصق [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) في Settings → Personalization → Custom Instructions.
- **Gemini (الويب وتطبيق Mac):** في [gemini.google.com](https://gemini.google.com/)، انتقل إلى Customize (أو More) → Skills → Upload، واختر [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). أو الصق `APP_PROMPT.md` في Gem جديد.
- **تطبيق Claude، تبويب Chat:** ارفع `SKILL.md` من [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities)، أو الصق `APP_PROMPT.md` في Project.
- **تطبيق Claude، تبويب Code** (الخطط المدفوعة): يلتقط المهارة المثبتة تلقائياً.

### التحديث وإلغاء التثبيت

يحتفظ التحديث بإعداداتك وإحصائياتك.

| طريقة التثبيت | التحديث | إلغاء التثبيت |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | شغّل أمر التثبيت مرة أخرى | `npx prompt-distill-skill --uninstall --purge` (يتطلب Node.js) |

يمكنك أيضاً التحديث من أي تثبيت بالأمر `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

دون Node.js، احذف الملفات يدوياً، ثم أزل كتلة `PDISTILL_AUTO_RULE` من ملف `CLAUDE.md` أو `GEMINI.md` أو `AGENTS.md` أو `QWEN.md` لديك.

تنظيف ملفات المهارة (macOS / Linux):

</div> (+ `~/.pdistill`)

```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```

<div dir="rtl">

تنظيف ملفات المهارة (Windows PowerShell):

</div> (+ `~/.pdistill`)

```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

<div dir="rtl">

---

**المؤلف والمشرف:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

</div>

## Word-trigger: مهام بلا رموز

أضف كلمة تفعيل (الافتراضي `in folder` أو `ในโฟลเดอร์`) إلى طلبك فتُنفَّذ مهام الملفات والويب بشيفرة Python عادية دون استدعاء النموذج الرئيسي (صفر رموز ولا يمس ذاكرة الـ prompt cache). ما لا تعرفه الشيفرة يذهب إلى أصغر نموذج بصلاحية قراءة فقط. أمثلة: `find class LoginForm in folder`, `zip src in folder`. الإدارة: `/pdistill trigger list|add|rm`. الجدول الكامل: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
