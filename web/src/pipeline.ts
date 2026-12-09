const COLORS = {
  bg: '#09090B',
  surface: '#141417',
  surfaceLight: '#1E1E24',
  surfaceDark: '#0D0D10',
  border: '#27272A',
  borderStrong: '#3F3F46',
  accent: '#F59E0B',
  text: '#FAFAFA',
  muted: '#A1A1AA',
  dim: '#71717A',
};

function isoCube(cx: number, cy: number, size: number, active = false): string {
  const w = size;
  const h = size * 0.52;
  const d = size * 0.65;
  const stroke = active ? COLORS.accent : COLORS.borderStrong;
  const topFill = active ? '#2E2311' : COLORS.surfaceLight;
  const leftFill = active ? '#221A0D' : COLORS.surface;
  const rightFill = active ? '#171209' : COLORS.surfaceDark;

  return `
    <g>
      <polygon points="${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}"
        fill="${topFill}" stroke="${stroke}" stroke-width="1.3" />
      <polygon points="${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + d} ${cx - w},${cy + d}"
        fill="${leftFill}" stroke="${stroke}" stroke-width="1.3" />
      <polygon points="${cx + w},${cy} ${cx},${cy + h} ${cx},${cy + h + d} ${cx + w},${cy + d}"
        fill="${rightFill}" stroke="${stroke}" stroke-width="1.3" />
    </g>
  `;
}

function isoPad(cx: number, cy: number, rx: number, ry: number, active = false): string {
  const stroke = active ? COLORS.accent : COLORS.borderStrong;
  const fill = active ? 'rgba(245, 158, 11, 0.10)' : COLORS.surface;
  return `
    <polygon points="${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}"
      fill="${fill}" stroke="${stroke}" stroke-width="${active ? 1.5 : 1.1}" />
  `;
}

function isoGrid(width: number, height: number, step = 52): string {
  const lines: string[] = [];
  for (let x = -height; x < width + height; x += step) {
    lines.push(
      `<line x1="${x}" y1="0" x2="${x + height * 1.7}" y2="${height}" stroke="${COLORS.border}" stroke-opacity="0.3" stroke-width="1" />`,
      `<line x1="${x}" y1="${height}" x2="${x + height * 1.7}" y2="0" stroke="${COLORS.border}" stroke-opacity="0.3" stroke-width="1" />`
    );
  }
  return `<g>${lines.join('')}</g>`;
}

interface FlowSlide {
  id: 'claude' | 'agy';
  tabLabel: string;
  subModel: string;
  subDetail: string;
  sessionTitle: string;
  cacheLabel: string;
  node1Title: string;
  node1Sub: string;
  node2Title: string;
  node2Sub: string;
  footerNote: string;
}

const FLOW_SLIDES: FlowSlide[] = [
  {
    id: 'claude',
    tabLabel: 'Claude Code (/model opusplan)',
    subModel: 'claude -p --model haiku',
    subDetail: 'Translates & compresses to EN',
    sessionTitle: '/model opusplan',
    cacheLabel: 'Prompt Cache Intact',
    node1Title: 'Opus',
    node1Sub: 'Plans architecture',
    node2Title: 'Sonnet',
    node2Sub: 'Executes & edits code',
    footerNote: 'Never runs /model inside active session',
  },
  {
    id: 'agy',
    tabLabel: 'Antigravity (agy CLI)',
    subModel: 'gemini-4-hydrogen-low (medium fallback)',
    subDetail: 'Translates & compresses to EN',
    sessionTitle: 'Antigravity Main Session',
    cacheLabel: 'Session Context Intact',
    node1Title: 'Primary Model',
    node1Sub: 'Reasoning & planning',
    node2Title: 'Agent Tools',
    node2Sub: 'Edits files & runs checks',
    footerNote: 'Reads ~/.gemini/config/skills/pdistill',
  },
];

