# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Idiomas:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | [Tiếng Việt](https://github.com/sufarwee/prompt-distill/blob/main/README.vi.md) | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | **Español**</sub>

> **Escribe los prompts en tu propio idioma. Tu modelo principal recibe una especificación breve en inglés.**

`pdistill` convierte un prompt en tailandés, chino, japonés, árabe, ruso o en un inglés farragoso en una especificación técnica estructurada, usando un modelo pequeño en paralelo.

- **Elimina las palabras de relleno:** se descartan saludos, fórmulas de cortesía y repeticiones (a partir del nivel `L1`). Se mantienen los requisitos, las rutas de archivos y los detalles de errores.
- **Control de tokens:** ajusta por separado el nivel de entrada y el de respuesta. Los prompts muy cortos pueden salir más largos. *En el modo automático del chat, el modelo principal sigue recibiendo tu mensaje original y carga la skill.*
- **Sin cambiar de modelo:** nunca ejecuta `/model`, así que tu prompt cache se conserva.
- **Funciona con:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi y Trae.

**Autor:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **Licencia:** Apache-2.0

---

## Instalación rápida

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

### Opciones de instalación
```bash
npx prompt-distill-skill --manual                                            # Se ejecuta solo con /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: activar la traducción de salida personalizada
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Instalar solo para las CLI/apps detectadas
npx prompt-distill-skill --doctor                                            # Verificar instalaciones, permisos y conflictos
npx prompt-distill-skill --uninstall [--purge]                               # Eliminar limpiamente las skills y las reglas automáticas
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # CLI concretas
```

---

## Arquitectura y flujo de trabajo

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Capturas de pantalla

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

## Vista previa (Claude Code y Antigravity `agy` CLI)

### Claude Code (`/model opusplan` + subproceso `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` y estadísticas `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Qué se instala

- **Configuración:** `~/.pdistill/config.json`, compartida por todas las CLI. Valores predeterminados: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Regla automática:** se añade una sola vez a `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` y `QWEN.md`.
- **Estadísticas:** `~/.pdistill/stats.json` y `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Herramienta | Carpeta de la skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (y la carpeta de datos de la app, si está instalada) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Cómo funciona

### Destilación de la entrada

El texto en tailandés y CJK puede ocupar 2–3× más tokens que en inglés. `pdistill` lo traduce y comprime con un modelo pequeño en un proceso aparte:

| Si usas | Modelo pequeño |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, con `gemini-4-hydrogen-medium` como alternativa |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` o tu proveedor en la nube |

Para ahorrar tu cuota de Haiku, elige Gemini 4 Hydrogen mediante `agy` CLI en la primera instalación, con `--provider=agy` o con `/pdistill provider agy`.

Cada ejecución muestra lo que ha ahorrado:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Las referencias a imágenes y las rutas de archivos permanecen con su paso, y las peticiones compuestas se dividen en tareas numeradas.

### Traducción de la salida (opcional)

En los modelos insignia, los tokens de salida cuestan 3–5× más que los de entrada. Actívala con `/pdistill output on`: el modelo principal responde en inglés y después el modelo pequeño traduce la respuesta completa a tu idioma, sin resumir.

Cuando está desactivada (valor predeterminado), el modelo principal responde en tu idioma y `pdistill` no toca la salida.

La longitud de la respuesta se configura aparte del nivel de entrada: `/pdistill output level L0|L1|L2|L3`.

**Medido:** un mismo informe de error ocupó en Claude Sonnet 5.5 98 tokens en tailandés y 42 en inglés (33 y 30 en Gemini Flash), diciembre de 2026. Que traducir las respuestas ahorre dinero depende del modelo y de la longitud; la traducción también consume tokens.

**Benchmark inicial (muestra pequeña):** las respuestas en inglés usaron entre 24 % y 50 % menos tokens de salida del modelo principal que en tailandés. Volver a traducir solo compensa si el modelo pequeño es mucho más barato. Déjalo desactivado hasta medirlo en tu uso. Tablas y límites: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Otros proveedores

`distill.py` no necesita paquetes de Python. Elige un proveedor con `/pdistill provider <name>`:

