import './styles.css';
import { mountCacheFlowIso, mountEcosystemHubIso } from './pipeline';

type LevelKey = 'L0' | 'L1' | 'L2' | 'L3';
type LangKey = 'en' | 'th' | 'ar' | 'tr' | 'ru' | 'de' | 'fr' | 'vi' | 'zh' | 'ms';

interface LevelDemo {
  output: string;
  bar: string;
  pct: number;
}

const LEVEL_DEMOS: Record<LevelKey, LevelDemo> = {
  L0: {
    output: `Inspect src/auth.ts to find why the refresh token expires prematurely, fix the bug, and run unit tests to verify.`,
    bar: `pdistill [L0] · -48% tokens (~118 → 61) · haiku (cache intact)`,
    pct: 48,
  },
  L1: {
    output: `1. Inspect src/auth.ts for premature refresh token expiration and fix the bug.\n2. Run unit tests to verify.`,
    bar: `pdistill [L1] · -72% tokens (~118 → 33) · haiku (cache intact)`,
    pct: 72,
  },
  L2: {
    output: `• Target: src/auth.ts\n• Issue: Refresh token expires prematurely\n• Action: Fix expiration bug & run unit tests`,
    bar: `pdistill [L2] · -77% tokens (~118 → 27) · haiku (cache intact)`,
    pct: 77,
  },
  L3: {
    output: `Fix premature refresh token expiry in src/auth.ts; run unit tests.`,
    bar: `pdistill [L3] · -84% tokens (~118 → 19) · haiku (cache intact)`,
    pct: 84,
  },
};

const APP_PROMPT_SNIPPET = `You support the /pdistill command (Author: SufarweeDeDev).
Whenever a message starts with /pdistill (or when I write in Thai/non-English without raw:), first distill my prompt into crisp technical English (L1 default) before answering or executing.`;

