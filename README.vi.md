# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

<sub>**Ngôn ngữ:** [EN](README.md) | [ไทย](README.md#ภาษาไทย) | [中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Melayu](README.ms.md) | [Indonesia](README.id.md) | **Tiếng Việt** | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md)</sub>

> **Tiết Kiệm Token & Ngân Sách API Tối Đa — Không Đổi Model Chính, Không Mất Ý Nghĩa Gốc.**  
> Dù bạn viết bằng **ngôn ngữ bản địa** (Tiếng Việt, Thái, Trung, Nhật, Ả Rập, Nga...) hay **tiếng Anh kiểu kể chuyện** chưa chỉ rõ tên class/file, `pdistill` tự động chắt lọc thành **đặc tả kỹ thuật súc tích** (`L0–L3`), **giữ nguyên 100% yêu cầu gốc** và bảo toàn Prompt Cache.

- **Tiết kiệm ~40%–75% Input & ~45%–65% Output:** Loại bỏ từ thừa trong khi giữ nguyên mọi ràng buộc, đường dẫn file và edge case. *Con số input chỉ là ước tính cho phần chữ của prompt: ở chế độ auto, model chính vẫn nhận tin nhắn gốc và nạp thêm skill.*
- **Sub-process Nhẹ An Toàn Cache:** Không bao giờ đổi `/model` — giao việc dịch cho `haiku`, Gemini `flash-lite` miễn phí, `qwen-turbo` hoặc Local LLM.
- **11+ CLI & Cloud:** Claude Code, `agy`, Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Win), GLM, Kimi, Trae + Cloudflare Workers AI, Google AI Studio, Vertex AI, Alibaba Cloud & Local LLM.

**Tác giả:** Sufarwee Dunyamat AKA SufarweeDeDev — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee  
**Repo:** https://github.com/sufarwee/prompt-distill • **Giấy phép:** Apache-2.0

---

## Cài Đặt Nhanh (3 Cách Chính + 1 Cách Dự Phòng)

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Dán → Enter → `y` → Nhấn `1` → Nhấn `1` → Xong*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Dán → Enter → Nhấn `1` → Nhấn `1` → Xong*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Dán → Enter → Nhấn `1` → Nhấn `1` → Xong*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Dán → Enter → Nhấn `1` → Nhấn `1` → Xong*

```bash
# Tùy chọn thêm
npx prompt-distill-skill --manual            # Chế độ thủ công: chỉ chạy khi gõ /pdistill
npx prompt-distill-skill --output-translate  # Bật Add-on dịch câu trả lời đầu ra
npx prompt-distill-skill --doctor            # Check installs & conflicts
npx prompt-distill-skill --uninstall         # Clean uninstall
npx prompt-distill-skill --provider=agy      # Dùng Gemini flash-lite miễn phí qua agy CLI
```

---

## Kiến Trúc & Ví Dụ Thực Tế

![PromptDistill Workflow](docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](docs/assets/pdistill-claude-examples.svg)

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

## Xem Trước (Claude Code & Antigravity `agy` CLI)

![Claude Code pdistill Preview](docs/assets/claude-code-preview.webp)
![Antigravity agy CLI pdistill Preview](docs/assets/agy-cli-preview.webp)

---

## Bạn Nhận Được Gì Sau Khi Cài Đặt

- **Cấu hình trung tâm:** `~/.pdistill/config.json` (dùng chung cho mọi CLI; mặc định `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`).
- **Skill (`SKILL.md` + `distill.py`):** Cài đặt cho Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex CLI, JCode CLI, Qwen CLI, DeepSeek Harness App (Mac + Windows) & CLI, GLM CLI, Kimi CLI và Trae.
- **Thống kê & Lịch sử:** Theo dõi lượng token tiết kiệm tích lũy, **theo ngày (7 ngày), theo tuần (4 tuần) và theo tháng (6 tháng)** trong `~/.pdistill/stats.json` và `~/.pdistill/history.jsonl`.

---

## Tính Năng Cốt Lõi & Add-on (Extra Settings)

### 1. Tính năng cốt lõi: Nén & Dịch Đầu Vào (Mọi ngôn ngữ → Tiếng Anh kỹ thuật)
- Ngôn ngữ không phải tiếng Anh tốn nhiều token hơn 2–3×. `pdistill` dịch và nén đầu vào qua sub-process nhẹ mà không đổi `/model`, giữ Prompt Cache nguyên vẹn 100%.

### 2. Add-on 1: Kiểm Soát Đầu Ra (`output_translate` & `output_level`)
- **Tại sao cần?** Output Token trên các model lớn (Opus / Sonnet / GPT-4o / Qwen-Max) đắt hơn Input **3–5×**, và trả lời trực tiếp bằng tiếng Việt/Thái/Trung tốn hơn tiếng Anh **2–3×**.
- **Khi Tắt (`output_translate: false`, Mặc định):** Model chính trả lời trực tiếp bằng **ngôn ngữ gốc của bạn**, không có độ trễ thêm.
- **Khi Bật (`/pdistill output on`):** Model chính trả lời bằng tiếng Anh súc tích (tiết kiệm **~45%–65%** chi phí output), sau đó model nhẹ dịch **nguyên văn không tóm tắt** (giữ nguyên code và đường dẫn file).
- **Chỉnh độ dài Output độc lập (`/pdistill output level L0|L1|L2|L3`):** Ví dụ gửi input `L3` (siêu ngắn) nhưng nhận câu trả lời `L0/L1` (chi tiết).

