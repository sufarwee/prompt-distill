(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function r(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(e){if(e.ep)return;e.ep=!0;const i=r(e);fetch(e.href,i)}})();const n={bg:"#04060B",surface:"#0B101B",surfaceLight:"#121A2B",surfaceDark:"#070A12",border:"#1E293B",accent:"#5BC0BE",text:"#F1F5F9",muted:"#94A3B8",dim:"#64748B"};function h(s,t,r,o=!1){const e=r,i=r*.52,a=r*.65,u=o?n.accent:n.border,p=o?"#15323B":n.surfaceLight,l=o?"#0F242B":n.surface,c=o?"#0A181D":n.surfaceDark;return`
    <g class="iso-cube ${o?"is-active":""}">
      <polygon points="${s},${t-i} ${s+e},${t} ${s},${t+i} ${s-e},${t}"
        fill="${p}" stroke="${u}" stroke-width="1.3" />
      <polygon points="${s-e},${t} ${s},${t+i} ${s},${t+i+a} ${s-e},${t+a}"
        fill="${l}" stroke="${u}" stroke-width="1.3" />
      <polygon points="${s+e},${t} ${s},${t+i} ${s},${t+i+a} ${s+e},${t+a}"
        fill="${c}" stroke="${u}" stroke-width="1.3" />
    </g>
  `}function w(s,t,r,o,e=!1){const i=e?n.accent:n.border,a=e?"rgba(91, 192, 190, 0.12)":n.surface;return`
    <polygon points="${s},${t-o} ${s+r},${t} ${s},${t+o} ${s-r},${t}"
      fill="${a}" stroke="${i}" stroke-width="${e?1.6:1.1}" />
  `}function b(s,t,r=48){const o=[];for(let e=-t;e<s+t;e+=r)o.push(`<line x1="${e}" y1="0" x2="${e+t*1.7}" y2="${t}" stroke="${n.border}" stroke-opacity="0.22" stroke-width="1" />`,`<line x1="${e}" y1="${t}" x2="${e+t*1.7}" y2="0" stroke="${n.border}" stroke-opacity="0.22" stroke-width="1" />`);return`<g>${o.join("")}</g>`}function C(s){const o=[{id:"claude",label:"Claude Code",x:480,y:52},{id:"agy",label:"agy CLI",x:675,y:98},{id:"opencode",label:"OpenCode",x:765,y:185},{id:"codex",label:"Codex / OpenAI",x:675,y:274},{id:"qwen",label:"Qwen / dsh",x:480,y:320},{id:"gemini",label:"Gemini App",x:285,y:274},{id:"claude-app",label:"Claude App",x:195,y:185},{id:"chatgpt",label:"ChatGPT App",x:285,y:98}];let e=0;const i=()=>{const u=o.map((l,c)=>{const m=c===e;return`
          <line x1="480" y1="185" x2="${l.x}" y2="${l.y}"
            stroke="${m?n.accent:n.border}"
            stroke-opacity="${m?.95:.45}"
            stroke-width="${m?2:1.2}" />
          ${m?`<circle r="4" fill="${n.accent}">
                  <animateMotion dur="1.1s" repeatCount="indefinite" path="M480,185 L${l.x},${l.y}" />
                </circle>`:""}
        `}).join(""),p=o.map((l,c)=>{const m=c===e,g=l.y<185?-32:42;return`
          <g>
            ${w(l.x,l.y,40,21,m)}
            ${h(l.x,l.y-6,12,m)}
            <text x="${l.x}" y="${l.y+g}" text-anchor="middle"
              fill="${m?n.accent:n.muted}"
              font-family="JetBrains Mono, monospace" font-size="12" font-weight="${m?600:500}">
              ${l.label}
            </text>
          </g>
        `}).join("");s.innerHTML=`
      <svg viewBox="0 0 960 380" role="img" aria-label="PromptDistill Hub Architecture">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${n.accent}" stop-opacity="0.2" />
            <stop offset="100%" stop-color="${n.bg}" stop-opacity="0" />
          </radialGradient>
        </defs>
        ${b(960,380,56)}
        <ellipse cx="480" cy="185" rx="280" ry="135" fill="url(#hubGlow)" />
        ${u}
        ${p}
        <g>
          <ellipse cx="480" cy="199" rx="56" ry="28" fill="none" stroke="${n.accent}" stroke-opacity="0.38" class="iso-pulse-ring" />
          ${h(480,173,34,!0)}
          <text x="480" y="137" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">
            /pdistill
          </text>
        </g>
      </svg>
    `};i();const a=window.setInterval(()=>{e=(e+1)%o.length,i()},1400);return()=>window.clearInterval(a)}function v(s){const t={x:76,y:170},r={x:196,y:170},o={x:318,y:84},e={x:356,y:224},i={x:474,y:224};return(()=>{const u=`M${t.x},${t.y} L${r.x},${r.y} L${o.x},${o.y} L${e.x},${e.y} L${i.x},${i.y}`;s.innerHTML=`
      <svg viewBox="0 0 560 340" role="img" aria-label="PromptDistill /model opusplan and haiku sub-process flow">
        ${b(560,340,44)}

        <!-- Isolated Sub-Process Zone -->
        <rect x="236" y="26" width="168" height="106" rx="12"
          fill="rgba(91, 192, 190, 0.05)" stroke="${n.accent}" stroke-opacity="0.4" stroke-dasharray="4 4" />
        <text x="320" y="45" text-anchor="middle" fill="${n.accent}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">
          ISOLATED SUB-PROCESS
        </text>

        <!-- Main /model opusplan Session Zone -->
        <rect x="278" y="156" width="256" height="142" rx="12"
          fill="rgba(18, 26, 43, 0.72)" stroke="${n.border}" stroke-width="1.3" />
        <text x="406" y="177" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">
          /model opusplan (Cache Intact ✓)
        </text>
        <text x="406" y="286" text-anchor="middle" fill="${n.dim}" font-family="JetBrains Mono, monospace" font-size="10">
          Never switches /model inside active session
        </text>

        <!-- Direct /model bypass line (dimmed) -->
        <line x1="${r.x}" y1="${r.y}" x2="${e.x}" y2="${e.y}"
          stroke="${n.border}" stroke-opacity="0.4" stroke-dasharray="3 3" />

        <!-- Active Animated Flow Path -->
        <path d="${u}" fill="none" stroke="${n.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <circle r="4.5" fill="${n.accent}">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="${u}" />
        </circle>

        <!-- Nodes -->
        <g>
          ${h(t.x,t.y-6,16,!1)}
          <text x="${t.x}" y="${t.y+34}" text-anchor="middle" fill="${n.muted}" font-family="JetBrains Mono, monospace" font-size="11">
            Prompt (TH)
          </text>
        </g>

        <g>
          ${h(r.x,r.y-6,17,!0)}
          <text x="${r.x}" y="${r.y+34}" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">
            pdistill
          </text>
        </g>

        <g>
          ${h(o.x,o.y-4,15,!0)}
          <text x="${o.x}" y="${o.y+32}" text-anchor="middle" fill="${n.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
            haiku · translate EN
          </text>
        </g>

        <g>
          ${h(e.x,e.y-5,16,!0)}
          <text x="${e.x}" y="${e.y+33}" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="10.5">
            Opus (Plan)
          </text>
        </g>

        <g>
          <ellipse cx="${i.x}" cy="${i.y+8}" rx="28" ry="13" fill="none" stroke="${n.accent}" stroke-opacity="0.55" class="iso-pulse-ring" />
          ${h(i.x,i.y-5,16,!0)}
          <text x="${i.x}" y="${i.y+33}" text-anchor="middle" fill="${n.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
            Sonnet (Code)
          </text>
        </g>
      </svg>
    `})(),()=>{}}function B(s,t="L1"){const r=[{key:"L0",label:"L0 · translate",y:74},{key:"L1",label:"L1 · light",y:144},{key:"L2",label:"L2 · medium",y:214},{key:"L3",label:"L3 · ultra",y:284}],o=215,e=i=>{const a=[...r].reverse().map(p=>{const l=p.key===i;return`
          <g>
            ${w(o,p.y,118,52,l)}
            ${h(o,p.y-8,l?16:12,l)}
            <line x1="${o+76}" y1="${p.y+18}" x2="${o+135}" y2="${p.y+18}"
              stroke="${l?n.accent:n.border}" stroke-opacity="${l?.9:.45}" />
            <text x="${o+144}" y="${p.y+22}"
              fill="${l?n.accent:n.muted}"
              font-family="JetBrains Mono, monospace" font-size="12" font-weight="${l?700:500}">
              ${p.label}
            </text>
          </g>
        `}).join(""),u=`M${o},22 L${o},305`;s.innerHTML=`
      <svg viewBox="0 0 470 360" role="img" aria-label="Compression Levels Isometric Stack">
        ${b(470,360,44)}
        <line x1="${o}" y1="22" x2="${o}" y2="305" stroke="${n.accent}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 4" />
        <circle r="4" fill="${n.accent}">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="${u}" />
        </circle>
        ${a}
      </svg>
    `};return e(t),e}const E={L0:{output:"Please inspect src/auth.ts to find out why the refresh token expires quickly, fix the bug, and then run the unit tests to verify.",bar:"⚡ pdistill [L0] █████░░░░░ -48% tokens (~118→61) • haiku (cache intact)"},L1:{output:`1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.
2. Run unit tests to verify the fix.`,bar:"⚡ pdistill [L1] ████████░░ -72% tokens (~118→33) • haiku (cache intact)"},L2:{output:`• Target: src/auth.ts
• Issue: Refresh token expires prematurely
• Action: Fix expiration bug & run unit tests`,bar:"⚡ pdistill [L2] ████████░░ -77% tokens (~118→27) • haiku (cache intact)"},L3:{output:"Fix premature refresh token expiry in src/auth.ts; run unit tests.",bar:"⚡ pdistill [L3] █████████░ -84% tokens (~118→19) • haiku (cache intact)"}},I=`You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`,A={en:{heroTitle1:"Save tokens in every prompt.",heroTitle2:"Keep your model & cache intact.",heroSubtitle:"Auto-translate Thai, Japanese, Korean, Chinese & any non-English prompt into crisp technical English via isolated lite sub-processes (haiku / flash-lite). Built for Claude Code, Antigravity (agy CLI), OpenCode, Codex / OpenAI CLI, Qwen CLI, Gemini App, Claude App & ChatGPT App.",heroCaption:"One central config (~/.pdistill/config.json). Auto-distills across 6+ developer CLIs and desktop AI apps.",problemTitle1:"Non-English prompts burn 2–3× tokens.",problemTitle2:"Switching /model breaks your cache.",problemBody:"Writing prompts in Thai, Japanese, Korean, or Chinese inflates token counts and costs. In Claude Code (/model opusplan, where Opus plans and Sonnet executes), switching models invalidates Prompt Cache. PromptDistill spawns an isolated haiku (or flash-lite) sub-process to translate & compress first—keeping your main /model opusplan session and cache 100% intact.",levelsTitle1:"Four precision levels",levelsTitle2:"for every prompt workflow.",levelsBody:"Click any level below to inspect how pdistill transforms a verbose Thai developer prompt into crisp, token-efficient technical English."},th:{heroTitle1:"ประหยัด Token ทุกครั้งที่สั่ง Prompt",heroTitle2:"โดยไม่สลับโมเดลหลัก ไม่ทำ Prompt Cache พัง",heroSubtitle:"แปล prompt ภาษาไทยและภาษาอื่นๆ เป็นภาษาอังกฤษเชิงเทคนิคอัตโนมัติ พร้อมปรับ prompt ให้กระชับผ่าน sub-process โมเดลเล็ก (haiku / flash-lite) รองรับ Claude Code, agy CLI, OpenCode, Codex / OpenAI CLI, Qwen CLI รวมถึง Gemini App, Claude App และ ChatGPT App",heroCaption:"ตั้งค่าครั้งเดียวที่ ~/.pdistill/config.json ใช้งานร่วมกันได้ทั้ง CLI สาย Dev และแอป AI บน Desktop/Web",problemTitle1:"พิมพ์ภาษาไทยเปลือง Token กว่า 2–3 เท่า",problemTitle2:"จะสลับ /model เองก็ทำ Prompt Cache พัง",problemBody:"Prompt ภาษาไทย ญี่ปุ่น เกาหลี หรือจีน กิน Token สูงกว่าภาษาอังกฤษมาก แต่ถ้าสลับโมเดลไปมาใน session จะทำให้ Prompt Cache หลุด PromptDistill จึงส่งไปแปลและบีบอัดผ่าน sub-process (haiku / flash-lite) ก่อนส่งให้โมเดลหลักทำงานต่อทันที",levelsTitle1:"เลือกระดับการบีบอัดได้ 4 ระดับ",levelsTitle2:"ปรับให้เหมาะกับทุกงาน Dev",levelsBody:"ลองคลิกเลือกระดับ L0–L3 ด้านล่างเพื่อดูตัวอย่างการแปลและประหยัด Token จาก Prompt ภาษาไทยจริง"}};function L(s,t,r){s&&s.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(t);const o=r??s,e=o.textContent;o.textContent="Copied ✓",window.setTimeout(()=>{o.textContent=e},1800)}catch{}})}function P(){const s=document.getElementById("hero-hub-stage"),t=document.getElementById("problem-flow-stage"),r=document.getElementById("layers-stack-stage");s&&C(s),t&&v(t);const o=r?B(r,"L1"):null,e=document.querySelectorAll(".level-row"),i=document.getElementById("demo-level-badge"),a=document.getElementById("demo-output-text"),u=document.getElementById("demo-savings-bar"),p=d=>{const y=E[d];e.forEach($=>{const f=$.dataset.level===d;$.classList.toggle("active",f),$.setAttribute("aria-selected",String(f))}),i&&(i.textContent=d),a&&(a.textContent=y.output),u&&(u.textContent=y.bar),o&&o(d)};e.forEach(d=>{d.addEventListener("click",()=>{const y=d.dataset.level||"L1";p(y)})}),p("L1");const l=document.querySelectorAll(".lang-btn");l.forEach(d=>{d.addEventListener("click",()=>{const y=d.dataset.lang||"en";l.forEach(f=>f.classList.toggle("active",f.dataset.lang===y));const $=A[y];document.querySelectorAll("[data-i18n]").forEach(f=>{const x=f.dataset.i18n;x&&$[x]&&(f.textContent=$[x])})})}),L(document.getElementById("copy-install-btn"),"npx prompt-distill-skill",document.getElementById("copy-install-status")),L(document.getElementById("copy-app-prompt-btn"),I);const c=document.getElementById("preview-lightbox"),m=document.getElementById("lightbox-media"),g=document.getElementById("lightbox-caption"),k=document.getElementById("lightbox-close");document.querySelectorAll("[data-lightbox]").forEach(d=>{d.addEventListener("click",()=>{var x;const y=d.querySelector("img"),$=d.querySelector("figcaption");if(!c||!m||!y)return;const f=document.createElement("img");f.src=y.src,f.alt=y.alt,m.replaceChildren(f),g&&(g.textContent=((x=$==null?void 0:$.textContent)==null?void 0:x.trim())??""),c.showModal()})}),k==null||k.addEventListener("click",()=>c==null?void 0:c.close()),c==null||c.addEventListener("click",d=>{d.target===c&&c.close()})}P();