const I18N_COPY: Record<LangKey, Record<string, string>> = {
  en: {
    heroTitle1: 'Save tokens on every prompt',
    heroTitle2: 'without switching models',
    heroSubtitle:
      'Automatically translate and compress non-English prompts into crisp technical English using an isolated lite sub-process—preserving your main coding model and Prompt Cache.',
    flowTitle1: 'Cache-safe sub-process',
    flowTitle2: 'for /model opusplan & agy',
    flowLead:
      'Switching models mid-session invalidates Prompt Cache. pdistill delegates translation to haiku (or gemini-4-hydrogen-low) in an isolated sub-process so Opus and Sonnet stay untouched.',
    hubTitle1: 'One config across CLIs',
    hubTitle2: 'and Mac / PC chat apps',
    hubLead:
      'Connects seamlessly to Claude Code, agy CLI, OpenCode, Codex, and Qwen in your terminal—plus Gemini App, Claude App, and ChatGPT on Mac, PC, and Web.',
    levelsTitle1: 'Four compression levels',
    levelsTitle2: 'for any prompt length',
    levelsBody: 'Select a level below to preview how pdistill transforms a verbose prompt into token-efficient technical English.',
  },
  th: {
    heroTitle1: 'ประหยัด Token ทุกครั้งที่สั่ง Prompt',
    heroTitle2: 'โดยไม่สลับโมเดลหลัก',
    heroSubtitle:
      'แปลและย่อ prompt ภาษาไทย อาหรับ ตุรกี รัสเซีย เยอรมัน ฝรั่งเศส เวียดนาม จีน และมลายู เป็นอังกฤษเชิงเทคนิคอัตโนมัติ โดยไม่ทำให้ Prompt Cache หลุด',
    flowTitle1: 'แปลผ่าน Sub-Process แยกต่างหาก',
    flowTitle2: 'คง /model opusplan และ Cache ไว้ครบ',
    flowLead:
      'การสลับโมเดลใน session จะทำให้ Prompt Cache หลุด pdistill จึงเรียก haiku (หรือ gemini-4-hydrogen-low) มาแปลให้ก่อน แล้วส่งต่อให้ Opus วางแผนและ Sonnet เขียนโค้ดตามเดิม',
    hubTitle1: 'ตั้งค่าเดียวเชื่อมต่อครบทุก CLI',
    hubTitle2: 'และแอปบน Mac / PC / Web',
    hubLead:
      'ใช้งานร่วมกับ Claude Code, agy CLI, OpenCode, Codex, Qwen และแอป Gemini, Claude, ChatGPT บน Mac / PC',
    levelsTitle1: 'บีบอัด Prompt ได้ 4 ระดับ',
    levelsTitle2: 'เลือกให้เหมาะกับงานของคุณ',
    levelsBody: 'คลิกเลือกระดับ L0–L3 เพื่อดูตัวอย่างการแปลและประหยัด Token จากภาษาไทยจริง',
  },
  ar: {
    heroTitle1: 'وفّر التوكن في كل أمر برمجي',
    heroTitle2: 'دون تبديل النموذج الرئيسي',
    heroSubtitle:
      'ترجمة وضغط الأوامر غير الإنجليزية تلقائياً إلى إنجليزية تقنية عبر عملية فرعية خفيفة (haiku / gemini-4-hydrogen-low) مع الحفاظ على Prompt Cache.',
    flowTitle1: 'عملية فرعية معزولة',
    flowTitle2: 'للحفاظ على /model opusplan',
    flowLead: 'تتم الترجمة عبر haiku أو gemini-4-hydrogen-low دون المساس بجلسة Opus و Sonnet الأساسية.',
    hubTitle1: 'إعداد واحد لجميع أدوات CLI',
    hubTitle2: 'وتطبيقات Mac و PC',
    hubLead: 'يعمل مع Claude Code و agy CLI و OpenCode وتطبيقات Gemini و Claude و ChatGPT.',
    levelsTitle1: 'أربعة مستويات للضغط',
    levelsTitle2: 'لكل أنواع الأوامر',
    levelsBody: 'اختر مستوى لمعاينة كيفية تحويل الأمر إلى إنجليزية تقنية موفرة للتوكن.',
  },
  tr: {
    heroTitle1: 'Her istemde token tasarrufu',
    heroTitle2: 'ana modeli değiştirmeden',
    heroSubtitle:
      'İngilizce dışındaki istemleri izole haiku veya gemini-4-hydrogen-low alt süreciyle otomatik olarak teknik İngilizceye çevirip sıkıştırır.',
    flowTitle1: 'Cache dostu alt süreç',
    flowTitle2: '/model opusplan ve agy için',
    flowLead: 'Çeviri haiku veya gemini-4-hydrogen-low alt sürecinde yapılır; Opus ve Sonnet oturumu korunur.',
    hubTitle1: 'Tek yapılandırma ile tüm CLI',
    hubTitle2: 've Mac / PC uygulamaları',
    hubLead: 'Claude Code, agy CLI, OpenCode, Codex, Qwen ve Gemini, Claude, ChatGPT uygulamalarıyla çalışır.',
    levelsTitle1: 'Dört sıkıştırma seviyesi',
    levelsTitle2: 'her iş akışı için',
    levelsBody: 'pdistill çıktısını ve token tasarrufunu görmek için L0–L3 seviyelerinden birini seçin.',
  },
  ru: {
    heroTitle1: 'Экономьте токены в каждом запросе',
    heroTitle2: 'не переключая основную модель',
    heroSubtitle:
      'Автоматический перевод и сжатие промптов на технический английский через изолированный подпроцесс (haiku / gemini-4-hydrogen-low).',
    flowTitle1: 'Изолированный подпроцесс',
    flowTitle2: 'для /model opusplan и agy',
    flowLead: 'Перевод выполняется в haiku или gemini-4-hydrogen-low без сброса кэша основной сессии Opus и Sonnet.',
    hubTitle1: 'Единый конфиг для CLI',
    hubTitle2: 'и приложений Mac / PC',
    hubLead: 'Работает с Claude Code, agy CLI, OpenCode, Codex, Qwen и Gemini, Claude, ChatGPT.',
    levelsTitle1: 'Четыре уровня сжатия',
    levelsTitle2: 'для любых задач',
    levelsBody: 'Выберите уровень L0–L3, чтобы увидеть сжатый английский вывод и экономию токенов.',
  },
  de: {
    heroTitle1: 'Tokens bei jedem Prompt sparen',
    heroTitle2: 'ohne Modellwechsel',
    heroSubtitle:
      'Übersetzt und komprimiert nicht-englische Prompts automatisch über einen isolierten Subprozess (haiku / gemini-4-hydrogen-low).',
    flowTitle1: 'Cache-sicherer Subprozess',
    flowTitle2: 'für /model opusplan & agy',
    flowLead: 'Übersetzung läuft isoliert in haiku oder gemini-4-hydrogen-low; Opus und Sonnet bleiben unberührt.',
    hubTitle1: 'Eine Konfiguration für CLIs',
    hubTitle2: 'und Mac / PC Desktop-Apps',
    hubLead: 'Verbindet Claude Code, agy CLI, OpenCode, Codex, Qwen sowie Gemini, Claude und ChatGPT.',
    levelsTitle1: 'Vier Komprimierungsstufen',
    levelsTitle2: 'für jeden Workflow',
    levelsBody: 'Wähle eine Stufe L0–L3, um das Ergebnis und die Token-Ersparnis zu testen.',
  },
  fr: {
    heroTitle1: 'Économisez des tokens à chaque prompt',
    heroTitle2: 'sans changer de modèle',
    heroSubtitle:
      'Traduit et compresse automatiquement vos prompts en anglais technique via un sous-processus isolé (haiku / gemini-4-hydrogen-low).',
    flowTitle1: 'Sous-processus isolé',
    flowTitle2: 'pour /model opusplan et agy',
    flowLead: 'La traduction passe par haiku ou gemini-4-hydrogen-low sans invalider le cache Opus et Sonnet.',
    hubTitle1: 'Une config pour tous les CLI',
    hubTitle2: 'et apps Mac / PC',
    hubLead: 'Compatible avec Claude Code, agy CLI, OpenCode, Codex, Qwen, Gemini, Claude et ChatGPT.',
    levelsTitle1: 'Quatre niveaux de compression',
    levelsTitle2: 'pour chaque besoin',
    levelsBody: 'Sélectionnez un niveau L0–L3 pour inspecter la traduction et le gain de tokens.',
  },
  vi: {
    heroTitle1: 'Tiết kiệm token trên mọi prompt',
    heroTitle2: 'không cần đổi model chính',
    heroSubtitle:
      'Tự động dịch và nén prompt sang tiếng Anh kỹ thuật qua tiến trình phụ (haiku / gemini-4-hydrogen-low), giữ nguyên Prompt Cache.',
    flowTitle1: 'Tiến trình phụ tách biệt',
    flowTitle2: 'cho /model opusplan & agy',
    flowLead: 'Dịch qua haiku hoặc gemini-4-hydrogen-low mà không làm mất cache của phiên Opus và Sonnet.',
    hubTitle1: 'Một cấu hình cho các CLI',
    hubTitle2: 'và ứng dụng Mac / PC',
    hubLead: 'Kết nối Claude Code, agy CLI, OpenCode, Codex, Qwen cùng Gemini, Claude và ChatGPT.',
    levelsTitle1: 'Bốn mức độ nén prompt',
    levelsTitle2: 'linh hoạt cho mọi tác vụ',
    levelsBody: 'Chọn mức L0–L3 để xem kết quả tiếng Anh tối ưu và tỷ lệ tiết kiệm token.',
  },
  zh: {
    heroTitle1: '每次提示词都节省 Token',
    heroTitle2: '无需切换主模型',
    heroSubtitle:
      '通过隔离的轻量子进程（haiku / gemini-4-hydrogen-low）自动将非英语提示词翻译并压缩为技术英语，完整保留 Prompt Cache。',
    flowTitle1: '隔离轻量子进程',
    flowTitle2: '保护 /model opusplan 缓存',
    flowLead: '由 haiku 或 gemini-4-hydrogen-low 独立完成翻译压缩，不影响 Opus 与 Sonnet 主会话缓存。',
    hubTitle1: '一套配置连接终端 CLI',
    hubTitle2: '与 Mac / PC 桌面应用',
    hubLead: '支持 Claude Code、agy CLI、OpenCode、Codex、Qwen 以及 Gemini、Claude、ChatGPT 应用。',
    levelsTitle1: '四种压缩级别',
    levelsTitle2: '适配不同开发场景',
    levelsBody: '点击 L0–L3 查看实时英文压缩结果与 Token 节省比例。',
  },
  ms: {
    heroTitle1: 'Jimat token pada setiap prompt',
    heroTitle2: 'tanpa menukar model',
    heroSubtitle:
      'Terjemah dan mampatkan prompt bukan bahasa Inggeris secara automatik melalui sub-proses ringan (haiku / gemini-4-hydrogen-low).',
    flowTitle1: 'Sub-proses kalis cache',
    flowTitle2: 'untuk /model opusplan & agy',
    flowLead: 'Terjemahan dijalankan dalam haiku atau gemini-4-hydrogen-low tanpa mengganggu sesi Opus dan Sonnet.',
    hubTitle1: 'Satu konfigurasi untuk CLI',
    hubTitle2: 'dan aplikasi Mac / PC',
    hubLead: 'Menyokong Claude Code, agy CLI, OpenCode, Codex, Qwen serta aplikasi Gemini, Claude dan ChatGPT.',
    levelsTitle1: 'Empat tahap pemampatan',
    levelsTitle2: 'untuk setiap aliran kerja',
    levelsBody: 'Pilih tahap L0–L3 untuk melihat hasil terjemahan dan penjimatan token.',
  },
};

