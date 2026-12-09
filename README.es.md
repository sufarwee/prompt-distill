# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Idiomas:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | [Tiếng Việt](README.vi.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | **Español**</sub>

> **Máximo ahorro de Tokens y Presupuesto — sin cambiar de modelo ni perder el sentido original.**  
> Ya sea que escribas en tu **idioma local** (español, tailandés, chino, árabe, etc.) o en **inglés narrativo** sin especificar nombres exactos de clases o archivos, `pdistill` destila tu solicitud en **especificaciones técnicas precisas** (`L0–L3`), **preservando el 100% de la intención** y manteniendo intacta la Prompt Cache.

- **Ahorra ~40%–75% en Entrada y ~45%–65% en Salida:** Elimina el relleno manteniendo cada requisito, ruta de archivo y caso límite. *La cifra de entrada es una estimación solo del texto del prompt: en modo auto el modelo principal sigue recibiendo el mensaje original y carga la skill.*
- **Subproceso ligero seguro para la Caché:** Nunca cambia `/model` — delega a `haiku`, Gemini `flash-lite` gratis, `qwen-turbo` o Local LLM.
- **11+ CLIs y Proveedores Cloud:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud y Local LLM.

**Autor:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Licencia:** Apache-2.0

---

## Instalación Rápida (3 Métodos Principales + 1 Alternativo)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Pegar → Enter → `y` → `1` → `1` → Listo*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Pegar → Enter → `1` → `1` → Listo*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Pegar → Enter → `1` → `1` → Listo*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Pegar → Enter → `1` → `1` → Listo*

```bash
# Opciones adicionales
npx prompt-distill-skill --manual            # Modo manual: solo se ejecuta con /pdistill
npx prompt-distill-skill --output-translate  # Activar Add-on de traducción de salida
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Usar Gemini flash-lite gratis vía agy CLI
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

## Arquitectura y Ejemplos Reales

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

## Vista Previa (Claude Code y Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Qué Obtienes Después de Instalar

- **Configuración Central:** `~/.pdistill/config.json` (compartida entre todas las CLI; predeterminado `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Skills (`SKILL.md` + `distill.py`):** Instaladas para Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI y Trae.
- **Estadísticas e Historial:** Registra el ahorro acumulado, **diario (7 días), semanal (4 semanas) y mensual (6 meses)** en `~/.pdistill/stats.json` y `~/.pdistill/history.jsonl`.

---

## Funciones Principales y Add-ons (Extra Settings)

### 1. Función Principal: Destilación de Entrada (Cualquier Idioma → Inglés Técnico)
- Los idiomas distintos al inglés consumen 2–3× más tokens. `pdistill` traduce y condensa la entrada en un subproceso ligero sin cambiar `/model`, manteniendo la Prompt Cache al 100%.

### 2. Add-on 1: Control de Salida (`output_translate` y `output_level`)
- **¿Por qué importa?** Los tokens de salida en modelos principales (Opus / Sonnet / GPT-4o / Qwen-Max) cuestan **3–5× más** que los de entrada, y responder directamente en idiomas locales consume **2–3×** más que en inglés.
- **Cuando está Apagado (`output_translate: false`, Predeterminado):** El modelo principal responde directamente en **tu idioma original** sin latencia extra.
- **Cuando está Encendido (`/pdistill output on`):** El modelo principal responde en inglés conciso (**~45%–65% de ahorro en salida**), y el modelo ligero lo traduce **literalmente sin resumir** (conservando código y rutas).
- **Longitud de Respuesta Independiente (`/pdistill output level L0|L1|L2|L3`):** Ej. envía entrada `L3` (ultracorta) y recibe respuesta `L0/L1` (detallada).

| Modo | Salida Modelo Principal | Traducción Modelo Ligero | Impacto en Costo / Cuota | Ideal para |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Predeterminado)* | ~600 tokens locales (100% tarifa alta) | 0 | Costo estándar, máxima velocidad | Respuestas cortas |
| **`output_translate: true`** *(Add-on)* | ~250 tokens EN (**-58% salida principal**) | ~250 entrada + ~600 salida (10–30× más barato o **`agy` gratis**) | **Ahorro real ~40–58%** (+1–2s) | Explicaciones largas, presupuesto API |

### 3. Add-on 2: Enrutamiento a Modelos Ligeros Externos y Cloud (`provider`)

| Proveedor | Valor `provider` | Modelo Ligero Predeterminado | Clave API / Env Var |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Gratis vía `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Sin clave (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Niveles de Compresión (`L1` Predeterminado — 100% del Sentido Preservado)

| Nivel | Modo | Comportamiento |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traducción técnica precisa al inglés sin omitir ningún detalle |
| **`L1`** | **Balanced *(Predeterminado)*** | Inglés conciso; conserva rutas de archivos, errores y casos límite |
| **`L2`** | **Key Bullets** | Estructurado en 3–5 puntos clave manteniendo todos los requisitos |
| **`L3`** | **Ultra Short** | 1–3 líneas (la longitud de la respuesta se ajusta aparte con `output_level`) |

## Comandos Principales y Estadísticas en Terminal

```text
/pdistill <prompt>                   # Comprimir y ejecutar al instante
/pdistill set L0|L1|L2|L3            # Definir nivel de entrada
/pdistill target en|same             # en = traducir EN + comprimir | same = idioma original
/pdistill output on|off              # Activar/desactivar Add-on de traducción literal
/pdistill output level L0|L1|L2|L3   # Ajustar longitud de respuesta independiente de la entrada
/pdistill output lang es|th|auto     # Definir idioma destino de salida
/pdistill provider <name>            # Elegir proveedor cloud/local
/pdistill auto | manual              # Alternar entre modo automático y manual
/pdistill stats | log                # Ver estadísticas diarias/semanales/mensuales
raw: <prompt>                        # Omitir pdistill para un mensaje
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Estadísticas completas (día/semana/mes)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Solo diario (o weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # Últimos 10 registros
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Barra de estado en 1 línea
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Actualizar skill (conserva config y estadísticas)
```

### Apps ChatGPT y Gemini + Desinstalación
- **ChatGPT / Gemini:** Copia las instrucciones de [`APP_PROMPT.md`](APP_PROMPT.md) en Custom Instructions o un Gem y escribe `/pdistill <prompt>`.
- **Actualizar:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Desinstalar (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