| Chế độ | Output Model Chính | Dịch bởi Model Nhẹ | Ảnh hưởng chi phí / hạn mức | Phù hợp với |
| :--- | :--- | :--- | :--- | :--- |
| **`output_translate: false`** *(Mặc định)* | ~600 token bản địa (100% giá cao) | 0 | Chi phí chuẩn, nhanh nhất | Câu trả lời ngắn |
| **`output_translate: true`** *(Add-on)* | ~250 token EN (**-58% output chính**) | ~250 vào + ~600 ra (rẻ hơn 10–30× hoặc **`agy` miễn phí**) | **Tiết kiệm thực ~40–58%** (+1–2s) | Giải thích dài, tiết kiệm ngân sách API |

### 3. Add-on 2: Định Tuyến Model Nhẹ Bên Ngoài & Cloud (`provider`)

| Nhà cung cấp | Giá trị `provider` | Model nhẹ mặc định | API Key / Biến môi trường |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `flash-lite` | Miễn phí qua `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-2.5-flash-lite` | `GEMINI_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-2.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Không cần key (`LOCAL_LLM_BASE`) |
| **Alibaba Cloud (DashScope)** | `alibaba` / `alibaba-intl` | `qwen-turbo` | `DASHSCOPE_API_KEY` |
| **DeepSeek / Zhipu GLM / Moonshot** | `deepseek` / `zhipu` / `moonshot` | `deepseek-chat` / `glm-4-flash` / `moonshot-v1-8k` | `DEEPSEEK_API_KEY` / `ZHIPU_API_KEY` / `MOONSHOT_API_KEY` |
| **Volcano Engine / MiniMax / SiliconFlow** | `volcengine` / `minimax` / `siliconflow` | `doubao-lite-4k` / `MiniMax-Text-01` / `Qwen2.5-7B` | `ARK_API_KEY` / `MINIMAX_API_KEY` / `SILICONFLOW_API_KEY` |

---

## Mức Độ Nén (`L1` Mặc định — Giữ 100% Ý Nghĩa Gốc)

| Mức | Chế độ | Hành vi |
| :--- | :--- | :--- |
| **`L0`** | **Full Detail** | Dịch sang tiếng Anh kỹ thuật chính xác, không lược bỏ chi tiết |
| **`L1`** | **Balanced *(Mặc định)*** | Tiếng Anh gọn nhẹ; giữ mọi đường dẫn file, lỗi và edge case |
| **`L2`** | **Key Bullets** | Cấu trúc thành 3–5 gạch đầu dòng, giữ đủ mọi yêu cầu |
| **`L3`** | **Ultra Short** | Nén còn 1–3 dòng (độ dài câu trả lời chỉnh riêng bằng `output_level`) |

## Lệnh Chính & Thống Kê Terminal

```text
/pdistill <prompt>                   # Rút gọn và chạy ngay lập tức
/pdistill set L0|L1|L2|L3            # Đặt mức nén đầu vào
/pdistill target en|same             # en = dịch EN + nén | same = nén nguyên ngôn ngữ gốc
/pdistill output on|off              # Bật/tắt Add-on dịch nguyên văn đầu ra
/pdistill output level L0|L1|L2|L3   # Đặt độ dài câu trả lời độc lập với đầu vào
/pdistill output lang vi|th|auto     # Đặt ngôn ngữ đích cho đầu ra
/pdistill provider <name>            # Chọn nhà cung cấp cloud/local
/pdistill auto | manual              # Chuyển đổi chế độ tự động/thủ công
/pdistill stats | log                # Xem thống kê theo ngày/tuần/tháng
raw: <prompt>                        # Bỏ qua pdistill cho một tin nhắn
```

```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s           # Thống kê đầy đủ (ngày/tuần/tháng)
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily     # Chỉ theo ngày (hoặc weekly / monthly / --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log         # 10 lịch sử gần nhất
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline # Thanh trạng thái 1 dòng
python3 ~/.claude/skills/pdistill/scripts/distill.py --update     # Cập nhật skill (giữ nguyên config & thống kê)
```

### Ứng dụng ChatGPT & Gemini + Gỡ cài đặt
- **ChatGPT / Gemini:** Sao chép hướng dẫn từ [`APP_PROMPT.md`](APP_PROMPT.md) vào Custom Instructions hoặc Gem rồi gõ `/pdistill <prompt>`.
- **Cập nhật:** `distill.py --update` / `npx --yes prompt-distill-skill@latest` / `uvx --refresh --from prompt-distill pdistill-install` / `pip install -U prompt-distill && pdistill-install`
- `npx prompt-distill-skill --uninstall --purge` (+ auto-rules)
- **Gỡ cài đặt (macOS / Linux):** `rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill`
