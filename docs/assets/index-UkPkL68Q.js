(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function r(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(t){if(t.ep)return;t.ep=!0;const a=r(t);fetch(t.href,a)}})();const e={surface:"#141417",surfaceLight:"#1E1E24",surfaceDark:"#0D0D10",border:"#27272A",borderStrong:"#3F3F46",accent:"#F59E0B",text:"#FAFAFA",muted:"#A1A1AA",dim:"#71717A"};function b(i,o,r,s=!1){const t=r,a=r*.52,l=r*.65,h=s?e.accent:e.borderStrong,g=s?"#2E2311":e.surfaceLight,d=s?"#221A0D":e.surface,y=s?"#171209":e.surfaceDark;return`
    <g>
      <polygon points="${i},${o-a} ${i+t},${o} ${i},${o+a} ${i-t},${o}"
        fill="${g}" stroke="${h}" stroke-width="1.3" />
      <polygon points="${i-t},${o} ${i},${o+a} ${i},${o+a+l} ${i-t},${o+l}"
        fill="${d}" stroke="${h}" stroke-width="1.3" />
      <polygon points="${i+t},${o} ${i},${o+a} ${i},${o+a+l} ${i+t},${o+l}"
        fill="${y}" stroke="${h}" stroke-width="1.3" />
    </g>
  `}function P(i,o,r,s,t=!1){const a=t?e.accent:e.borderStrong,l=t?"rgba(245, 158, 11, 0.10)":e.surface;return`
    <polygon points="${i},${o-s} ${i+r},${o} ${i},${o+s} ${i-r},${o}"
      fill="${l}" stroke="${a}" stroke-width="${t?1.5:1.1}" />
  `}function E(i,o,r=52){const s=[];for(let t=-o;t<i+o;t+=r)s.push(`<line x1="${t}" y1="0" x2="${t+o*1.7}" y2="${o}" stroke="${e.border}" stroke-opacity="0.3" stroke-width="1" />`,`<line x1="${t}" y1="${o}" x2="${t+o*1.7}" y2="0" stroke="${e.border}" stroke-opacity="0.3" stroke-width="1" />`);return`<g>${s.join("")}</g>`}const $=[{id:"claude",tabLabel:"Claude Code (/model opusplan)",subModel:"claude -p --model haiku",subDetail:"Translates & compresses to EN",sessionTitle:"/model opusplan",cacheLabel:"Prompt Cache Intact",node1Title:"Opus",node1Sub:"Plans architecture",node2Title:"Sonnet",node2Sub:"Executes & edits code",footerNote:"Never runs /model inside active session"},{id:"agy",tabLabel:"Antigravity (agy CLI)",subModel:"flash-lite (flash fallback)",subDetail:"Translates & compresses to EN",sessionTitle:"Antigravity Main Session",cacheLabel:"Session Context Intact",node1Title:"Primary Model",node1Sub:"Reasoning & planning",node2Title:"Agent Tools",node2Sub:"Edits files & runs checks",footerNote:"Reads ~/.gemini/config/skills/pdistill"}];function I(i){const o="M 160 215 L 200 215",r="M 270 172 L 270 126",s="M 520 74 L 670 74 L 670 134",t="M 648 223 L 692 223";return`
    <svg viewBox="0 0 920 320" role="img" aria-label="${i.tabLabel} isolated sub-process flow">
      ${E(920,320,56)}

      <!-- Connectors in open channels (zero overlap) -->
      <path d="${o}" fill="none" stroke="${e.accent}" stroke-width="1.8" />
      <path d="${r}" fill="none" stroke="${e.accent}" stroke-width="1.8" />
      <path d="${s}" fill="none" stroke="${e.accent}" stroke-width="1.8" stroke-linejoin="round" />
      <path d="${t}" fill="none" stroke="${e.accent}" stroke-width="1.8" />

      <circle r="3.5" fill="${e.accent}">
        <animateMotion dur="1.4s" repeatCount="indefinite" path="${o}" />
      </circle>
      <circle r="3.5" fill="${e.accent}">
        <animateMotion dur="1.4s" begin="0.3s" repeatCount="indefinite" path="${r}" />
      </circle>
      <circle r="3.5" fill="${e.accent}">
        <animateMotion dur="1.8s" begin="0.6s" repeatCount="indefinite" path="${s}" />
      </circle>
      <circle r="3.5" fill="${e.accent}">
        <animateMotion dur="1.2s" begin="1.1s" repeatCount="indefinite" path="${t}" />
      </circle>

      <!-- Col 1: Raw Prompt -->
      <rect x="20" y="172" width="140" height="86" rx="10" fill="${e.surface}" stroke="${e.borderStrong}" />
      ${b(90,198,12,!1)}
      <text x="90" y="232" text-anchor="middle" fill="${e.text}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="500">Prompt</text>
      <text x="90" y="247" text-anchor="middle" fill="${e.dim}" font-family="Inter, sans-serif" font-size="10.5">Any language</text>

      <!-- Col 2: /pdistill Router -->
      <rect x="200" y="172" width="140" height="86" rx="10" fill="${e.surfaceLight}" stroke="${e.accent}" stroke-width="1.3" />
      ${b(270,198,12,!0)}
      <text x="270" y="232" text-anchor="middle" fill="${e.accent}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">/pdistill</text>
      <text x="270" y="247" text-anchor="middle" fill="${e.muted}" font-family="Inter, sans-serif" font-size="10.5">Delegates to lite</text>

      <!-- Top Box: Isolated Sub-Process -->
      <rect x="200" y="22" width="320" height="104" rx="12" fill="rgba(245, 158, 11, 0.06)" stroke="${e.accent}" stroke-opacity="0.55" stroke-dasharray="5 4" />
      <text x="220" y="45" fill="${e.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">ISOLATED SUB-PROCESS</text>
      ${b(242,82,13,!0)}
      <text x="272" y="79" fill="${e.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">${i.subModel}</text>
      <text x="272" y="98" fill="${e.muted}" font-family="Inter, sans-serif" font-size="11">${i.subDetail}</text>

      <!-- Main Session Container -->
      <rect x="440" y="134" width="460" height="166" rx="12" fill="${e.surface}" stroke="${e.borderStrong}" />
      <text x="464" y="160" fill="${e.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">${i.sessionTitle}</text>
      <text x="876" y="160" text-anchor="end" fill="${e.accent}" font-family="JetBrains Mono, monospace" font-size="11">${i.cacheLabel}</text>

      <!-- Inner Node 1 -->
      <rect x="464" y="180" width="184" height="86" rx="8" fill="${e.surfaceLight}" stroke="${e.borderStrong}" />
      ${b(556,206,12,!0)}
      <text x="556" y="239" text-anchor="middle" fill="${e.text}" font-family="Inter, sans-serif" font-size="12" font-weight="500">${i.node1Title}</text>
      <text x="556" y="254" text-anchor="middle" fill="${e.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">${i.node1Sub}</text>

      <!-- Inner Node 2 -->
      <rect x="692" y="180" width="184" height="86" rx="8" fill="${e.surfaceLight}" stroke="${e.accent}" stroke-width="1.2" />
      ${b(784,206,12,!0)}
      <text x="784" y="239" text-anchor="middle" fill="${e.accent}" font-family="Inter, sans-serif" font-size="12" font-weight="600">${i.node2Title}</text>
      <text x="784" y="254" text-anchor="middle" fill="${e.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">${i.node2Sub}</text>

      <text x="670" y="286" text-anchor="middle" fill="${e.dim}" font-family="Inter, sans-serif" font-size="10.5">${i.footerNote}</text>
    </svg>
  `}function M(i){let o=0;i.innerHTML=`
    <div class="flow-slide-bar">
      <div class="flow-tabs" role="tablist" aria-label="Architecture flow slides">
        ${$.map((l,h)=>`
          <button type="button" class="flow-tab ${h===0?"active":""}" data-slide="${h}" role="tab" aria-selected="${h===0}">
            ${l.tabLabel}
          </button>`).join("")}
      </div>
      <span class="flow-hint">Auto-cycles · Click to switch</span>
    </div>
    <div class="flow-canvas" id="flow-slide-canvas"></div>
  `;const r=i.querySelector("#flow-slide-canvas"),s=i.querySelectorAll(".flow-tab"),t=l=>{o=l,s.forEach((h,g)=>{h.classList.toggle("active",g===l),h.setAttribute("aria-selected",String(g===l))}),r&&(r.classList.add("is-swapping"),window.setTimeout(()=>{r.innerHTML=I($[l]),r.classList.remove("is-swapping")},140))};r&&(r.innerHTML=I($[0])),s.forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.slide||0);t(h)})});const a=window.setInterval(()=>{t((o+1)%$.length)},5500);return()=>window.clearInterval(a)}function A(i){const s=[{label:"Claude Code",sub:"CLI",x:250,y:74},{label:"Antigravity (agy)",sub:"CLI",x:175,y:185},{label:"OpenCode",sub:"CLI",x:250,y:296},{label:"Codex / OpenAI",sub:"CLI",x:480,y:54},{label:"Qwen / dsh",sub:"CLI",x:480,y:316},{label:"Gemini App",sub:"Web / Gems",x:710,y:74},{label:"Claude App",sub:"Mac / PC",x:785,y:185},{label:"ChatGPT App",sub:"Mac / PC / Web",x:710,y:296}];let t=0;const a=()=>{const h=s.map((d,y)=>{const p=y===t;return`
          <line x1="480" y1="185" x2="${d.x}" y2="${d.y}"
            stroke="${p?e.accent:e.borderStrong}"
            stroke-opacity="${p?.95:.45}"
            stroke-width="${p?2:1.2}" />
          ${p?`<circle r="4" fill="${e.accent}">
                  <animateMotion dur="1.1s" repeatCount="indefinite" path="M480,185 L${d.x},${d.y}" />
                </circle>`:""}
        `}).join(""),g=s.map((d,y)=>{const p=y===t,C=d.y<185?d.y-34:d.y+42;return`
          <g>
            ${P(d.x,d.y,44,22,p)}
            ${b(d.x,d.y-6,12,p)}
            <text x="${d.x}" y="${C}" text-anchor="middle"
              fill="${p?e.accent:e.text}"
              font-family="Inter, sans-serif" font-size="12" font-weight="${p?600:500}">
              ${d.label}
            </text>
            <text x="${d.x}" y="${C+14}" text-anchor="middle"
              fill="${e.dim}" font-family="JetBrains Mono, monospace" font-size="10">
              ${d.sub}
            </text>
          </g>
        `}).join("");i.innerHTML=`
      <svg viewBox="0 0 960 375" role="img" aria-label="Isometric hub showing pdistill connecting to terminal CLIs and Gemini, Claude, ChatGPT desktop apps">
        ${E(960,375,56)}

        <text x="36" y="28" fill="${e.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          TERMINAL CLIS
        </text>
        <text x="924" y="28" text-anchor="end" fill="${e.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          DESKTOP &amp; WEB APPS (MAC / PC)
        </text>

        ${h}
        ${g}

        <g>
          <ellipse cx="480" cy="199" rx="56" ry="28" fill="none" stroke="${e.accent}" stroke-opacity="0.35" />
          ${b(480,173,32,!0)}
          <text x="480" y="137" text-anchor="middle" fill="${e.accent}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">
            /pdistill
          </text>
        </g>
      </svg>
    `};a();const l=window.setInterval(()=>{t=(t+1)%s.length,a()},1450);return()=>window.clearInterval(l)}const B={L0:{output:"Inspect src/auth.ts to find why the refresh token expires prematurely, fix the bug, and run unit tests to verify.",bar:"pdistill [L0] · -48% tokens (~118 → 61) · haiku (cache intact)",pct:48},L1:{output:`1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.
2. Run unit tests to verify.`,bar:"pdistill [L1] · -72% tokens (~118 → 33) · haiku (cache intact)",pct:72},L2:{output:`• Target: src/auth.ts
• Issue: Refresh token expires prematurely
• Action: Fix expiration bug & run unit tests`,bar:"pdistill [L2] · -77% tokens (~118 → 27) · haiku (cache intact)",pct:77},L3:{output:"Fix premature refresh token expiry in src/auth.ts; run unit tests.",bar:"pdistill [L3] · -84% tokens (~118 → 19) · haiku (cache intact)",pct:84}},O=`You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`,z={en:{heroTitle1:"Save tokens on every prompt",heroTitle2:"without switching models",heroSubtitle:"Automatically translate and compress non-English prompts into crisp technical English using an isolated lite sub-process—preserving your main coding model and Prompt Cache.",flowTitle1:"Cache-safe sub-process",flowTitle2:"for /model opusplan & agy",flowLead:"Switching models mid-session invalidates Prompt Cache. pdistill delegates translation to haiku (or flash-lite) in an isolated sub-process so Opus and Sonnet stay untouched.",hubTitle1:"One config across CLIs",hubTitle2:"and Mac / PC chat apps",hubLead:"Connects seamlessly to Claude Code, agy CLI, OpenCode, Codex, and Qwen in your terminal—plus Gemini App, Claude App, and ChatGPT on Mac, PC, and Web.",levelsTitle1:"Four compression levels",levelsTitle2:"for any prompt length",levelsBody:"Select a level below to preview how pdistill transforms a verbose prompt into token-efficient technical English."},th:{heroTitle1:"ประหยัด Token ทุกครั้งที่สั่ง Prompt",heroTitle2:"โดยไม่สลับโมเดลหลัก",heroSubtitle:"แปลและย่อ prompt ภาษาไทย อาหรับ ตุรกี รัสเซีย เยอรมัน ฝรั่งเศส เวียดนาม จีน และมลายู เป็นอังกฤษเชิงเทคนิคอัตโนมัติ โดยไม่ทำให้ Prompt Cache หลุด",flowTitle1:"แปลผ่าน Sub-Process แยกต่างหาก",flowTitle2:"คง /model opusplan และ Cache ไว้ครบ",flowLead:"การสลับโมเดลใน session จะทำให้ Prompt Cache หลุด pdistill จึงเรียก haiku (หรือ flash-lite) มาแปลให้ก่อน แล้วส่งต่อให้ Opus วางแผนและ Sonnet เขียนโค้ดตามเดิม",hubTitle1:"ตั้งค่าเดียวเชื่อมต่อครบทุก CLI",hubTitle2:"และแอปบน Mac / PC / Web",hubLead:"ใช้งานร่วมกับ Claude Code, agy CLI, OpenCode, Codex, Qwen และแอป Gemini, Claude, ChatGPT บน Mac / PC",levelsTitle1:"บีบอัด Prompt ได้ 4 ระดับ",levelsTitle2:"เลือกให้เหมาะกับงานของคุณ",levelsBody:"คลิกเลือกระดับ L0–L3 เพื่อดูตัวอย่างการแปลและประหยัด Token จากภาษาไทยจริง"},ar:{heroTitle1:"وفّر التوكن في كل أمر برمجي",heroTitle2:"دون تبديل النموذج الرئيسي",heroSubtitle:"ترجمة وضغط الأوامر غير الإنجليزية تلقائياً إلى إنجليزية تقنية عبر عملية فرعية خفيفة (haiku / flash-lite) مع الحفاظ على Prompt Cache.",flowTitle1:"عملية فرعية معزولة",flowTitle2:"للحفاظ على /model opusplan",flowLead:"تتم الترجمة عبر haiku أو flash-lite دون المساس بجلسة Opus و Sonnet الأساسية.",hubTitle1:"إعداد واحد لجميع أدوات CLI",hubTitle2:"وتطبيقات Mac و PC",hubLead:"يعمل مع Claude Code و agy CLI و OpenCode وتطبيقات Gemini و Claude و ChatGPT.",levelsTitle1:"أربعة مستويات للضغط",levelsTitle2:"لكل أنواع الأوامر",levelsBody:"اختر مستوى لمعاينة كيفية تحويل الأمر إلى إنجليزية تقنية موفرة للتوكن."},tr:{heroTitle1:"Her istemde token tasarrufu",heroTitle2:"ana modeli değiştirmeden",heroSubtitle:"İngilizce dışındaki istemleri izole haiku veya flash-lite alt süreciyle otomatik olarak teknik İngilizceye çevirip sıkıştırır.",flowTitle1:"Cache dostu alt süreç",flowTitle2:"/model opusplan ve agy için",flowLead:"Çeviri haiku veya flash-lite alt sürecinde yapılır; Opus ve Sonnet oturumu korunur.",hubTitle1:"Tek yapılandırma ile tüm CLI",hubTitle2:"ve Mac / PC uygulamaları",hubLead:"Claude Code, agy CLI, OpenCode, Codex, Qwen ve Gemini, Claude, ChatGPT uygulamalarıyla çalışır.",levelsTitle1:"Dört sıkıştırma seviyesi",levelsTitle2:"her iş akışı için",levelsBody:"pdistill çıktısını ve token tasarrufunu görmek için L0–L3 seviyelerinden birini seçin."},ru:{heroTitle1:"Экономьте токены в каждом запросе",heroTitle2:"не переключая основную модель",heroSubtitle:"Автоматический перевод и сжатие промптов на технический английский через изолированный подпроцесс (haiku / flash-lite).",flowTitle1:"Изолированный подпроцесс",flowTitle2:"для /model opusplan и agy",flowLead:"Перевод выполняется в haiku или flash-lite без сброса кэша основной сессии Opus и Sonnet.",hubTitle1:"Единый конфиг для CLI",hubTitle2:"и приложений Mac / PC",hubLead:"Работает с Claude Code, agy CLI, OpenCode, Codex, Qwen и Gemini, Claude, ChatGPT.",levelsTitle1:"Четыре уровня сжатия",levelsTitle2:"для любых задач",levelsBody:"Выберите уровень L0–L3, чтобы увидеть сжатый английский вывод и экономию токенов."},de:{heroTitle1:"Tokens bei jedem Prompt sparen",heroTitle2:"ohne Modellwechsel",heroSubtitle:"Übersetzt und komprimiert nicht-englische Prompts automatisch über einen isolierten Subprozess (haiku / flash-lite).",flowTitle1:"Cache-sicherer Subprozess",flowTitle2:"für /model opusplan & agy",flowLead:"Übersetzung läuft isoliert in haiku oder flash-lite; Opus und Sonnet bleiben unberührt.",hubTitle1:"Eine Konfiguration für CLIs",hubTitle2:"und Mac / PC Desktop-Apps",hubLead:"Verbindet Claude Code, agy CLI, OpenCode, Codex, Qwen sowie Gemini, Claude und ChatGPT.",levelsTitle1:"Vier Komprimierungsstufen",levelsTitle2:"für jeden Workflow",levelsBody:"Wähle eine Stufe L0–L3, um das Ergebnis und die Token-Ersparnis zu testen."},fr:{heroTitle1:"Économisez des tokens à chaque prompt",heroTitle2:"sans changer de modèle",heroSubtitle:"Traduit et compresse automatiquement vos prompts en anglais technique via un sous-processus isolé (haiku / flash-lite).",flowTitle1:"Sous-processus isolé",flowTitle2:"pour /model opusplan et agy",flowLead:"La traduction passe par haiku ou flash-lite sans invalider le cache Opus et Sonnet.",hubTitle1:"Une config pour tous les CLI",hubTitle2:"et apps Mac / PC",hubLead:"Compatible avec Claude Code, agy CLI, OpenCode, Codex, Qwen, Gemini, Claude et ChatGPT.",levelsTitle1:"Quatre niveaux de compression",levelsTitle2:"pour chaque besoin",levelsBody:"Sélectionnez un niveau L0–L3 pour inspecter la traduction et le gain de tokens."},vi:{heroTitle1:"Tiết kiệm token trên mọi prompt",heroTitle2:"không cần đổi model chính",heroSubtitle:"Tự động dịch và nén prompt sang tiếng Anh kỹ thuật qua tiến trình phụ (haiku / flash-lite), giữ nguyên Prompt Cache.",flowTitle1:"Tiến trình phụ tách biệt",flowTitle2:"cho /model opusplan & agy",flowLead:"Dịch qua haiku hoặc flash-lite mà không làm mất cache của phiên Opus và Sonnet.",hubTitle1:"Một cấu hình cho các CLI",hubTitle2:"và ứng dụng Mac / PC",hubLead:"Kết nối Claude Code, agy CLI, OpenCode, Codex, Qwen cùng Gemini, Claude và ChatGPT.",levelsTitle1:"Bốn mức độ nén prompt",levelsTitle2:"linh hoạt cho mọi tác vụ",levelsBody:"Chọn mức L0–L3 để xem kết quả tiếng Anh tối ưu và tỷ lệ tiết kiệm token."},zh:{heroTitle1:"每次提示词都节省 Token",heroTitle2:"无需切换主模型",heroSubtitle:"通过隔离的轻量子进程（haiku / flash-lite）自动将非英语提示词翻译并压缩为技术英语，完整保留 Prompt Cache。",flowTitle1:"隔离轻量子进程",flowTitle2:"保护 /model opusplan 缓存",flowLead:"由 haiku 或 flash-lite 独立完成翻译压缩，不影响 Opus 与 Sonnet 主会话缓存。",hubTitle1:"一套配置连接终端 CLI",hubTitle2:"与 Mac / PC 桌面应用",hubLead:"支持 Claude Code、agy CLI、OpenCode、Codex、Qwen 以及 Gemini、Claude、ChatGPT 应用。",levelsTitle1:"四种压缩级别",levelsTitle2:"适配不同开发场景",levelsBody:"点击 L0–L3 查看实时英文压缩结果与 Token 节省比例。"},ms:{heroTitle1:"Jimat token pada setiap prompt",heroTitle2:"tanpa menukar model",heroSubtitle:"Terjemah dan mampatkan prompt bukan bahasa Inggeris secara automatik melalui sub-proses ringan (haiku / flash-lite).",flowTitle1:"Sub-proses kalis cache",flowTitle2:"untuk /model opusplan & agy",flowLead:"Terjemahan dijalankan dalam haiku atau flash-lite tanpa mengganggu sesi Opus dan Sonnet.",hubTitle1:"Satu konfigurasi untuk CLI",hubTitle2:"dan aplikasi Mac / PC",hubLead:"Menyokong Claude Code, agy CLI, OpenCode, Codex, Qwen serta aplikasi Gemini, Claude dan ChatGPT.",levelsTitle1:"Empat tahap pemampatan",levelsTitle2:"untuk setiap aliran kerja",levelsBody:"Pilih tahap L0–L3 untuk melihat hasil terjemahan dan penjimatan token."}},G={claude:{src:"./assets/claude-code-preview.png",alt:"Claude Code terminal running /pdistill with haiku sub-process while keeping /model opusplan cache intact",caption:"Real session: /model opusplan (Opus plans, Sonnet executes) + haiku sub-process"},agy:{src:"./assets/agy-cli-preview.png",alt:"Antigravity agy CLI terminal running pdistill with flash-lite and -s cumulative token savings stats",caption:"Real session: Antigravity (agy CLI) using flash-lite & distill.py -s stats"}};function S(i,o){i&&i.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(o());const r=i.textContent;i.textContent="Copied",window.setTimeout(()=>{i.textContent=r},1600)}catch{}})}function q(){const i=document.getElementById("cache-flow-stage"),o=document.getElementById("ecosystem-hub-stage");i&&M(i),o&&A(o);const r=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const n=new IntersectionObserver(u=>{u.forEach(c=>{c.isIntersecting&&(c.target.classList.add("is-visible"),n.unobserve(c.target))})},{threshold:.08});r.forEach(u=>n.observe(u))}else r.forEach(n=>n.classList.add("is-visible"));const s=document.getElementById("install-cmd-text"),t=document.querySelectorAll(".alt-pill");t.forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.cmd??"npx prompt-distill-skill";s&&(s.textContent=u),t.forEach(c=>c.classList.toggle("active",c===n))})}),S(document.getElementById("copy-install-btn"),()=>{var n;return((n=s==null?void 0:s.textContent)==null?void 0:n.trim())||"npx prompt-distill-skill"}),S(document.getElementById("copy-app-prompt-btn"),()=>O);const a=document.querySelectorAll(".frame-tab"),l=document.getElementById("hero-terminal-img"),h=document.getElementById("hero-terminal-caption");a.forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.preview||"claude",c=G[u];a.forEach(f=>f.classList.toggle("active",f===n)),l&&(l.src=c.src,l.alt=c.alt),h&&(h.textContent=c.caption)})});const g=document.querySelectorAll(".level-item"),d=document.getElementById("demo-level-badge"),y=document.getElementById("demo-output-text"),p=document.getElementById("demo-savings-bar"),C=document.getElementById("demo-meter-fill"),v=n=>{const u=B[n];g.forEach(c=>{const f=c.dataset.level===n;c.classList.toggle("active",f),c.setAttribute("aria-selected",String(f))}),d&&(d.textContent=n),y&&(y.textContent=u.output),p&&(p.textContent=u.bar),C&&(C.style.width=`${u.pct}%`)};g.forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.level||"L1";v(u)})}),v("L1");const x=document.getElementById("lang-select");x==null||x.addEventListener("change",()=>{const n=x.value||"en";document.documentElement.lang=n,document.documentElement.dir=n==="ar"?"rtl":"ltr";const u=z[n];document.querySelectorAll("[data-i18n]").forEach(c=>{const f=c.dataset.i18n;f&&u[f]&&(c.textContent=u[f])})});const m=document.getElementById("preview-lightbox"),w=document.getElementById("lightbox-media"),L=document.getElementById("lightbox-caption"),k=document.getElementById("lightbox-close"),T=(n,u)=>{if(!m||!w)return;const c=document.createElement("img");c.src=n.src,c.alt=n.alt,w.replaceChildren(c),L&&(L.textContent=u),m.showModal()};l==null||l.addEventListener("click",()=>{var n;T(l,((n=h==null?void 0:h.textContent)==null?void 0:n.trim())??"")}),document.querySelectorAll("[data-lightbox]").forEach(n=>{n.addEventListener("click",()=>{var f;const u=n.querySelector("img"),c=n.querySelector("figcaption");u&&T(u,((f=c==null?void 0:c.textContent)==null?void 0:f.trim())??"")})}),k==null||k.addEventListener("click",()=>m==null?void 0:m.close()),m==null||m.addEventListener("click",n=>{n.target===m&&m.close()})}q();