function renderSlideSvg(slide: FlowSlide): string {
  const p1 = 'M 160 215 L 200 215';
  const p2 = 'M 270 172 L 270 126';
  const p3 = 'M 520 74 L 670 74 L 670 134';
  const p4 = 'M 648 223 L 692 223';

  return `
    <svg viewBox="0 0 920 320" role="img" aria-label="${slide.tabLabel} isolated sub-process flow">
      ${isoGrid(920, 320, 56)}

      <!-- Connectors in open channels (zero overlap) -->
      <path d="${p1}" fill="none" stroke="${COLORS.accent}" stroke-width="1.8" />
      <path d="${p2}" fill="none" stroke="${COLORS.accent}" stroke-width="1.8" />
      <path d="${p3}" fill="none" stroke="${COLORS.accent}" stroke-width="1.8" stroke-linejoin="round" />
      <path d="${p4}" fill="none" stroke="${COLORS.accent}" stroke-width="1.8" />

      <circle r="3.5" fill="${COLORS.accent}">
        <animateMotion dur="1.4s" repeatCount="indefinite" path="${p1}" />
      </circle>
      <circle r="3.5" fill="${COLORS.accent}">
        <animateMotion dur="1.4s" begin="0.3s" repeatCount="indefinite" path="${p2}" />
      </circle>
      <circle r="3.5" fill="${COLORS.accent}">
        <animateMotion dur="1.8s" begin="0.6s" repeatCount="indefinite" path="${p3}" />
      </circle>
      <circle r="3.5" fill="${COLORS.accent}">
        <animateMotion dur="1.2s" begin="1.1s" repeatCount="indefinite" path="${p4}" />
      </circle>

      <!-- Col 1: Raw Prompt -->
      <rect x="20" y="172" width="140" height="86" rx="10" fill="${COLORS.surface}" stroke="${COLORS.borderStrong}" />
      ${isoCube(90, 198, 12, false)}
      <text x="90" y="232" text-anchor="middle" fill="${COLORS.text}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="500">Prompt</text>
      <text x="90" y="247" text-anchor="middle" fill="${COLORS.dim}" font-family="Inter, sans-serif" font-size="10.5">Any language</text>

      <!-- Col 2: /pdistill Router -->
      <rect x="200" y="172" width="140" height="86" rx="10" fill="${COLORS.surfaceLight}" stroke="${COLORS.accent}" stroke-width="1.3" />
      ${isoCube(270, 198, 12, true)}
      <text x="270" y="232" text-anchor="middle" fill="${COLORS.accent}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">/pdistill</text>
      <text x="270" y="247" text-anchor="middle" fill="${COLORS.muted}" font-family="Inter, sans-serif" font-size="10.5">Delegates to lite</text>

      <!-- Top Box: Isolated Sub-Process -->
      <rect x="200" y="22" width="320" height="104" rx="12" fill="rgba(245, 158, 11, 0.06)" stroke="${COLORS.accent}" stroke-opacity="0.55" stroke-dasharray="5 4" />
      <text x="220" y="45" fill="${COLORS.accent}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">ISOLATED SUB-PROCESS</text>
      ${isoCube(242, 82, 13, true)}
      <text x="272" y="79" fill="${COLORS.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">${slide.subModel}</text>
      <text x="272" y="98" fill="${COLORS.muted}" font-family="Inter, sans-serif" font-size="11">${slide.subDetail}</text>

      <!-- Main Session Container -->
      <rect x="440" y="134" width="460" height="166" rx="12" fill="${COLORS.surface}" stroke="${COLORS.borderStrong}" />
      <text x="464" y="160" fill="${COLORS.text}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">${slide.sessionTitle}</text>
      <text x="876" y="160" text-anchor="end" fill="${COLORS.accent}" font-family="JetBrains Mono, monospace" font-size="11">${slide.cacheLabel}</text>

      <!-- Inner Node 1 -->
      <rect x="464" y="180" width="184" height="86" rx="8" fill="${COLORS.surfaceLight}" stroke="${COLORS.borderStrong}" />
      ${isoCube(556, 206, 12, true)}
      <text x="556" y="239" text-anchor="middle" fill="${COLORS.text}" font-family="Inter, sans-serif" font-size="12" font-weight="500">${slide.node1Title}</text>
      <text x="556" y="254" text-anchor="middle" fill="${COLORS.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">${slide.node1Sub}</text>

      <!-- Inner Node 2 -->
      <rect x="692" y="180" width="184" height="86" rx="8" fill="${COLORS.surfaceLight}" stroke="${COLORS.accent}" stroke-width="1.2" />
      ${isoCube(784, 206, 12, true)}
      <text x="784" y="239" text-anchor="middle" fill="${COLORS.accent}" font-family="Inter, sans-serif" font-size="12" font-weight="600">${slide.node2Title}</text>
      <text x="784" y="254" text-anchor="middle" fill="${COLORS.muted}" font-family="JetBrains Mono, monospace" font-size="10.5">${slide.node2Sub}</text>

      <text x="670" y="286" text-anchor="middle" fill="${COLORS.dim}" font-family="Inter, sans-serif" font-size="10.5">${slide.footerNote}</text>
    </svg>
  `;
}

/**
 * Diagram 1: Interactive 2-Slide Sub-Process Flow (Claude Code /model opusplan + Antigravity agy CLI)
 */
