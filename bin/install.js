#!/usr/bin/env node
/**
 * @author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const readline = require("readline");

const home = os.homedir();
const srcSkillDir = path.join(__dirname, "..", "skills", "pdistill");
const centralDir = path.join(home, ".pdistill");
const centralConfigPath = path.join(centralDir, "config.json");

const dshSkillDirs = [path.join(home, ".dsh", "skills", "pdistill")];
const dshRuleFiles = [path.join(home, ".dsh", "AGENTS.md")];
if (process.platform === "darwin") {
  const macDsh = path.join(home, "Library", "Application Support", "DeepSeek Harness");
  if (fs.existsSync(macDsh)) {
    dshSkillDirs.push(path.join(macDsh, "skills", "pdistill"));
    dshRuleFiles.push(path.join(macDsh, "AGENTS.md"));
  }
} else if (process.platform === "win32" && process.env.APPDATA) {
  const winDsh = path.join(process.env.APPDATA, "DeepSeek Harness");
  if (fs.existsSync(winDsh)) {
    dshSkillDirs.push(path.join(winDsh, "skills", "pdistill"));
    dshRuleFiles.push(path.join(winDsh, "AGENTS.md"));
  }
}

const allTargets = {
  claude: {
    label: "Claude Code",
    skillDirs: [path.join(home, ".claude", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".claude", "CLAUDE.md")],
  },
  agy: {
    label: "Antigravity (agy CLI)",
    skillDirs: [
      path.join(home, ".gemini", "config", "skills", "pdistill"),
      path.join(home, ".agents", "skills", "pdistill"),
    ],
    ruleFiles: [path.join(home, ".gemini", "GEMINI.md")],
  },
  gemini: {
    label: "Gemini CLI",
    skillDirs: [path.join(home, ".gemini", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".gemini", "GEMINI.md")],
  },
  opencode: {
    label: "OpenCode",
    skillDirs: [path.join(home, ".config", "opencode", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".config", "opencode", "AGENTS.md")],
  },
  codex: {
    label: "Codex CLI",
    skillDirs: [path.join(home, ".codex", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".codex", "AGENTS.md")],
  },
  jcode: {
    label: "JCode CLI",
    skillDirs: [path.join(home, ".jcode", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".jcode", "AGENTS.md")],
  },
  qwen: {
    label: "Qwen CLI (Alibaba Cloud)",
    skillDirs: [path.join(home, ".qwen", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".qwen", "QWEN.md")],
  },
  dsh: {
    label: "DeepSeek Harness App (Mac/Win) & CLI",
    skillDirs: dshSkillDirs,
    ruleFiles: dshRuleFiles,
  },
  glm: {
    label: "GLM CLI (Zhipu)",
    skillDirs: [path.join(home, ".glm", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".glm", "AGENTS.md")],
  },
  kimi: {
    label: "Kimi CLI (Moonshot)",
    skillDirs: [path.join(home, ".kimi", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".kimi", "AGENTS.md")],
  },
  aider: {
    label: "Aider CLI",
    skillDirs: [path.join(home, ".aider", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".aider", "CONVENTIONS.md")],
  },
  warp: {
    label: "Warp CLI",
    skillDirs: [path.join(home, ".warp", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".warp", "AGENTS.md")],
  },
  trae: {
    label: "Trae (ByteDance)",
    skillDirs: [path.join(home, ".trae", "skills", "pdistill")],
    ruleFiles: [path.join(home, ".trae", "AGENTS.md")],
  },
};

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(
    `Usage: prompt-distill [--manual] [--output-translate] [--level=L0|L1|L2|L3|caveman] [--provider=auto|agy|...] [--yes] [--only=${Object.keys(allTargets).join(",")}]`
  );
  process.exit(0);
}

const isManual = args.includes("--manual");
const isAuto = args.includes("--auto");
const enableOut = args.includes("--output-translate");
const disableOut = args.includes("--no-output-translate");
const isYes = args.includes("--yes") || args.includes("-y");
const levelArg = args.find((a) => a.startsWith("--level="));
let chosenLevel = levelArg ? levelArg.replace("--level=", "").trim().toUpperCase() : null;
if (chosenLevel === "CAVEMAN") chosenLevel = "L3";
const providerArg = args.find((a) => a.startsWith("--provider="));
let chosenProvider = providerArg ? providerArg.replace("--provider=", "").trim().toLowerCase() : null;
const onlyArg = args.find((a) => a.startsWith("--only="));
const validKeys = Object.keys(allTargets);
const selected = onlyArg
  ? onlyArg.replace("--only=", "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
  : validKeys;

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else if (entry.name !== "config.json") {
      fs.copyFileSync(s, d);
    }
  }
}

function appendRuleOnce(filePath, marker, block) {
  if (!filePath) return;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
  if (existing.includes(marker)) return;
  const separator = existing.length === 0 ? "" : "\n\n";
  fs.writeFileSync(filePath, existing + separator + block.trim() + "\n", "utf8");
}

async function askSetupIfFirstInstall(isFirstInstall) {
  if (
    !isFirstInstall ||
    isYes ||
    process.env.CI ||
    !process.stdin.isTTY ||
    !process.stdout.isTTY
  ) {
    return { level: chosenLevel, provider: chosenProvider };
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = (q) => new Promise((res) => rl.question(q, res));
  let lvl = chosenLevel;
  let prov = chosenProvider;
  if (!lvl) {
    console.log(
      "\nChoose default compression level (changeable anytime via /pdistill set L0|L1|L2|L3):"
    );
    console.log("  1) L0 — Translate Only   (Full detail EN translation, zero omission)");
    console.log("  2) L1 — Light [Default]  (Crisp EN, cuts filler, keeps all paths & edge cases)");
    console.log("  3) L2 — Medium           (3-5 structured bullet points: Goal, Steps, Constraints)");
    console.log("  4) L3 — Ultra / Caveman  (Shortest input + terse code-only output, zero fluff for local dev)");
    const ans = (await ask("Select level [1-4] (default 2): ")).trim();
    const map = { 1: "L0", 2: "L1", 3: "L2", 4: "L3" };
    lvl = map[ans] || "L1";
  }
  if (!prov) {
    console.log(
      "\nChoose your lite translation/compression backend (can be changed anytime in ~/.pdistill/config.json):"
    );
    console.log("  1) Own CLI's smallest model [Default: auto — e.g. haiku on Claude Code, qwen-turbo, etc.]");
    console.log("  2) Cross-provider free Gemini Flash-Lite via agy CLI (saves Haiku/primary quota)");
    const ans = (await ask("Select backend [1/2] (default 1): ")).trim();
    prov = ans === "2" ? "agy" : "auto";
  }
  rl.close();
  return { level: lvl, provider: prov };
}

(async () => {
  fs.mkdirSync(centralDir, { recursive: true });
  const isFirstInstall = !fs.existsSync(centralConfigPath);
  if (isFirstInstall) {
    fs.copyFileSync(path.join(srcSkillDir, "config.json"), centralConfigPath);
  }
  const setup = await askSetupIfFirstInstall(isFirstInstall);
  chosenLevel = setup.level;
  chosenProvider = setup.provider;
  if (isManual || isAuto || enableOut || disableOut || chosenProvider || chosenLevel) {
    const cfg = JSON.parse(fs.readFileSync(centralConfigPath, "utf8"));
    if (isManual || isAuto) cfg.trigger_mode = isManual ? "manual" : "auto";
    if (enableOut || disableOut) cfg.output_translate = enableOut;
    if (chosenProvider) cfg.provider = chosenProvider;
    if (["L0", "L1", "L2", "L3"].includes(chosenLevel)) cfg.level = chosenLevel;
    fs.writeFileSync(centralConfigPath, JSON.stringify(cfg, null, 2) + "\n", "utf8");
  }

  const marker = "<!-- PDISTILL_AUTO_RULE -->";
  const ruleBlock = `${marker}
## pdistill Auto-Compression & Translation Rule
- Read active settings from ~/.pdistill/config.json (default level: L1, trigger_mode: auto, source_lang: auto, target_lang: en, output_translate: false, output_level: L1).
- Input level (L0-L3) controls input prompt compression; output_level (L0-L3) controls reply verbosity independently (L0=detailed, L1=concise, L2=bullets, L3=Caveman code-only). The same single chosen lite provider handles both input & output translation.
- When trigger_mode is "auto" and the user writes in Thai or any non-English language (unless prefixed with raw:), automatically invoke pdistill BEFORE executing code changes. When trigger_mode is "manual", run only on explicit /pdistill invocation.
- Levels: L0=translate to technical EN only, L1=light EN compression (default), L2=medium EN compression (3-5 bullets), L3=ultra-compact EN (1-3 lines).
- Sub-process Lite Delegation Only: NEVER switch the active session model (/model). Keep e.g. opusplan intact and delegate translation/compression to a lightweight sub-process only (claude_translate_model: "haiku" via sub-process on Claude Code to preserve Prompt Cache, or set provider: "agy" in ~/.pdistill/config.json to use agy -p --model flash-lite instead of haiku; agy_translate_model: "flash-lite" with "flash" fallback on Antigravity; or configured Chinese cloud provider such as Alibaba Cloud DashScope qwen-turbo, DeepSeek, Zhipu glm-4-flash, Moonshot, Volcengine, MiniMax, SiliconFlow).
- Phase 2 Output Translation (toggleable via output_translate in ~/.pdistill/config.json):
  - When output_translate is false (default): Distill input to EN, and instruct the primary model to reply directly in the user's original input language (e.g., Thai) without pdistill post-processing the output.
  - When output_translate is true: Have the primary model respond strictly in English (EN), then use the smallest lite model to translate that English response literally into the user's conversation language (output_lang) WITHOUT summarizing or omitting any detail, code block, or path.
- Preserve every inline image attachment, [Image #n], or image file path anchored directly to its corresponding step.
- Split multi-clause instructions separated by "," or "." into numbered steps so nothing is dropped.
- Show a 1-line token-savings bar after Distilled (EN): \`⚡ pdistill [<level>] ███████░░░ -<pct>% tokens (~<raw>→<en>) • <lite_model> (cache intact)\`.
- Constraints: Do not run git commands or alter unrelated UI colors/styles unless explicitly requested.`;

  console.log("Installing prompt-distill (pdistill)...");
  for (const key of selected) {
    const t = allTargets[key];
    if (!t) {
      console.log(`[SKIP] Unknown target: ${key} (valid: ${validKeys.join(", ")})`);
      continue;
    }
    for (const dir of t.skillDirs) {
      copyDir(srcSkillDir, dir);
    }
    for (const rf of t.ruleFiles || []) {
      appendRuleOnce(rf, marker, ruleBlock);
    }
    console.log(`[OK] ${t.label} -> ${t.skillDirs.join(", ")}`);
  }
  const activeMode = isManual ? "manual (invoke via /pdistill)" : "auto (runs automatically)";
  console.log(`[OK] Central config -> ${centralConfigPath}`);
  console.log(`Done! Default level: L1 | Mode: ${activeMode}.`);
})();
