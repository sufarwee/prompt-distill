# PromptDistill (`/pdistill`)

[![Packaging & Installer Check](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml/badge.svg)](https://github.com/sufarwee/prompt-distill/actions/workflows/check.yml)
[![npm version](https://img.shields.io/npm/v/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![npm downloads](https://img.shields.io/npm/dm/prompt-distill-skill.svg)](https://www.npmjs.com/package/prompt-distill-skill)
[![PyPI version](https://img.shields.io/pypi/v/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![PyPI downloads](https://img.shields.io/pypi/dm/prompt-distill.svg)](https://pypi.org/project/prompt-distill/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/sufarwee/prompt-distill/blob/main/LICENSE)

<sub>**Ngôn ngữ:** [EN](https://github.com/sufarwee/prompt-distill/blob/main/README.md) | [ไทย](https://github.com/sufarwee/prompt-distill/blob/main/README.th.md) | [中文](https://github.com/sufarwee/prompt-distill/blob/main/README.zh-CN.md) | [日本語](https://github.com/sufarwee/prompt-distill/blob/main/README.ja.md) | [한국어](https://github.com/sufarwee/prompt-distill/blob/main/README.ko.md) | [العربية](https://github.com/sufarwee/prompt-distill/blob/main/README.ar.md) | [Melayu](https://github.com/sufarwee/prompt-distill/blob/main/README.ms.md) | [Indonesia](https://github.com/sufarwee/prompt-distill/blob/main/README.id.md) | **Tiếng Việt** | [Русский](https://github.com/sufarwee/prompt-distill/blob/main/README.ru.md) | [Deutsch](https://github.com/sufarwee/prompt-distill/blob/main/README.de.md) | [Français](https://github.com/sufarwee/prompt-distill/blob/main/README.fr.md) | [Italiano](https://github.com/sufarwee/prompt-distill/blob/main/README.it.md) | [Español](https://github.com/sufarwee/prompt-distill/blob/main/README.es.md)</sub>

> **Viết prompt bằng ngôn ngữ của bạn. Model chính nhận được một bản đặc tả ngắn bằng tiếng Anh.**

`pdistill` biến prompt bằng tiếng Thái, Trung, Nhật, Ả Rập, Nga hoặc tiếng Anh dài dòng thành đặc tả kỹ thuật có cấu trúc, nhờ một model nhỏ chạy bên cạnh.

- **Cắt bỏ từ thừa:** lời chào, lời lịch sự và nội dung lặp lại bị loại bỏ (từ mức `L1` trở lên). Yêu cầu, đường dẫn file và chi tiết lỗi được giữ lại.
- **Kiểm soát token:** đặt riêng mức đầu vào và mức trả lời. Prompt rất ngắn có thể dài ra. *Ở chế độ tự động trong chat, model chính vẫn nhận tin nhắn gốc của bạn và nạp skill.*
- **Không đổi model:** không bao giờ chạy `/model`, nên prompt cache của bạn vẫn còn.
- **Hoạt động với:** Claude Code, Antigravity (`agy`), Gemini CLI, OpenCode, Codex, JCode, Qwen, DeepSeek Harness (Mac/Windows), GLM, Kimi và Trae.

**Tác giả:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com  
**Repo:** https://github.com/sufarwee/prompt-distill • **Giấy phép:** Apache-2.0

---

## Cài Đặt Nhanh

<p align="center"><img src="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.gif" alt="Installing pdistill with npx prompt-distill-skill" width="720"><br>
<sub><a href="https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/install-npx.webm">Full video (WebM)</a></sub></p>

<img src="https://img.shields.io/badge/1-NPX%20(Node.js)-15803D?style=for-the-badge&labelColor=0F172A" height="32" alt="1. NPX (Node.js)" />

```bash
npx prompt-distill-skill
```

*Dán → Enter → `y` → `1` → `1` → Xong*

<img src="https://img.shields.io/badge/2-CURL%20%2F%20PS1-0F766E?style=for-the-badge&labelColor=0F172A" height="32" alt="2. CURL / PowerShell" />

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/sufarwee/prompt-distill/main/install.ps1 | iex
```

*Dán → Enter → `1` → `1` → Xong*

<img src="https://img.shields.io/badge/3-UVX%20(Python)-1D4ED8?style=for-the-badge&labelColor=0F172A" height="32" alt="3. UVX (Python)" />

```bash
uvx --from prompt-distill pdistill-install
```

*Dán → Enter → `1` → `1` → Xong*

<img src="https://img.shields.io/badge/4-PIP%20(Python)-6D28D9?style=for-the-badge&labelColor=0F172A" height="32" alt="4. PIP (Python)" />

```bash
pip install prompt-distill && pdistill-install
```

*Dán → Enter → `1` → `1` → Xong*

### Tùy Chọn Cài Đặt
```bash
npx prompt-distill-skill --manual                                            # Chỉ chạy khi gọi /pdistill
npx prompt-distill-skill --output-translate                                  # Add-on: bật dịch đầu ra tùy chỉnh
npx prompt-distill-skill --provider=agy                                      # Add-on: Gemini 4 Hydrogen (agy CLI)
npx prompt-distill-skill --installed-only                                    # Chỉ cài cho CLI/Ứng dụng được phát hiện
npx prompt-distill-skill --doctor                                            # Kiểm tra cài đặt, quyền và xung đột
npx prompt-distill-skill --uninstall [--purge]                               # Gỡ sạch skill và auto-rule
npx prompt-distill-skill --only=claude,agy,gemini,opencode,jcode,qwen,dsh,glm,kimi  # Các CLI cụ thể
```

---

## Kiến Trúc & Quy Trình

![PromptDistill Workflow](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-workflow.svg)

![Claude Code opusplan & Alibaba Cloud Examples](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/pdistill-claude-examples.svg)

## Ảnh Chụp Màn Hình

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

### Claude Code (`/model opusplan` + sub-process `haiku`)
![Claude Code pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/claude-code-preview.webp)

### Antigravity (`agy` CLI + `gemini-4-hydrogen-low` & thống kê `-s`)
![Antigravity agy CLI pdistill Preview](https://raw.githubusercontent.com/sufarwee/prompt-distill/main/docs/assets/agy-cli-preview.webp)

---

## Những Gì Được Cài Đặt

- **Cấu hình:** `~/.pdistill/config.json`, dùng chung cho mọi CLI. Mặc định: `level: "L1"`, `trigger_mode: "auto"`, `output_translate: false`, `output_level: "L1"`, `provider: "auto"`.
- **Auto rule:** được thêm một lần vào `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` và `QWEN.md`.
- **Thống kê:** `~/.pdistill/stats.json` và `history.jsonl`.
- **Skill** (`SKILL.md` + `distill.py`):

| Công cụ | Thư mục skill |
| :--- | :--- |
| Claude Code | `~/.claude/skills/pdistill` |
| Antigravity (`agy`) | `~/.gemini/config/skills/pdistill`, `~/.agents/skills/pdistill` |
| Gemini CLI | `~/.agents/skills/pdistill` |
| OpenCode | `~/.config/opencode/skills/pdistill` |
| Codex CLI | `~/.codex/skills/pdistill` |
| JCode | `~/.jcode/skills/pdistill` |
| Qwen CLI | `~/.qwen/skills/pdistill` |
| DeepSeek Harness / `dsh` | `~/.dsh/skills/pdistill` (và thư mục dữ liệu của ứng dụng, nếu đã cài) |
| GLM CLI | `~/.glm/skills/pdistill` |
| Kimi CLI | `~/.kimi/skills/pdistill` |
| Trae | `~/.trae/skills/pdistill` |

---

## Cách Hoạt Động

### Chắt lọc đầu vào

Văn bản tiếng Thái và CJK có thể tốn token gấp 2–3× so với tiếng Anh. `pdistill` dịch và nén chúng bằng một model nhỏ trong một tiến trình riêng:

| Bạn dùng | Model nhỏ |
| :--- | :--- |
| Claude Code | `haiku` (`claude -p --model haiku`) |
| Antigravity | `gemini-4-hydrogen-low`, dự phòng sang `gemini-4-hydrogen-medium` |
| OpenCode, Codex, Qwen, DeepSeek Harness, Trae, Kimi, Gemini CLI, JCode, GLM | `auto-lite` hoặc nhà cung cấp cloud của bạn |

Để tiết kiệm hạn mức Haiku, hãy chọn Gemini 4 Hydrogen qua `agy` CLI khi cài lần đầu, bằng `--provider=agy`, hoặc bằng `/pdistill provider agy`.

Mỗi lần chạy đều hiển thị lượng đã tiết kiệm:

```text
⚡ pdistill [L1] ████████░░ 76% saved this prompt (~142→34 tokens) • haiku (cache intact)
```

Tham chiếu hình ảnh và đường dẫn file được giữ đúng bước của chúng, và yêu cầu gộp nhiều việc được tách thành các tác vụ đánh số.

### Dịch đầu ra (tùy chọn)

Token đầu ra của các model hàng đầu đắt hơn token đầu vào 3–5×. Bật bằng `/pdistill output on`: model chính trả lời bằng tiếng Anh, sau đó model nhỏ dịch toàn bộ câu trả lời, không tóm tắt, sang ngôn ngữ của bạn.

Khi tắt (mặc định), model chính trả lời bằng ngôn ngữ của bạn và `pdistill` không can thiệp vào đầu ra.

Độ dài câu trả lời được đặt riêng, tách khỏi mức đầu vào: `/pdistill output level L0|L1|L2|L3`.

**Đo thực tế:** cùng một báo lỗi trên Claude Sonnet 5.5 tốn 98 token tiếng Thái và 42 token tiếng Anh (trên Gemini Flash là 33 và 30), tháng 12/2026. Dịch câu trả lời có tiết kiệm hay không tùy model và độ dài; bước dịch cũng tốn token.

**Benchmark ban đầu (mẫu nhỏ):** câu trả lời tiếng Anh dùng ít token đầu ra của mô hình chính hơn 24–50% so với tiếng Thái. Dịch ngược chỉ có lợi khi mô hình nhỏ rẻ hơn nhiều. Hãy để tắt cho đến khi bạn tự đo. Bảng và giới hạn: [`bench/thai-output/RESULTS.md`](bench/thai-output/RESULTS.md)

### Nhà cung cấp khác

`distill.py` không cần gói Python nào. Chọn nhà cung cấp bằng `/pdistill provider <name>`:

| Nhà cung cấp | `provider` trong cấu hình | Model lite mặc định | Xác thực / Biến môi trường |
| :--- | :--- | :--- | :--- |
| **Antigravity (`agy` CLI)** | `agy` | `gemini-4-hydrogen-low` | `agy` CLI |
| **Google AI Studio** | `google` / `aistudio` | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` hoặc `GOOGLE_API_KEY` |
| **Google Cloud Vertex AI** | `vertex` / `vertexai` | `google/gemini-3.5-flash-lite` | `GOOGLE_CLOUD_PROJECT` + `gcloud auth` hoặc `VERTEX_API_KEY` |
| **Cloudflare Workers AI** | `cloudflare` / `workers-ai` | `@cf/meta/llama-3.1-8b-instruct` | `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (+ `CLOUDFLARE_GATEWAY_ID` tùy chọn) |
| **Local LLM (Ollama / LM Studio)** | `local` / `ollama` / `lmstudio` | `qwen2.5:7b` | Không cần (`LOCAL_LLM_BASE` tùy chọn) |
| **Alibaba Cloud (DashScope CN)** | `alibaba` / `dashscope` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **Alibaba Cloud (DashScope Intl)** | `alibaba-intl` | `qwen3.8-flash` | `DASHSCOPE_API_KEY` |
| **DeepSeek** | `deepseek` | `deepseek-chat` | `DEEPSEEK_API_KEY` |
| **Zhipu AI (GLM / BigModel)** | `zhipu` / `glm` | `glm-4.7-flash` | `ZHIPU_API_KEY` |
| **Moonshot AI (Kimi)** | `moonshot` / `kimi` | `moonshot-v1-8k` | `MOONSHOT_API_KEY` |
| **Volcano Engine (Doubao / Ark)** | `volcengine` / `doubao` | `doubao-lite-4k` | `ARK_API_KEY` |
| **MiniMax** | `minimax` | `MiniMax-Text-01` | `MINIMAX_API_KEY` |
| **SiliconFlow** | `siliconflow` | `Qwen/Qwen2.5-7B-Instruct` | `SILICONFLOW_API_KEY` |
| **Tùy chỉnh (tương thích OpenAI)** | `openai-compat` | `PDISTILL_MODEL` | `PDISTILL_API_KEY` (+ `PDISTILL_API_BASE`) |

Ví dụ trên Alibaba Cloud:
```bash
export DASHSCOPE_API_KEY="sk-..."
python3 ~/.claude/skills/pdistill/scripts/distill.py --provider alibaba "ช่วยแก้ bug login ให้หน่อย"
```

> **API key:** truyền qua biến môi trường. `pdistill` không ghi chúng vào cấu hình, và che các thông tin bí mật trong lịch sử. Nếu không muốn dùng key nào, hãy dùng `--provider=agy` hoặc `--provider=local`.

---

## Cách Sử Dụng

### Mức Độ Nén (Mặc định `L1`)
| Mức | Chế độ | Hành vi |
| :--- | :--- | :--- |
| **`L0`** | **Đầy đủ chi tiết** | Dịch chính xác sang tiếng Anh kỹ thuật, không lược bỏ chi tiết nào. |
| **`L1`** | **Cân bằng *(Mặc định)*** | Tiếng Anh gọn, nén nhẹ; giữ mọi đường dẫn, lỗi và edge case. |
| **`L2`** | **Gạch đầu dòng chính** | Cấu trúc thành 3–5 gạch đầu dòng tiếng Anh ngắn gọn, giữ đủ mọi yêu cầu. |
| **`L3`** | **Cực ngắn** | Chắt lọc còn 1–3 dòng cực kỳ cô đọng (độ dài câu trả lời đặt riêng bằng `output_level`). |

### Lệnh Trong Chat & CLI
```text
/pdistill <prompt>             # Chạy ngay (hoạt động ở cả chế độ auto và manual)
/pdistill L0|L2|L3 <prompt>    # Ghi đè mức nén cho một prompt
/pdistill set L0|L1|L2|L3      # Đặt mức mặc định trong ~/.pdistill/config.json
/pdistill target en|same       # en = dịch sang EN + nén (mặc định) | same = chỉ nén
/pdistill output on|off        # Bật/tắt add-on dịch đầu ra
/pdistill show on|off          # Hiện bản tiếng Anh của prompt, để kiểm tra hoặc học tiếng Anh (mặc định tắt). Claude Code: hook hiển thị từ mô hình nhỏ, không tốn thêm. CLI khác: mô hình chính in ra, tốn thêm token OUTPUT theo giá output của mô hình (khác nhau theo nhà cung cấp và mô hình)
/pdistill trigger list|add|rm  # Từ kích hoạt: list | add <từ> | rm <từ> (tác vụ tệp và web không tốn token, xem Word-trigger)
/pdistill output level L0|L1|L2|L3  # Đặt độ dài câu trả lời độc lập với mức đầu vào
/pdistill output lang <code>   # Đặt ngôn ngữ đích để dịch đầu ra (auto|th|zh|ja|ko|...)
/pdistill provider <name>      # Đặt nhà cung cấp backend (auto|claude|alibaba|deepseek|zhipu|...)
/pdistill auto | manual        # Chuyển giữa chế độ auto chạy nền và chỉ chạy khi gọi /pdistill
/pdistill log                  # Lịch sử gần đây
/pdistill stats daily|weekly|monthly  # Tiết kiệm theo ngày / tuần / tháng
/pdistill status               # Cài đặt: nhà cung cấp, mô hình nhẹ, thanh trạng thái, hook
/pdistill usage                # Token đã tiết kiệm hôm nay / hôm qua / tuần / tháng / 7 ngày gần nhất
/pdistill stats                # Hoạt động: chuỗi ngày, ngày dùng nhiều nhất
/pdistill config               # Mức, ngôn ngữ, dịch đầu ra
/pdistill tools                # Token tiết kiệm theo công cụ (Claude Code, agy ...)
/pdistill stats today|yesterday  # Token tiết kiệm hôm nay / hôm qua
/pdistill help                 # Danh sách tất cả lệnh
/pdistill reset               # Xóa thống kê và lịch sử (có bản sao lưu)
/pdistill statusline on|off   # Hiện hoặc ẩn thanh trạng thái trong Claude Code, agy, Qwen CLI
/pdistill hook on|off         # Tự động rút gọn và đếm mọi prompt không phải tiếng Anh (chỉ Claude Code; mở phiên mới)
raw: <prompt>                  # Bỏ qua pdistill cho một tin nhắn
```

Thống kê trên terminal, add-on dịch đầu ra và lịch sử (`distill.py`):
```bash
python3 ~/.claude/skills/pdistill/scripts/distill.py -s                    # Tổng + phân tích theo ngày / tuần / tháng
python3 ~/.claude/skills/pdistill/scripts/distill.py -s daily              # Chỉ phân tích theo ngày (còn có: weekly, monthly, --json)
python3 ~/.claude/skills/pdistill/scripts/distill.py -log                  # Lịch sử gần đây (10 mục cuối)
python3 ~/.claude/skills/pdistill/scripts/distill.py --statusline          # Thanh trạng thái gọn 1 dòng (kèm mức tiết kiệm hôm nay)
python3 ~/.claude/skills/pdistill/scripts/distill.py --output on           # Bật add-on dịch đầu ra
python3 ~/.claude/skills/pdistill/scripts/distill.py --translate-out --lang th "Done. Updated config."
python3 ~/.claude/skills/pdistill/scripts/distill.py --dry-run "<prompt>"  # Xem trước meta prompt mà không gọi LLM
python3 ~/.claude/skills/pdistill/scripts/distill.py --update              # Tự cập nhật skill (giữ cấu hình và thống kê)
python3 ~/.claude/skills/pdistill/scripts/distill.py --update --check      # Kiểm tra phiên bản mới hơn
python3 ~/.claude/skills/pdistill/scripts/distill.py -h                    # Trợ giúp
```

| Nơi xem thống kê | CLI |
|---|---|
| Thanh trạng thái (`--statusline on`) | Claude Code, Antigravity (agy), Qwen CLI |
| Dòng cuối của mỗi câu trả lời hoặc `/pdistill stats` | Codex CLI, Gemini CLI, OpenCode, JCode, khác (không hỗ trợ status line tùy chỉnh) |


### Ứng dụng desktop và web

Các ứng dụng này chỉ chạy phần hướng dẫn, không chạy `distill.py`. Chat của Gemini và ChatGPT không có lệnh `/pdistill`: hãy yêu cầu bằng lời bình thường.

- **ChatGPT:** dán [`APP_PROMPT.md`](https://github.com/sufarwee/prompt-distill/blob/main/APP_PROMPT.md) vào Settings → Personalization → Custom Instructions.
- **Gemini (web và ứng dụng Mac):** tại [gemini.google.com](https://gemini.google.com/), vào Customize (hoặc More) → Skills → Upload, rồi chọn [`SKILL.md`](https://github.com/sufarwee/prompt-distill/blob/main/skills/pdistill/SKILL.md). Hoặc dán `APP_PROMPT.md` vào một Gem mới.
- **Ứng dụng Claude, tab Chat:** tải `SKILL.md` lên tại [Settings → Capabilities → Skills](https://claude.ai/settings/capabilities), hoặc dán `APP_PROMPT.md` vào một Project.
- **Ứng dụng Claude, tab Code** (gói trả phí): tự động nhận skill đã cài.

### Cập nhật và gỡ cài đặt

Cập nhật giữ nguyên cấu hình và thống kê của bạn.

| Cài bằng | Cập nhật | Gỡ cài đặt |
| :--- | :--- | :--- |
| `npx` | `npx --yes prompt-distill-skill@latest` | `npx prompt-distill-skill --uninstall --purge` |
| `uvx` | `uvx --refresh --from prompt-distill pdistill-install` | `uvx --from prompt-distill pdistill-install --uninstall --purge` |
| `pip` | `pip install -U prompt-distill && pdistill-install` | `pdistill-install --uninstall --purge && pip uninstall -y prompt-distill` |
| `curl` / `irm` | chạy lại lệnh cài đặt | `npx prompt-distill-skill --uninstall --purge` (cần Node.js) |

Bạn cũng có thể cập nhật từ bất kỳ kiểu cài đặt nào bằng `python3 ~/.claude/skills/pdistill/scripts/distill.py --update` (Claude Code).

Nếu không có Node.js, hãy xóa file thủ công, rồi xóa khối `PDISTILL_AUTO_RULE` khỏi `CLAUDE.md`, `GEMINI.md`, `AGENTS.md` hoặc `QWEN.md` của bạn.

Dọn file skill (macOS / Linux) (+ `~/.pdistill`):
```bash
rm -rf ~/.pdistill ~/.claude/skills/pdistill ~/.gemini/config/skills/pdistill ~/.agents/skills/pdistill ~/.config/opencode/skills/pdistill ~/.codex/skills/pdistill ~/.jcode/skills/pdistill ~/.qwen/skills/pdistill ~/.dsh/skills/pdistill ~/.glm/skills/pdistill ~/.kimi/skills/pdistill ~/.trae/skills/pdistill "$HOME/Library/Application Support/DeepSeek Harness/skills/pdistill"
```
Dọn file skill (Windows PowerShell) (+ `~/.pdistill`):
```powershell
Remove-Item -Recurse -Force "$HOME\.pdistill","$HOME\.claude\skills\pdistill","$HOME\.gemini\config\skills\pdistill","$HOME\.agents\skills\pdistill","$HOME\.config\opencode\skills\pdistill","$HOME\.codex\skills\pdistill","$HOME\.jcode\skills\pdistill","$HOME\.qwen\skills\pdistill","$HOME\.dsh\skills\pdistill","$HOME\.glm\skills\pdistill","$HOME\.kimi\skills\pdistill","$HOME\.trae\skills\pdistill","$env:APPDATA\DeepSeek Harness\skills\pdistill" -ErrorAction SilentlyContinue
```

---

**Tác giả & Người duy trì:** Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com

## Word-trigger: tác vụ không tốn token

Thêm từ kích hoạt (mặc định `in folder` / `ในโฟลเดอร์`) vào prompt, tác vụ tệp và web sẽ do Python thuần xử lý, không gọi mô hình chính (0 token, prompt cache không bị đụng tới). Việc code không nhận ra sẽ chuyển cho mô hình nhỏ nhất, chỉ đọc. Ví dụ: `find class LoginForm in folder`, `zip src in folder`. Quản lý: `/pdistill trigger list|add|rm`. Bảng đầy đủ: [README.md](README.md#word-trigger-file-and-web-dev-chores-that-cost-no-tokens)
