(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const n of e)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&l(u)}).observe(document,{childList:!0,subtree:!0});function p(e){const n={};return e.integrity&&(n.integrity=e.integrity),e.referrerPolicy&&(n.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?n.credentials="include":e.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function l(e){if(e.ep)return;e.ep=!0;const n=p(e);fetch(e.href,n)}})();const t={surface:"#0D1017",surfaceElevated:"#131823",borderStrong:"rgba(255, 255, 255, 0.16)",accent:"#5BC0BE",text:"#F1F5F9",muted:"#94A3B8",dim:"#64748B"},x=[{label:"Raw Input (Thai)",detail:"ช่วยเช็ค src/auth.ts ว่าทำไม refresh token หมดอายุเร็ว แล้วรัน test",tokens:"~118 tokens",tag:"INPUT"},{label:"Isolated Sub-Process",detail:"claude -p --model haiku  (translate + compress L1)",tokens:"0 cache impact",tag:"HAIKU"},{label:"Main Session (/model opusplan)",detail:"Opus plans → Sonnet codes · 1. Fix src/auth.ts expiry  2. Run tests",tokens:"~33 tokens (-72%)",tag:"CACHE HIT"}];function k(r){let o=0;const p=()=>{const e=x.map((n,u)=>{const m=u===o;return`
        <div class="pipe-step ${m?"is-active":""}">
          <div class="pipe-step-head">
            <span class="pipe-tag">${n.tag}</span>
            <span class="pipe-label">${n.label}</span>
            <span class="pipe-tokens">${n.tokens}</span>
          </div>
          <div class="pipe-detail">${n.detail}</div>
        </div>
        ${u<x.length-1?`<div class="pipe-connector ${m?"is-active":""}" aria-hidden="true">
                <span class="pipe-line"></span>
              </div>`:""}
      `}).join("");r.innerHTML=`
      <div class="pipe-window">
        <div class="pipe-window-bar">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="pipe-window-title">pdistill · live trace</span>
          <span class="pipe-status">Cache Intact</span>
        </div>
        <div class="pipe-body">${e}</div>
      </div>
    `};p();const l=window.setInterval(()=>{o=(o+1)%x.length,p()},2e3);return()=>window.clearInterval(l)}function L(r){r.innerHTML=`
    <svg viewBox="0 0 920 300" role="img" aria-label="PromptDistill architecture showing isolated haiku sub-process and /model opusplan main session">
      <!-- Left: Prompt Input -->
      <rect x="20" y="124" width="128" height="64" rx="10" fill="${t.surface}" stroke="${t.borderStrong}" />
      <text x="84" y="151" text-anchor="middle" fill="${t.text}" font-family="Inter, sans-serif" font-size="13" font-weight="500">User Prompt</text>
      <text x="84" y="171" text-anchor="middle" fill="${t.dim}" font-family="JetBrains Mono, monospace" font-size="11">TH / JP / KR / CN</text>

      <!-- pdistill Router -->
      <rect x="200" y="124" width="120" height="64" rx="10" fill="${t.surfaceElevated}" stroke="${t.accent}" stroke-width="1.4" />
      <text x="260" y="151" text-anchor="middle" fill="${t.accent}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">/pdistill</text>
      <text x="260" y="171" text-anchor="middle" fill="${t.muted}" font-family="Inter, sans-serif" font-size="11">No /model switch</text>

      <!-- Top Zone: Isolated Sub-Process -->
      <rect x="372" y="24" width="240" height="96" rx="12" fill="rgba(91, 192, 190, 0.05)" stroke="${t.accent}" stroke-opacity="0.45" stroke-dasharray="5 4" />
      <text x="492" y="47" text-anchor="middle" fill="${t.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">ISOLATED SUB-PROCESS</text>
      <rect x="392" y="60" width="200" height="46" rx="8" fill="${t.surface}" stroke="${t.borderStrong}" />
      <text x="492" y="80" text-anchor="middle" fill="${t.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500">haiku / flash-lite</text>
      <text x="492" y="96" text-anchor="middle" fill="${t.dim}" font-family="Inter, sans-serif" font-size="10.5">Translate &amp; compress to EN</text>

      <!-- Bottom Zone: Main Session /model opusplan -->
      <rect x="372" y="148" width="524" height="128" rx="12" fill="${t.surface}" stroke="${t.borderStrong}" />
      <text x="394" y="174" fill="${t.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">/model opusplan</text>
      <text x="874" y="174" text-anchor="end" fill="${t.accent}" font-family="JetBrains Mono, monospace" font-size="11">Prompt Cache: 100% Intact</text>

      <!-- Opus Plan Box -->
      <rect x="448" y="194" width="188" height="60" rx="8" fill="${t.surfaceElevated}" stroke="${t.borderStrong}" />
      <text x="542" y="220" text-anchor="middle" fill="${t.text}" font-family="Inter, sans-serif" font-size="13" font-weight="500">Opus</text>
      <text x="542" y="238" text-anchor="middle" fill="${t.muted}" font-family="JetBrains Mono, monospace" font-size="11">Plans architecture</text>

      <!-- Sonnet Execute Box -->
      <rect x="700" y="194" width="176" height="60" rx="8" fill="${t.surfaceElevated}" stroke="${t.accent}" stroke-width="1.3" />
      <text x="788" y="220" text-anchor="middle" fill="${t.accent}" font-family="Inter, sans-serif" font-size="13" font-weight="500">Sonnet</text>
      <text x="788" y="238" text-anchor="middle" fill="${t.muted}" font-family="JetBrains Mono, monospace" font-size="11">Executes &amp; edits code</text>

      <!-- Connectors -->
      <line x1="148" y1="156" x2="200" y2="156" stroke="${t.accent}" stroke-width="1.6" />
      <path d="M 320 144 L 352 144 L 352 83 L 392 83" fill="none" stroke="${t.accent}" stroke-width="1.6" />
      <path d="M 592 83 L 656 83 L 656 194" fill="none" stroke="${t.accent}" stroke-width="1.6" />
      <line x1="636" y1="224" x2="700" y2="224" stroke="${t.accent}" stroke-width="1.6" />

      <!-- Animated Signal Dots -->
      <circle r="4" fill="${t.accent}">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M 148 156 L 200 156 M 320 144 L 352 144 L 352 83 L 392 83" />
      </circle>
      <circle r="4" fill="${t.accent}">
        <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite" path="M 592 83 L 656 83 L 656 224 L 700 224" />
      </circle>
    </svg>
  `}const E={L0:{output:"Inspect src/auth.ts to find why the refresh token expires prematurely, fix the bug, and run unit tests to verify.",bar:"pdistill [L0] · -48% tokens (~118 → 61) · haiku (cache intact)",pct:48},L1:{output:`1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.
2. Run unit tests to verify.`,bar:"pdistill [L1] · -72% tokens (~118 → 33) · haiku (cache intact)",pct:72},L2:{output:`• Target: src/auth.ts
• Issue: Refresh token expires prematurely
• Action: Fix expiration bug & run unit tests`,bar:"pdistill [L2] · -77% tokens (~118 → 27) · haiku (cache intact)",pct:77},L3:{output:"Fix premature refresh token expiry in src/auth.ts; run unit tests.",bar:"pdistill [L3] · -84% tokens (~118 → 19) · haiku (cache intact)",pct:84}},b=`You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`,$={en:{heroTitle1:"Save tokens on every prompt",heroTitle2:"without switching your model",heroSubtitle:"PromptDistill translates Thai, Japanese, Korean, and Chinese prompts into technical English via an isolated lite sub-process. Your main coding session and Prompt Cache stay untouched.",archTitle1:"Isolated sub-process translation",archTitle2:"with /model opusplan intact",archLead:"Running /model inside Claude Code invalidates Anthropic Prompt Cache. PromptDistill delegates translation to a separate haiku sub-process while Opus plans and Sonnet executes.",levelsTitle1:"Four compression levels",levelsTitle2:"for any prompt length",levelsBody:"Select a level to inspect how pdistill converts a Thai prompt into token-efficient English."},th:{heroTitle1:"ประหยัด Token ทุกครั้งที่สั่ง Prompt",heroTitle2:"โดยไม่สลับโมเดลหลัก",heroSubtitle:"PromptDistill แปล prompt ภาษาไทย ญี่ปุ่น เกาหลี และจีนเป็นภาษาอังกฤษเชิงเทคนิคผ่าน sub-process โมเดลเล็กโดยอัตโนมัติ ช่วยลดค่า API โดยไม่ทำให้ Prompt Cache หลุด",archTitle1:"แปลผ่าน Sub-Process แยกต่างหาก",archTitle2:"คง /model opusplan และ Cache ไว้ครบ",archLead:"การสั่ง /model สลับโมเดลใน Claude Code จะทำให้ Anthropic Prompt Cache หลุด pdistill จึงเรียก haiku ผ่าน sub-process แยกมาแปลให้ก่อน แล้วส่งต่อให้ Opus วางแผนและ Sonnet ลงมือเขียนโค้ดตามเดิม",levelsTitle1:"บีบอัด Prompt ได้ 4 ระดับ",levelsTitle2:"เลือกให้เหมาะกับงานของคุณ",levelsBody:"คลิกเลือกระดับ L0–L3 เพื่อดูตัวอย่างการแปลและประหยัด Token จากภาษาไทยจริง"}};function w(r,o,p){r&&r.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(o);const l=p??r,e=l.textContent;l.textContent="Copied",window.setTimeout(()=>{l.textContent=e},1600)}catch{}})}function I(){const r=document.getElementById("hero-pipeline-stage"),o=document.getElementById("arch-flow-stage");r&&k(r),o&&L(o);const p=document.querySelectorAll(".level-item"),l=document.getElementById("demo-level-badge"),e=document.getElementById("demo-output-text"),n=document.getElementById("demo-savings-bar"),u=document.getElementById("demo-meter-fill"),m=i=>{const s=E[i];p.forEach(d=>{const a=d.dataset.level===i;d.classList.toggle("active",a),d.setAttribute("aria-selected",String(a))}),l&&(l.textContent=i),e&&(e.textContent=s.output),n&&(n.textContent=s.bar),u&&(u.style.width=`${s.pct}%`)};p.forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.level||"L1";m(s)})}),m("L1");const g=document.querySelectorAll(".lang-btn");g.forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.lang||"en";g.forEach(a=>a.classList.toggle("active",a.dataset.lang===s));const d=$[s];document.querySelectorAll("[data-i18n]").forEach(a=>{const h=a.dataset.i18n;h&&d[h]&&(a.textContent=d[h])})})}),w(document.getElementById("copy-install-btn"),"npx prompt-distill-skill",document.getElementById("copy-install-status")),w(document.getElementById("copy-app-prompt-btn"),b);const c=document.getElementById("preview-lightbox"),y=document.getElementById("lightbox-media"),v=document.getElementById("lightbox-caption"),f=document.getElementById("lightbox-close");document.querySelectorAll("[data-lightbox]").forEach(i=>{i.addEventListener("click",()=>{var h;const s=i.querySelector("img"),d=i.querySelector("figcaption");if(!c||!y||!s)return;const a=document.createElement("img");a.src=s.src,a.alt=s.alt,y.replaceChildren(a),v&&(v.textContent=((h=d==null?void 0:d.textContent)==null?void 0:h.trim())??""),c.showModal()})}),f==null||f.addEventListener("click",()=>c==null?void 0:c.close()),c==null||c.addEventListener("click",i=>{i.target===c&&c.close()})}I();