| Proveedor | `provider` en la configuración | Modelo ligero predeterminado | Autenticación / variable de entorno |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` or `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` opcional) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Ninguna (`LOCAL_LLM_BASE` opcional) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Custom OpenAI-Compatible** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Ejemplo con Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **Claves API:** pásalas como variables de entorno. `pdistill` no las escribe en su configuración y oculta los secretos en su historial. Para no usar ninguna clave, usa `--provider=agy` o `--provider=local`.

---

## Cómo usarlo

### Niveles de compresión (`L1` predeterminado)
| Nivel | Modo | Comportamiento |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Traducción técnica precisa al inglés sin omitir ningún detalle. |
| **`L1`** | **Balanced *(Predeterminado)*** | Inglés conciso con compresión ligera; conserva todas las rutas, errores y casos límite. |
| **`L2`** | **Key Bullets** | Estructurado en 3–5 viñetas concisas en inglés que preservan cada requisito. |
| **`L3`** | **Ultra Short** | Destilado en 1–3 líneas ultracompactas (la longitud de la respuesta se ajusta aparte con `output_level`). |

### Comandos en el chat y la CLI
```text
/pdistill <prompt>             # Ejecutar al instante (en modo auto y manual)
/pdistill L0|L2|L3 <prompt>    # Cambiar el nivel de compresión para un solo prompt
/pdistill set L0|L1|L2|L3      # Definir el nivel predeterminado en ~/.pdistill/config.json
/pdistill target en|same       # en = traducir a EN + comprimir (predeterminado) | same = solo comprimir
/pdistill output on|off        # Activar/desactivar el add-on de traducción de salida
/pdistill show on|off          # Muestra la versión en inglés de tu prompt, para revisarla o aprender inglés (desactivado por defecto). Claude Code: la muestra el hook con el modelo pequeño, sin coste extra. Otros CLI: la imprime el modelo principal, lo que cuesta tokens de SALIDA extra al precio de salida del modelo (varía según proveedor y modelo)
/pdistill trigger list|add|rm  # Palabras trigger: list | add <palabra> | rm <palabra> (tareas de archivos y web sin tokens, ver Word-trigger)
/pdistill output level L0|L1|L2|L3  # Ajustar la extensión de las respuestas con independencia del nivel de entrada
/pdistill output lang <code>   # Definir el idioma destino de la traducción de salida (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Definir el proveedor backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Alternar entre modo automático en segundo plano y solo /pdistill
/pdistill log                  # Historial reciente
/pdistill stats daily|weekly|monthly  # Ahorro por día / semana / mes
/pdistill status               # Ajustes: proveedor, modelos ligeros, barra de estado, hook
/pdistill usage                # Tokens ahorrados hoy / ayer / semana / mes / últimos 7 días
/pdistill stats                # Actividad: rachas, día más activo
/pdistill config               # Niveles, idioma, traducción de salida
/pdistill tools                # Tokens ahorrados por herramienta (Claude Code, agy ...)
/pdistill stats today|yesterday  # Tokens ahorrados hoy / ayer
/pdistill help                 # Lista de todos los comandos
/pdistill reset               # Borrar estadísticas e historial (se guarda copia)
/pdistill statusline on|off   # Mostrar u ocultar la barra de estado en Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Destilar y contar automáticamente cada prompt que no esté en inglés (solo Claude Code; abre una sesión nueva)
raw: <prompt>                  # Saltarse pdistill en un solo mensaje
```

Estadísticas en terminal, add-on de traducción de salida e historial (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Total + desglose diario / semanal / mensual
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Solo desglose diario (también: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Historial reciente (últimos 10)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Barra de estado compacta de 1 línea (con el ahorro de hoy)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Activar el add-on de traducción de salida
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Previsualizar el metaprompt sin llamar a un LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Actualizar las skills automáticamente (conserva config y estadísticas)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Comprobar si hay una versión más reciente
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Ayuda
```

| Dónde ver las estadísticas | CLI |
|---|---|
| Barra de estado (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Última línea de cada respuesta o `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, otros (sin línea de estado personalizable) |


### Apps de escritorio y web

Estas ejecutan solo las instrucciones, no `distill.py`. El chat de Gemini y de ChatGPT no tiene el comando `/pdistill`: pídelo con palabras normales.

- **ChatGPT:** pega [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) en Settings → Personalization → Custom Instructions.
- **Gemini (web y app para Mac):** en [gemini.google.com](https://gemini.google.com/), ve a Customize (o More) → Skills → Upload y elige [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). O pega `APP_PROMPT.md` en un Gem nuevo.
- **App de Claude, pestaña Chat:** sube `SKILL.md` en [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), o pega `APP_PROMPT.md` en un Proyecto.
- **App de Claude, pestaña Code** (planes de pago): detecta automáticamente la skill instalada.

### Actualizar y desinstalar

Al actualizar se conservan tu configuración y tus estadísticas.

| Instalado con | Actualizar | Desinstalar |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | vuelve a ejecutar el comando de instalación | `npx prompt-distill-skill --uninstall --purge` (requiere Node.js) |

También puedes actualizar desde cualquier instalación con `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Sin Node.js, borra los archivos a mano y después elimina el bloque `PDISTILL_AUTO_RULE` de tu `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` o `QWEN.md`.

Limpieza de los archivos de la skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Limpieza de los archivos de la skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Autor y responsable del mantenimiento:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: tareas sin tokens

Con una palabra trigger (por defecto `in folder` / `ในโฟลเดอร์`) en tu prompt, las tareas de archivos y web las resuelve Python puro sin llamar al modelo principal (0 tokens, la caché del prompt queda intacta). Lo que el código no reconoce va al modelo más pequeño, solo lectura. Ejemplos: `find class LoginForm in folder`, `zip src in folder`. Gestión: `/pdistill trigger list|add|rm`. Tabla completa: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