export function mountCacheFlowIso(container: HTMLElement): () => void {
  let activeIndex = 0;

  container.innerHTML = `
    <div class="flow-slide-bar">
      <div class="flow-tabs" role="tablist" aria-label="Architecture flow slides">
        ${FLOW_SLIDES.map(
          (s, i) => `
          <button type="button" class="flow-tab ${i === 0 ? 'active' : ''}" data-slide="${i}" role="tab" aria-selected="${i === 0}">
            ${s.tabLabel}
          </button>`
        ).join('')}
      </div>
      <span class="flow-hint">Auto-cycles · Click to switch</span>
    </div>
    <div class="flow-canvas" id="flow-slide-canvas"></div>
  `;

  const canvas = container.querySelector<HTMLElement>('#flow-slide-canvas');
  const tabs = container.querySelectorAll<HTMLButtonElement>('.flow-tab');

  const showSlide = (idx: number) => {
    activeIndex = idx;
    tabs.forEach((t, i) => {
      t.classList.toggle('active', i === idx);
      t.setAttribute('aria-selected', String(i === idx));
    });
    if (canvas) {
      canvas.classList.add('is-swapping');
      window.setTimeout(() => {
        canvas.innerHTML = renderSlideSvg(FLOW_SLIDES[idx]);
        canvas.classList.remove('is-swapping');
      }, 140);
    }
  };

  if (canvas) {
    canvas.innerHTML = renderSlideSvg(FLOW_SLIDES[0]);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.slide || 0);
      showSlide(idx);
    });
  });

  const timer = window.setInterval(() => {
    showSlide((activeIndex + 1) % FLOW_SLIDES.length);
  }, 5500);

  return () => window.clearInterval(timer);
}

/**
 * Diagram 2: 2.5D Isometric Ecosystem Hub
 * Clearly separates CLI Agents (left) and Desktop & Web Apps (right: Gemini, Claude, ChatGPT Mac/PC).
 */
export function mountEcosystemHubIso(container: HTMLElement): () => void {
  const cx = 480;
  const cy = 185;
  const nodes = [
    { label: 'Claude Code', sub: 'CLI', x: 250, y: 74 },
    { label: 'Antigravity (agy)', sub: 'CLI', x: 175, y: 185 },
    { label: 'OpenCode', sub: 'CLI', x: 250, y: 296 },
    { label: 'Codex / OpenAI', sub: 'CLI', x: 480, y: 54 },
    { label: 'Qwen / dsh', sub: 'CLI', x: 480, y: 316 },
    { label: 'Gemini App', sub: 'Web / Gems', x: 710, y: 74 },
    { label: 'Claude App', sub: 'Mac / PC', x: 785, y: 185 },
    { label: 'ChatGPT App', sub: 'Mac / PC / Web', x: 710, y: 296 },
  ];

  let activeIdx = 0;

  const render = () => {
    const edges = nodes
      .map((n, i) => {
        const isActive = i === activeIdx;
        return `
          <line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}"
            stroke="${isActive ? COLORS.accent : COLORS.borderStrong}"
            stroke-opacity="${isActive ? 0.95 : 0.45}"
            stroke-width="${isActive ? 2 : 1.2}" />
          ${
            isActive
              ? `<circle r="4" fill="${COLORS.accent}">
                  <animateMotion dur="1.1s" repeatCount="indefinite" path="M${cx},${cy} L${n.x},${n.y}" />
                </circle>`
              : ''
          }
        `;
      })
      .join('');

    const pads = nodes
      .map((n, i) => {
        const isActive = i === activeIdx;
        const labelY = n.y < cy ? n.y - 34 : n.y + 42;
        return `
          <g>
            ${isoPad(n.x, n.y, 44, 22, isActive)}
            ${isoCube(n.x, n.y - 6, 12, isActive)}
            <text x="${n.x}" y="${labelY}" text-anchor="middle"
              fill="${isActive ? COLORS.accent : COLORS.text}"
              font-family="Inter, sans-serif" font-size="12" font-weight="${isActive ? 600 : 500}">
              ${n.label}
            </text>
            <text x="${n.x}" y="${labelY + 14}" text-anchor="middle"
              fill="${COLORS.dim}" font-family="JetBrains Mono, monospace" font-size="10">
              ${n.sub}
            </text>
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <svg viewBox="0 0 960 375" role="img" aria-label="Isometric hub showing pdistill connecting to terminal CLIs and Gemini, Claude, ChatGPT desktop apps">
        ${isoGrid(960, 375, 56)}

        <text x="36" y="28" fill="${COLORS.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          TERMINAL CLIS
        </text>
        <text x="924" y="28" text-anchor="end" fill="${COLORS.dim}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">
          DESKTOP &amp; WEB APPS (MAC / PC)
        </text>

        ${edges}
        ${pads}

        <g>
          <ellipse cx="${cx}" cy="${cy + 14}" rx="56" ry="28" fill="none" stroke="${COLORS.accent}" stroke-opacity="0.35" />
          ${isoCube(cx, cy - 12, 32, true)}
          <text x="${cx}" y="${cy - 48}" text-anchor="middle" fill="${COLORS.accent}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">
            /pdistill
          </text>
        </g>
      </svg>
    `;
  };

  render();
  const timer = window.setInterval(() => {
    activeIdx = (activeIdx + 1) % nodes.length;
    render();
  }, 1450);

  return () => window.clearInterval(timer);
}
