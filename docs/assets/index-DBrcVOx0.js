(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function r(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(e){if(e.ep)return;e.ep=!0;const s=r(e);fetch(e.href,s)}})();const n={bg:"#0B132B",surface:"#1C2541",surfaceLight:"#243054",surfaceDark:"#121A33",border:"#3A506B",accent:"#5BC0BE",text:"#F1F5F9",muted:"#94A3B8"};function f(i,t,r,o=!1){const e=r,s=r*.52,c=r*.65,u=o?n.accent:n.border,p=o?"#214A5A":n.surfaceLight,l=o?"#193847":n.surface,a=o?"#132B38":n.surfaceDark;return`
    <g class="iso-cube ${o?"is-active":""}">
      <polygon points="${i},${t-s} ${i+e},${t} ${i},${t+s} ${i-e},${t}"
        fill="${p}" stroke="${u}" stroke-width="1.3" />
      <polygon points="${i-e},${t} ${i},${t+s} ${i},${t+s+c} ${i-e},${t+c}"
        fill="${l}" stroke="${u}" stroke-width="1.3" />
      <polygon points="${i+e},${t} ${i},${t+s} ${i},${t+s+c} ${i+e},${t+c}"
        fill="${a}" stroke="${u}" stroke-width="1.3" />
    </g>
  `}function g(i,t,r,o,e=!1){const s=e?n.accent:n.border,c=e?"rgba(91, 192, 190, 0.14)":n.surface;return`
    <polygon points="${i},${t-o} ${i+r},${t} ${i},${t+o} ${i-r},${t}"
      fill="${c}" stroke="${s}" stroke-width="${e?1.6:1.1}" />
  `}function h(i,t,r=44){const o=[];for(let e=-t;e<i+t;e+=r)o.push(`<line x1="${e}" y1="0" x2="${e+t*1.7}" y2="${t}" stroke="${n.border}" stroke-opacity="0.14" stroke-width="1" />`,`<line x1="${e}" y1="${t}" x2="${e+t*1.7}" y2="0" stroke="${n.border}" stroke-opacity="0.14" stroke-width="1" />`);return`<g>${o.join("")}</g>`}function k(i){const o=[{id:"claude",label:"Claude Code",x:480,y:52},{id:"agy",label:"agy CLI",x:675,y:98},{id:"opencode",label:"OpenCode",x:765,y:185},{id:"codex",label:"Codex / OpenAI",x:675,y:274},{id:"qwen",label:"Qwen / dsh",x:480,y:320},{id:"gemini",label:"Gemini App",x:285,y:274},{id:"claude-app",label:"Claude App",x:195,y:185},{id:"chatgpt",label:"ChatGPT App",x:285,y:98}];let e=0;const s=()=>{const u=o.map((l,a)=>{const d=a===e;return`
          <line x1="480" y1="185" x2="${l.x}" y2="${l.y}"
            stroke="${d?n.accent:n.border}"
            stroke-opacity="${d?.9:.4}"
            stroke-width="${d?2:1.2}" />
          ${d?`<circle r="4" fill="${n.accent}">
                  <animateMotion dur="1.1s" repeatCount="indefinite" path="M480,185 L${l.x},${l.y}" />
                </circle>`:""}
        `}).join(""),p=o.map((l,a)=>{const d=a===e,$=l.y<185?-32:42;return`
          <g>
            ${g(l.x,l.y,40,21,d)}
            ${f(l.x,l.y-6,12,d)}
            <text x="${l.x}" y="${l.y+$}" text-anchor="middle"
              fill="${d?n.accent:n.muted}"
              font-family="JetBrains Mono, monospace" font-size="12" font-weight="${d?600:500}">
              ${l.label}
            </text>
          </g>
        `}).join("");i.innerHTML=`
      <svg viewBox="0 0 960 380" role="img" aria-label="PromptDistill Hub Architecture">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${n.accent}" stop-opacity="0.24" />
            <stop offset="100%" stop-color="${n.bg}" stop-opacity="0" />
          </radialGradient>
        </defs>
        ${h(960,380,56)}
        <ellipse cx="480" cy="185" rx="280" ry="135" fill="url(#hubGlow)" />
        ${u}
        ${p}
        <g>
          <ellipse cx="480" cy="199" rx="56" ry="28" fill="none" stroke="${n.accent}" stroke-opacity="0.35" class="iso-pulse-ring" />
          ${f(480,173,34,!0)}
          <text x="480" y="137" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">
            /pdistill
          </text>
        </g>
      </svg>
    `};s();const c=window.setInterval(()=>{e=(e+1)%o.length,s()},1400);return()=>window.clearInterval(c)}function b(i){const t={x:86,y:175,label:"Thai Prompt"},r={x:220,y:175,label:"pdistill"},o={x:345,y:112,label:"haiku / flash-lite"},e={x:472,y:158,label:"Main Model (Cache OK)"},s=[{x:345,y:238},{x:430,y:78},{x:472,y:255},{x:388,y:178}];return(()=>{const u=`M${t.x},${t.y} L${r.x},${r.y} L${o.x},${o.y} L${e.x},${e.y}`,p=s.map(a=>`
        <line x1="${r.x}" y1="${r.y}" x2="${a.x}" y2="${a.y}" stroke="${n.border}" stroke-opacity="0.35" stroke-width="1.1" />
        <line x1="${a.x}" y1="${a.y}" x2="${e.x}" y2="${e.y}" stroke="${n.border}" stroke-opacity="0.25" stroke-width="1" />
      `).join(""),l=s.map(a=>f(a.x,a.y,12,!1)).join("");i.innerHTML=`
      <svg viewBox="0 0 560 330" role="img" aria-label="PromptDistill Cache-Safe Flow">
        ${h(560,330,42)}
        ${p}
        <path d="${u}" fill="none" stroke="${n.accent}" stroke-width="2.2" stroke-linecap="round" />
        <circle r="4.5" fill="${n.accent}">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="${u}" />
        </circle>
        ${l}
        <g>
          ${f(t.x,t.y-6,17,!1)}
          <text x="${t.x}" y="${t.y+34}" text-anchor="middle" fill="${n.muted}" font-family="JetBrains Mono, monospace" font-size="11">
            ${t.label}
          </text>
        </g>
        <g>
          ${f(r.x,r.y-6,18,!0)}
          <text x="${r.x}" y="${r.y-26}" text-anchor="middle" fill="${n.text}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">
            ${r.label}
          </text>
        </g>
        <g>
          ${f(o.x,o.y-5,15,!0)}
          <text x="${o.x}" y="${o.y-24}" text-anchor="middle" fill="${n.accent}" font-family="JetBrains Mono, monospace" font-size="11">
            ${o.label}
          </text>
        </g>
        <g>
          <ellipse cx="${e.x}" cy="${e.y+8}" rx="32" ry="15" fill="none" stroke="${n.accent}" stroke-opacity="0.6" class="iso-pulse-ring" />
          ${f(e.x,e.y-6,18,!0)}
          <text x="${e.x-10}" y="${e.y+38}" text-anchor="middle" fill="${n.accent}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">
            ${e.label}
          </text>
        </g>
      </svg>
    `})(),()=>{}}function L(i,t="L1"){const r=[{key:"L0",label:"L0 · translate",y:74},{key:"L1",label:"L1 · light",y:144},{key:"L2",label:"L2 · medium",y:214},{key:"L3",label:"L3 · ultra",y:284}],o=215,e=s=>{const c=[...r].reverse().map(p=>{const l=p.key===s;return`
          <g>
            ${g(o,p.y,118,52,l)}
            ${f(o,p.y-8,l?16:12,l)}
            <line x1="${o+76}" y1="${p.y+18}" x2="${o+135}" y2="${p.y+18}"
              stroke="${l?n.accent:n.border}" stroke-opacity="${l?.9:.4}" />
            <text x="${o+144}" y="${p.y+22}"
              fill="${l?n.accent:n.muted}"
              font-family="JetBrains Mono, monospace" font-size="12" font-weight="${l?700:500}">
              ${p.label}
            </text>
          </g>
        `}).join(""),u=`M${o},22 L${o},305`;i.innerHTML=`
      <svg viewBox="0 0 470 360" role="img" aria-label="Compression Levels Isometric Stack">
        ${h(470,360,44)}
        <line x1="${o}" y1="22" x2="${o}" y2="305" stroke="${n.accent}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 4" />
        <circle r="4" fill="${n.accent}">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="${u}" />
        </circle>
        ${c}
      </svg>
    `};return e(t),e}const C={L0:{output:"Please inspect src/auth.ts to find out why the refresh token expires quickly, fix the bug, and then run the unit tests to verify.",bar:"⚡ pdistill [L0] █████░░░░░ -48% tokens (~118→61) • haiku (cache intact)"},L1:{output:`1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.
2. Run unit tests to verify the fix.`,bar:"⚡ pdistill [L1] ████████░░ -72% tokens (~118→33) • haiku (cache intact)"},L2:{output:`• Target: src/auth.ts
• Issue: Refresh token expires prematurely
• Action: Fix expiration bug & run unit tests`,bar:"⚡ pdistill [L2] ████████░░ -77% tokens (~118→27) • haiku (cache intact)"},L3:{output:"Fix premature refresh token expiry in src/auth.ts; run unit tests.",bar:"⚡ pdistill [L3] █████████░ -84% tokens (~118→19) • haiku (cache intact)"}},v=`You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`,w={en:{heroTitle1:"Save tokens in every prompt.",heroTitle2:"Keep your model & cache intact.",heroSubtitle:"Auto-translate Thai, Japanese, Korean, Chinese & any non-English prompt into crisp technical English via isolated lite sub-processes (haiku / flash-lite). Built for Claude Code, Antigravity (agy CLI), OpenCode, Codex / OpenAI CLI, Qwen CLI, Gemini App, Claude App & ChatGPT App.",heroCaption:"One central config (~/.pdistill/config.json). Auto-distills across 6+ developer CLIs and desktop AI apps.",problemTitle1:"Non-English prompts burn 2–3× tokens.",problemTitle2:"Switching /model breaks your cache.",problemBody:"Writing prompts in Thai, Japanese, Korean, or Chinese inflates token counts and costs. Manually switching your coding agent's model invalidates Prompt Cache. PromptDistill spawns an isolated lite sub-process (haiku or flash-lite) to translate and compress first—keeping your main model and cache untouched.",levelsTitle1:"Four precision levels",levelsTitle2:"for every prompt workflow.",levelsBody:"Click any level below to inspect how pdistill transforms a verbose Thai developer prompt into crisp, token-efficient technical English."},th:{heroTitle1:"ประหยัด Token ทุกครั้งที่สั่ง Prompt",heroTitle2:"โดยไม่สลับโมเดลหลัก ไม่ทำ Prompt Cache พัง",heroSubtitle:"แปล prompt ภาษาไทยและภาษาอื่นๆ เป็นภาษาอังกฤษเชิงเทคนิคอัตโนมัติ พร้อมปรับ prompt ให้กระชับผ่าน sub-process โมเดลเล็ก (haiku / flash-lite) รองรับ Claude Code, agy CLI, OpenCode, Codex / OpenAI CLI, Qwen CLI รวมถึง Gemini App, Claude App และ ChatGPT App",heroCaption:"ตั้งค่าครั้งเดียวที่ ~/.pdistill/config.json ใช้งานร่วมกันได้ทั้ง CLI สาย Dev และแอป AI บน Desktop/Web",problemTitle1:"พิมพ์ภาษาไทยเปลือง Token กว่า 2–3 เท่า",problemTitle2:"จะสลับ /model เองก็ทำ Prompt Cache พัง",problemBody:"Prompt ภาษาไทย ญี่ปุ่น เกาหลี หรือจีน กิน Token สูงกว่าภาษาอังกฤษมาก แต่ถ้าสลับโมเดลไปมาใน session จะทำให้ Prompt Cache หลุด PromptDistill จึงส่งไปแปลและบีบอัดผ่าน sub-process (haiku / flash-lite) ก่อนส่งให้โมเดลหลักทำงานต่อทันที",levelsTitle1:"เลือกระดับการบีบอัดได้ 4 ระดับ",levelsTitle2:"ปรับให้เหมาะกับทุกงาน Dev",levelsBody:"ลองคลิกเลือกระดับ L0–L3 ด้านล่างเพื่อดูตัวอย่างการแปลและประหยัด Token จาก Prompt ภาษาไทยจริง"}};function x(i,t,r){i&&i.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(t);const o=r??i,e=o.textContent;o.textContent="Copied ✓",window.setTimeout(()=>{o.textContent=e},1800)}catch{}})}function B(){const i=document.getElementById("hero-hub-stage"),t=document.getElementById("problem-flow-stage"),r=document.getElementById("layers-stack-stage");i&&k(i),t&&b(t);const o=r?L(r,"L1"):null,e=document.querySelectorAll(".level-row"),s=document.getElementById("demo-level-badge"),c=document.getElementById("demo-output-text"),u=document.getElementById("demo-savings-bar"),p=a=>{const d=C[a];e.forEach($=>{const y=$.dataset.level===a;$.classList.toggle("active",y),$.setAttribute("aria-selected",String(y))}),s&&(s.textContent=a),c&&(c.textContent=d.output),u&&(u.textContent=d.bar),o&&o(a)};e.forEach(a=>{a.addEventListener("click",()=>{const d=a.dataset.level||"L1";p(d)})}),p("L1");const l=document.querySelectorAll(".lang-btn");l.forEach(a=>{a.addEventListener("click",()=>{const d=a.dataset.lang||"en";l.forEach(y=>y.classList.toggle("active",y.dataset.lang===d));const $=w[d];document.querySelectorAll("[data-i18n]").forEach(y=>{const m=y.dataset.i18n;m&&$[m]&&(y.textContent=$[m])})})}),x(document.getElementById("copy-install-btn"),"npx prompt-distill-skill",document.getElementById("copy-install-status")),x(document.getElementById("copy-app-prompt-btn"),v)}B();
