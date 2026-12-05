(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const l of e)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function u(e){const l={};return e.integrity&&(l.integrity=e.integrity),e.referrerPolicy&&(l.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?l.credentials="include":e.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(e){if(e.ep)return;e.ep=!0;const l=u(e);fetch(e.href,l)}})();const o={surface:"#141417",surfaceLight:"#1E1E24",surfaceDark:"#0D0D10",border:"#27272A",borderStrong:"#3F3F46",accent:"#F59E0B",text:"#FAFAFA",muted:"#A1A1AA",dim:"#71717A"};function y(n,i,u,s=!1){const e=u,l=u*.52,d=u*.65,m=s?o.accent:o.borderStrong,C=s?"#2E2311":o.surfaceLight,r=s?"#221A0D":o.surface,g=s?"#171209":o.surfaceDark;return`
    <g>
      <polygon points="${n},${i-l} ${n+e},${i} ${n},${i+l} ${n-e},${i}"
        fill="${C}" stroke="${m}" stroke-width="1.3" />
      <polygon points="${n-e},${i} ${n},${i+l} ${n},${i+l+d} ${n-e},${i+d}"
        fill="${r}" stroke="${m}" stroke-width="1.3" />
      <polygon points="${n+e},${i} ${n},${i+l} ${n},${i+l+d} ${n+e},${i+d}"
        fill="${g}" stroke="${m}" stroke-width="1.3" />
    </g>
  `}function E(n,i,u,s,e=!1){const l=e?o.accent:o.borderStrong,d=e?"rgba(245, 158, 11, 0.10)":o.surface;return`
    <polygon points="${n},${i-s} ${n+u},${i} ${n},${i+s} ${n-u},${i}"
      fill="${d}" stroke="${l}" stroke-width="${e?1.5:1.1}" />
  `}function I(n,i,u=52){const s=[];for(let e=-i;e<n+i;e+=u)s.push(`<line x1="${e}" y1="0" x2="${e+i*1.7}" y2="${i}" stroke="${o.border}" stroke-opacity="0.32" stroke-width="1" />`,`<line x1="${e}" y1="${i}" x2="${e+i*1.7}" y2="0" stroke="${o.border}" stroke-opacity="0.32" stroke-width="1" />`);return`<g>${s.join("")}</g>`}function P(n){const i="M 96 196 L 236 196 L 380 94 L 548 196 L 760 196";n.innerHTML=`
    <svg viewBox="0 0 920 330" role="img" aria-label="Isolated haiku and flash-lite sub-process flow preserving /model opusplan with Opus and Sonnet">
      ${I(920,330,56)}

      <!-- Top Sub-Process Platform -->
      <rect x="278" y="22" width="212" height="110" rx="12" fill="rgba(245, 158, 11, 0.05)" stroke="${o.accent}" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="384" y="45" text-anchor="middle" fill="${o.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
        ISOLATED SUB-PROCESS
      </text>

      <!-- Main Session Platform (/model opusplan) -->
      <rect x="476" y="138" width="414" height="164" rx="12" fill="rgba(20, 20, 23, 0.86)" stroke="${o.borderStrong}" />
      <text x="500" y="164" fill="${o.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">
        /model opusplan
      </text>
      <text x="866" y="164" text-anchor="end" fill="${o.accent}" font-family="JetBrains Mono, monospace" font-size="11">
        Prompt Cache Intact
      </text>
      <text x="683" y="286" text-anchor="middle" fill="${o.dim}" font-family="Inter, sans-serif" font-size="11">
        Main session never switches /model · Antigravity uses flash-lite
      </text>

      <!-- Flow Lines -->
      <path d="${i}" fill="none" stroke="${o.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle r="4.5" fill="${o.accent}">
        <animateMotion dur="2.8s" repeatCount="indefinite" path="${i}" />
      </circle>

      <!-- Node 1: Prompt -->
      <g>
        ${y(96,188,18,!1)}
        <text x="96" y="236" text-anchor="middle" fill="${o.muted}" font-family="JetBrains Mono, monospace" font-size="11.5">
          Prompt
        </text>
        <text x="96" y="254" text-anchor="middle" fill="${o.dim}" font-family="Inter, sans-serif" font-size="10.5">
          Any language
        </text>
      </g>

      <!-- Node 2: pdistill -->
      <g>
        ${y(236,188,19,!0)}
        <text x="236" y="236" text-anchor="middle" fill="${o.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">
          /pdistill
        </text>
        <text x="236" y="254" text-anchor="middle" fill="${o.dim}" font-family="Inter, sans-serif" font-size="10.5">
          Routes to lite
        </text>
      </g>

      <!-- Node 3: haiku / flash-lite -->
      <g>
        ${y(380,84,16,!0)}
        <text x="380" y="122" text-anchor="middle" fill="${o.accent}" font-family="JetBrains Mono, monospace" font-size="11">
          haiku / flash-lite
        </text>
      </g>

      <!-- Node 4: Opus (Plan) -->
      <g>
        ${y(568,196,18,!0)}
        <text x="568" y="242" text-anchor="middle" fill="${o.text}" font-family="Inter, sans-serif" font-size="12" font-weight="500">
          Opus
        </text>
        <text x="568" y="258" text-anchor="middle" fill="${o.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">
          Plans
        </text>
      </g>

      <!-- Node 5: Sonnet (Execute) -->
      <g>
        <ellipse cx="760" cy="212" rx="34" ry="16" fill="none" stroke="${o.accent}" stroke-opacity="0.45" />
        ${y(760,196,18,!0)}
        <text x="760" y="242" text-anchor="middle" fill="${o.accent}" font-family="Inter, sans-serif" font-size="12" font-weight="600">
          Sonnet
        </text>
        <text x="760" y="258" text-anchor="middle" fill="${o.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">
          Executes code
        </text>
      </g>
    </svg>
  `}function S(n){const s=[{label:"Claude Code",sub:"CLI",x:250,y:74},{label:"Antigravity (agy)",sub:"CLI",x:175,y:185},{label:"OpenCode",sub:"CLI",x:250,y:296},{label:"Codex / OpenAI",sub:"CLI",x:480,y:54},{label:"Qwen / dsh",sub:"CLI",x:480,y:316},{label:"Gemini App",sub:"Web / Gems",x:710,y:74},{label:"Claude App",sub:"Mac / PC",x:785,y:185},{label:"ChatGPT App",sub:"Mac / PC / Web",x:710,y:296}];let e=0;const l=()=>{const m=s.map((r,g)=>{const h=g===e;return`
          <line x1="480" y1="185" x2="${r.x}" y2="${r.y}"
            stroke="${h?o.accent:o.borderStrong}"
            stroke-opacity="${h?.95:.45}"
            stroke-width="${h?2:1.2}" />
          ${h?`<circle r="4" fill="${o.accent}">
                  <animateMotion dur="1.1s" repeatCount="indefinite" path="M480,185 L${r.x},${r.y}" />
                </circle>`:""}
        `}).join(""),C=s.map((r,g)=>{const h=g===e,x=r.y<185?r.y-34:r.y+42;return`
          <g>
            ${E(r.x,r.y,44,22,h)}
            ${y(r.x,r.y-6,12,h)}
            <text x="${r.x}" y="${x}" text-anchor="middle"
              fill="${h?o.accent:o.text}"
              font-family="Inter, sans-serif" font-size="12" font-weight="${h?600:500}">
              ${r.label}
            </text>
            <text x="${r.x}" y="${x+14}" text-anchor="middle"
              fill="${o.dim}" font-family="JetBrains Mono, monospace" font-size="10">
              ${r.sub}
            </text>
          </g>
        `}).join("");n.innerHTML=`
      <svg viewBox="0 0 960 375" role="img" aria-label="Isometric hub showing pdistill connecting to terminal CLIs and Gemini, Claude, ChatGPT desktop apps">
        ${I(960,375,56)}

        <!-- Subtle Group Labels -->
        <text x="36" y="28" fill="${o.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          TERMINAL CLIS
        </text>
        <text x="924" y="28" text-anchor="end" fill="${o.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          DESKTOP &amp; WEB APPS (MAC / PC)
        </text>

        ${m}
        ${C}

        <!-- Center Core -->
        <g>
          <ellipse cx="480" cy="199" rx="56" ry="28" fill="none" stroke="${o.accent}" stroke-opacity="0.35" />
          ${y(480,173,32,!0)}
          <text x="480" y="137" text-anchor="middle" fill="${o.accent}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">
            /pdistill
          </text>
        </g>
      </svg>
    `};l();const d=window.setInterval(()=>{e=(e+1)%s.length,l()},1450);return()=>window.clearInterval(d)}const B={L0:{output:"Inspect src/auth.ts to find why the refresh token expires prematurely, fix the bug, and run unit tests to verify.",bar:"pdistill [L0] · -48% tokens (~118 → 61) · haiku (cache intact)",pct:48},L1:{output:`1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.
2. Run unit tests to verify.`,bar:"pdistill [L1] · -72% tokens (~118 → 33) · haiku (cache intact)",pct:72},L2:{output:`• Target: src/auth.ts
• Issue: Refresh token expires prematurely
• Action: Fix expiration bug & run unit tests`,bar:"pdistill [L2] · -77% tokens (~118 → 27) · haiku (cache intact)",pct:77},L3:{output:"Fix premature refresh token expiry in src/auth.ts; run unit tests.",bar:"pdistill [L3] · -84% tokens (~118 → 19) · haiku (cache intact)",pct:84}},M=`You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`,A={en:{heroTitle1:"Save tokens on every prompt",heroTitle2:"without switching models",heroSubtitle:"Automatically translate and compress non-English prompts into crisp technical English using an isolated lite sub-process—preserving your main coding model and Prompt Cache.",flowTitle1:"Cache-safe sub-process",flowTitle2:"for /model opusplan & agy",flowLead:"Switching models mid-session invalidates Prompt Cache. pdistill delegates translation to haiku (or flash-lite) in an isolated sub-process so Opus and Sonnet stay untouched.",hubTitle1:"One config across CLIs",hubTitle2:"and Mac / PC chat apps",hubLead:"Connects seamlessly to Claude Code, agy CLI, OpenCode, Codex, and Qwen in your terminal—plus Gemini App, Claude App, and ChatGPT on Mac, PC, and Web.",levelsTitle1:"Four compression levels",levelsTitle2:"for any prompt length",levelsBody:"Select a level below to preview how pdistill transforms a verbose prompt into token-efficient technical English."},th:{heroTitle1:"ประหยัด Token ทุกครั้งที่สั่ง Prompt",heroTitle2:"โดยไม่สลับโมเดลหลัก",heroSubtitle:"แปลและย่อ prompt ภาษาไทย อาหรับ ตุรกี รัสเซีย เยอรมัน ฝรั่งเศส เวียดนาม จีน และมลายู เป็นอังกฤษเชิงเทคนิคอัตโนมัติ โดยไม่ทำให้ Prompt Cache หลุด",flowTitle1:"แปลผ่าน Sub-Process แยกต่างหาก",flowTitle2:"คง /model opusplan และ Cache ไว้ครบ",flowLead:"การสลับโมเดลใน session จะทำให้ Prompt Cache หลุด pdistill จึงเรียก haiku (หรือ flash-lite) มาแปลให้ก่อน แล้วส่งต่อให้ Opus วางแผนและ Sonnet เขียนโค้ดตามเดิม",hubTitle1:"ตั้งค่าเดียวเชื่อมต่อครบทุก CLI",hubTitle2:"และแอปบน Mac / PC / Web",hubLead:"ใช้งานร่วมกับ Claude Code, agy CLI, OpenCode, Codex, Qwen และแอป Gemini, Claude, ChatGPT บน Mac / PC",levelsTitle1:"บีบอัด Prompt ได้ 4 ระดับ",levelsTitle2:"เลือกให้เหมาะกับงานของคุณ",levelsBody:"คลิกเลือกระดับ L0–L3 เพื่อดูตัวอย่างการแปลและประหยัด Token จากภาษาไทยจริง"},ar:{heroTitle1:"وفّر التوكن في كل أمر برمجي",heroTitle2:"دون تبديل النموذج الرئيسي",heroSubtitle:"ترجمة وضغط الأوامر غير الإنجليزية تلقائياً إلى إنجليزية تقنية عبر عملية فرعية خفيفة (haiku / flash-lite) مع الحفاظ على Prompt Cache.",flowTitle1:"عملية فرعية معزولة",flowTitle2:"للحفاظ على /model opusplan",flowLead:"تتم الترجمة عبر haiku أو flash-lite دون المساس بجلسة Opus و Sonnet الأساسية.",hubTitle1:"إعداد واحد لجميع أدوات CLI",hubTitle2:"وتطبيقات Mac و PC",hubLead:"يعمل مع Claude Code و agy CLI و OpenCode وتطبيقات Gemini و Claude و ChatGPT.",levelsTitle1:"أربعة مستويات للضغط",levelsTitle2:"لكل أنواع الأوامر",levelsBody:"اختر مستوى لمعاينة كيفية تحويل الأمر إلى إنجليزية تقنية موفرة للتوكن."},tr:{heroTitle1:"Her istemde token tasarrufu",heroTitle2:"ana modeli değiştirmeden",heroSubtitle:"İngilizce dışındaki istemleri izole haiku veya flash-lite alt süreciyle otomatik olarak teknik İngilizceye çevirip sıkıştırır.",flowTitle1:"Cache dostu alt süreç",flowTitle2:"/model opusplan ve agy için",flowLead:"Çeviri haiku veya flash-lite alt sürecinde yapılır; Opus ve Sonnet oturumu korunur.",hubTitle1:"Tek yapılandırma ile tüm CLI",hubTitle2:"ve Mac / PC uygulamaları",hubLead:"Claude Code, agy CLI, OpenCode, Codex, Qwen ve Gemini, Claude, ChatGPT uygulamalarıyla çalışır.",levelsTitle1:"Dört sıkıştırma seviyesi",levelsTitle2:"her iş akışı için",levelsBody:"pdistill çıktısını ve token tasarrufunu görmek için L0–L3 seviyelerinden birini seçin."},ru:{heroTitle1:"Экономьте токены в каждом запросе",heroTitle2:"не переключая основную модель",heroSubtitle:"Автоматический перевод и сжатие промптов на технический английский через изолированный подпроцесс (haiku / flash-lite).",flowTitle1:"Изолированный подпроцесс",flowTitle2:"для /model opusplan и agy",flowLead:"Перевод выполняется в haiku или flash-lite без сброса кэша основной сессии Opus и Sonnet.",hubTitle1:"Единый конфиг для CLI",hubTitle2:"и приложений Mac / PC",hubLead:"Работает с Claude Code, agy CLI, OpenCode, Codex, Qwen и Gemini, Claude, ChatGPT.",levelsTitle1:"Четыре уровня сжатия",levelsTitle2:"для любых задач",levelsBody:"Выберите уровень L0–L3, чтобы увидеть сжатый английский вывод и экономию токенов."},de:{heroTitle1:"Tokens bei jedem Prompt sparen",heroTitle2:"ohne Modellwechsel",heroSubtitle:"Übersetzt und komprimiert nicht-englische Prompts automatisch über einen isolierten Subprozess (haiku / flash-lite).",flowTitle1:"Cache-sicherer Subprozess",flowTitle2:"für /model opusplan & agy",flowLead:"Übersetzung läuft isoliert in haiku oder flash-lite; Opus und Sonnet bleiben unberührt.",hubTitle1:"Eine Konfiguration für CLIs",hubTitle2:"und Mac / PC Desktop-Apps",hubLead:"Verbindet Claude Code, agy CLI, OpenCode, Codex, Qwen sowie Gemini, Claude und ChatGPT.",levelsTitle1:"Vier Komprimierungsstufen",levelsTitle2:"für jeden Workflow",levelsBody:"Wähle eine Stufe L0–L3, um das Ergebnis und die Token-Ersparnis zu testen."},fr:{heroTitle1:"Économisez des tokens à chaque prompt",heroTitle2:"sans changer de modèle",heroSubtitle:"Traduit et compresse automatiquement vos prompts en anglais technique via un sous-processus isolé (haiku / flash-lite).",flowTitle1:"Sous-processus isolé",flowTitle2:"pour /model opusplan et agy",flowLead:"La traduction passe par haiku ou flash-lite sans invalider le cache Opus et Sonnet.",hubTitle1:"Une config pour tous les CLI",hubTitle2:"et apps Mac / PC",hubLead:"Compatible avec Claude Code, agy CLI, OpenCode, Codex, Qwen, Gemini, Claude et ChatGPT.",levelsTitle1:"Quatre niveaux de compression",levelsTitle2:"pour chaque besoin",levelsBody:"Sélectionnez un niveau L0–L3 pour inspecter la traduction et le gain de tokens."},vi:{heroTitle1:"Tiết kiệm token trên mọi prompt",heroTitle2:"không cần đổi model chính",heroSubtitle:"Tự động dịch và nén prompt sang tiếng Anh kỹ thuật qua tiến trình phụ (haiku / flash-lite), giữ nguyên Prompt Cache.",flowTitle1:"Tiến trình phụ tách biệt",flowTitle2:"cho /model opusplan & agy",flowLead:"Dịch qua haiku hoặc flash-lite mà không làm mất cache của phiên Opus và Sonnet.",hubTitle1:"Một cấu hình cho các CLI",hubTitle2:"và ứng dụng Mac / PC",hubLead:"Kết nối Claude Code, agy CLI, OpenCode, Codex, Qwen cùng Gemini, Claude và ChatGPT.",levelsTitle1:"Bốn mức độ nén prompt",levelsTitle2:"linh hoạt cho mọi tác vụ",levelsBody:"Chọn mức L0–L3 để xem kết quả tiếng Anh tối ưu và tỷ lệ tiết kiệm token."},zh:{heroTitle1:"每次提示词都节省 Token",heroTitle2:"无需切换主模型",heroSubtitle:"通过隔离的轻量子进程（haiku / flash-lite）自动将非英语提示词翻译并压缩为技术英语，完整保留 Prompt Cache。",flowTitle1:"隔离轻量子进程",flowTitle2:"保护 /model opusplan 缓存",flowLead:"由 haiku 或 flash-lite 独立完成翻译压缩，不影响 Opus 与 Sonnet 主会话缓存。",hubTitle1:"一套配置连接终端 CLI",hubTitle2:"与 Mac / PC 桌面应用",hubLead:"支持 Claude Code、agy CLI、OpenCode、Codex、Qwen 以及 Gemini、Claude、ChatGPT 应用。",levelsTitle1:"四种压缩级别",levelsTitle2:"适配不同开发场景",levelsBody:"点击 L0–L3 查看实时英文压缩结果与 Token 节省比例。"},ms:{heroTitle1:"Jimat token pada setiap prompt",heroTitle2:"tanpa menukar model",heroSubtitle:"Terjemah dan mampatkan prompt bukan bahasa Inggeris secara automatik melalui sub-proses ringan (haiku / flash-lite).",flowTitle1:"Sub-proses kalis cache",flowTitle2:"untuk /model opusplan & agy",flowLead:"Terjemahan dijalankan dalam haiku atau flash-lite tanpa mengganggu sesi Opus dan Sonnet.",hubTitle1:"Satu konfigurasi untuk CLI",hubTitle2:"dan aplikasi Mac / PC",hubLead:"Menyokong Claude Code, agy CLI, OpenCode, Codex, Qwen serta aplikasi Gemini, Claude dan ChatGPT.",levelsTitle1:"Empat tahap pemampatan",levelsTitle2:"untuk setiap aliran kerja",levelsBody:"Pilih tahap L0–L3 untuk melihat hasil terjemahan dan penjimatan token."}},O={claude:{src:"./assets/claude-code-preview.png",alt:"Claude Code terminal running /pdistill with haiku sub-process while keeping /model opusplan cache intact",caption:"Real session: /model opusplan (Opus plans, Sonnet executes) + haiku sub-process"},agy:{src:"./assets/agy-cli-preview.png",alt:"Antigravity agy CLI terminal running pdistill with flash-lite and -s cumulative token savings stats",caption:"Real session: Antigravity (agy CLI) using flash-lite & distill.py -s stats"}};function w(n,i){n&&n.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i());const u=n.textContent;n.textContent="Copied",window.setTimeout(()=>{n.textContent=u},1600)}catch{}})}function z(){const n=document.getElementById("cache-flow-stage"),i=document.getElementById("ecosystem-hub-stage");n&&P(n),i&&S(i);const u=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const t=new IntersectionObserver(c=>{c.forEach(a=>{a.isIntersecting&&(a.target.classList.add("is-visible"),t.unobserve(a.target))})},{threshold:.08});u.forEach(c=>t.observe(c))}else u.forEach(t=>t.classList.add("is-visible"));const s=document.getElementById("install-cmd-text"),e=document.querySelectorAll(".alt-pill");e.forEach(t=>{t.addEventListener("click",()=>{const c=t.dataset.cmd??"npx prompt-distill-skill";s&&(s.textContent=c),e.forEach(a=>a.classList.toggle("active",a===t))})}),w(document.getElementById("copy-install-btn"),()=>{var t;return((t=s==null?void 0:s.textContent)==null?void 0:t.trim())||"npx prompt-distill-skill"}),w(document.getElementById("copy-app-prompt-btn"),()=>M);const l=document.querySelectorAll(".frame-tab"),d=document.getElementById("hero-terminal-img"),m=document.getElementById("hero-terminal-caption");l.forEach(t=>{t.addEventListener("click",()=>{const c=t.dataset.preview||"claude",a=O[c];l.forEach(p=>p.classList.toggle("active",p===t)),d&&(d.src=a.src,d.alt=a.alt),m&&(m.textContent=a.caption)})});const C=document.querySelectorAll(".level-item"),r=document.getElementById("demo-level-badge"),g=document.getElementById("demo-output-text"),h=document.getElementById("demo-savings-bar"),x=document.getElementById("demo-meter-fill"),v=t=>{const c=B[t];C.forEach(a=>{const p=a.dataset.level===t;a.classList.toggle("active",p),a.setAttribute("aria-selected",String(p))}),r&&(r.textContent=t),g&&(g.textContent=c.output),h&&(h.textContent=c.bar),x&&(x.style.width=`${c.pct}%`)};C.forEach(t=>{t.addEventListener("click",()=>{const c=t.dataset.level||"L1";v(c)})}),v("L1");const b=document.getElementById("lang-select");b==null||b.addEventListener("change",()=>{const t=b.value||"en";document.documentElement.lang=t,document.documentElement.dir=t==="ar"?"rtl":"ltr";const c=A[t];document.querySelectorAll("[data-i18n]").forEach(a=>{const p=a.dataset.i18n;p&&c[p]&&(a.textContent=c[p])})});const f=document.getElementById("preview-lightbox"),T=document.getElementById("lightbox-media"),L=document.getElementById("lightbox-caption"),k=document.getElementById("lightbox-close"),$=(t,c)=>{if(!f||!T)return;const a=document.createElement("img");a.src=t.src,a.alt=t.alt,T.replaceChildren(a),L&&(L.textContent=c),f.showModal()};d==null||d.addEventListener("click",()=>{var t;$(d,((t=m==null?void 0:m.textContent)==null?void 0:t.trim())??"")}),document.querySelectorAll("[data-lightbox]").forEach(t=>{t.addEventListener("click",()=>{var p;const c=t.querySelector("img"),a=t.querySelector("figcaption");c&&$(c,((p=a==null?void 0:a.textContent)==null?void 0:p.trim())??"")})}),k==null||k.addEventListener("click",()=>f==null?void 0:f.close()),f==null||f.addEventListener("click",t=>{t.target===f&&f.close()})}z();