const TERMINAL_PREVIEWS = {
  claude: {
    src: './assets/claude-code-preview.png',
    alt: 'Claude Code terminal running /pdistill with haiku sub-process while keeping /model opusplan cache intact',
    caption: 'Real session: /model opusplan (Opus plans, Sonnet executes) + haiku sub-process',
  },
  agy: {
    src: './assets/agy-cli-preview.png',
    alt: 'Antigravity agy CLI terminal running pdistill with gemini-4-hydrogen-low and -s cumulative token savings stats',
    caption: 'Real session: Antigravity (agy CLI) using gemini-4-hydrogen-low & distill.py -s stats',
  },
};

function setupCopyButton(button: HTMLElement | null, getText: () => string): void {
  if (!button) return;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText());
      const prev = button.textContent;
      button.textContent = 'Copied';
      window.setTimeout(() => {
        button.textContent = prev;
      }, 1600);
    } catch {
      // Clipboard blocked in restricted context
    }
  });
}

function init(): void {
  const flowStage = document.getElementById('cache-flow-stage');
  const hubStage = document.getElementById('ecosystem-hub-stage');

  if (flowStage) mountCacheFlowIso(flowStage);
  if (hubStage) mountEcosystemHubIso(hubStage);

  // Smooth scroll-reveal transitions
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Install command switcher
  const installCmdEl = document.getElementById('install-cmd-text');
  const altPills = document.querySelectorAll<HTMLButtonElement>('.alt-pill');
  altPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cmd = pill.dataset.cmd ?? 'npx prompt-distill-skill';
      if (installCmdEl) installCmdEl.textContent = cmd;
      altPills.forEach((p) => p.classList.toggle('active', p === pill));
    });
  });

  setupCopyButton(
    document.getElementById('copy-install-btn'),
    () => installCmdEl?.textContent?.trim() || 'npx prompt-distill-skill'
  );
  setupCopyButton(document.getElementById('copy-app-prompt-btn'), () => APP_PROMPT_SNIPPET);

  // Hero real terminal tabs
  const frameTabs = document.querySelectorAll<HTMLButtonElement>('.frame-tab');
  const heroTermImg = document.getElementById('hero-terminal-img') as HTMLImageElement | null;
  const heroTermCap = document.getElementById('hero-terminal-caption');

  frameTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = (tab.dataset.preview as keyof typeof TERMINAL_PREVIEWS) || 'claude';
      const item = TERMINAL_PREVIEWS[key];
      frameTabs.forEach((t) => t.classList.toggle('active', t === tab));
      if (heroTermImg) {
        heroTermImg.src = item.src;
        heroTermImg.alt = item.alt;
      }
      if (heroTermCap) heroTermCap.textContent = item.caption;
    });
  });

  // Levels switcher
  const levelButtons = document.querySelectorAll<HTMLButtonElement>('.level-item');
  const levelBadge = document.getElementById('demo-level-badge');
  const outputText = document.getElementById('demo-output-text');
  const savingsBar = document.getElementById('demo-savings-bar');
  const meterFill = document.getElementById('demo-meter-fill');

  const selectLevel = (level: LevelKey) => {
    const demo = LEVEL_DEMOS[level];
    levelButtons.forEach((btn) => {
      const isMatch = btn.dataset.level === level;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    if (levelBadge) levelBadge.textContent = level;
    if (outputText) outputText.textContent = demo.output;
    if (savingsBar) savingsBar.textContent = demo.bar;
    if (meterFill) meterFill.style.width = `${demo.pct}%`;
  };

  levelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lvl = (btn.dataset.level as LevelKey) || 'L1';
      selectLevel(lvl);
    });
  });
  selectLevel('L1');

  // 10-language switcher with RTL support for Arabic
  const langSelect = document.getElementById('lang-select') as HTMLSelectElement | null;
  langSelect?.addEventListener('change', () => {
    const lang = (langSelect.value as LangKey) || 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const dict = I18N_COPY[lang];
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });
  });

  // Lightbox
  const lightbox = document.getElementById('preview-lightbox') as HTMLDialogElement | null;
  const lightboxMedia = document.getElementById('lightbox-media');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const openLightbox = (img: HTMLImageElement, caption: string) => {
    if (!lightbox || !lightboxMedia) return;
    const modalImg = document.createElement('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    lightboxMedia.replaceChildren(modalImg);
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.showModal();
  };

  heroTermImg?.addEventListener('click', () => {
    openLightbox(heroTermImg, heroTermCap?.textContent?.trim() ?? '');
  });

  document.querySelectorAll<HTMLElement>('[data-lightbox]').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const cap = card.querySelector('figcaption');
      if (img) openLightbox(img, cap?.textContent?.trim() ?? '');
    });
  });

  lightboxClose?.addEventListener('click', () => lightbox?.close());
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

init();
