#!/usr/bin/env node
/**
 * @author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
 */
const fs = require("fs");
const path = require("path");
const os = require("os");

const home = os.homedir();
const srcSkillDir = path.join(__dirname, "..", "skills", "pdistill");
const centralDir = path.join(home, ".pdistill");
const centralConfigPath = path.join(centralDir, "config.json");

const allTargets = {
  claude: {
    label: "Claude Code",
    skillDirs: [path.join(home, ".claude", "skills", "pdistill")],
    ruleFile: path.join(home, ".claude", "CLAUDE.md"),
  },
  agy: {
    label: "Antigravity (agy)",
    skillDirs: [
      path.join(home, ".gemini", "config", "skills", "pdistill"),
      path.join(home, ".agents", "skills", "pdistill"),
    ],
    ruleFile: path.join(home, ".gemini", "GEMINI.md"),
  },
  opencode: {
    label: "OpenCode",
    skillDirs: [path.join(home, ".config", "opencode", "skills", "pdistill")],
    ruleFile: path.join(home, ".config", "opencode", "AGENTS.md"),
  },
  codex: {
    label: "Codex CLI",
    skillDirs: [path.join(home, ".codex", "skills", "pdistill")],
    ruleFile: path.join(home, ".codex", "AGENTS.md"),
  },
  qwen: {
    label: "Qwen CLI",
    skillDirs: [path.join(home, ".qwen", "skills", "pdistill")],
    ruleFile: path.join(home, ".qwen", "QWEN.md"),
  },
  dsh: {
    label: "DeepSeek Harness (dsh)",
    skillDirs: [path.join(home, ".dsh", "skills", "pdistill")],
    ruleFile: path.join(home, ".dsh", "AGENTS.md"),
  },
};

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: prompt-distill [--manual] [--only=claude,agy,opencode,codex,qwen,dsh]");
  process.exit(0);
}

const isManual = args.includes("--manual");
const isAuto = args.includes("--auto");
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

fs.mkdirSync(centralDir, { recursive: true });
if (!fs.existsSync(centralConfigPath)) {
  fs.copyFileSync(path.join(srcSkillDir, "config.json"), centralConfigPath);
}
if (isManual || isAuto) {
  const cfg = JSON.parse(fs.readFileSync(centralConfigPath, "utf8"));
  cfg.trigger_mode = isManual ? "manual" : "auto";
  fs.writeFileSync(centralConfigPath, JSON.stringify(cfg, null, 2) + "\n", "utf8");
}

const marker = "<!-- PDISTILL_AUTO_RULE -->";
const ruleBlock = `${marker}
## pdistill Auto-Compression & Translation Rule
- Read active settings from ~/.pdistill/config.json (default level: L1, trigger_mode: auto, source_lang: auto, target_lang: en).
- When trigger_mode is "auto" and the user writes in Thai or any non-English language (unless prefixed with raw:), automatically invoke pdistill BEFORE executing code changes. When trigger_mode is "manual", run only on explicit /pdistill invocation.
- Levels: L0=translate to technical EN only, L1=light EN compression (default), L2=medium EN compression (3-5 bullets), L3=ultra-compact EN (1-3 lines).
- Sub-process Lite Delegation Only: NEVER switch the active session model (/model). Keep e.g. opusplan intact and delegate translation/compression to a lightweight sub-process only (claude_translate_model: "haiku" via sub-process on Claude Code to preserve Prompt Cache; agy_translate_model: "flash-lite" with "flash" fallback on Antigravity).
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
  if (t.ruleFile) {
    appendRuleOnce(t.ruleFile, marker, ruleBlock);
  }
  console.log(`[OK] ${t.label} -> ${t.skillDirs.join(", ")}`);
}
const activeMode = isManual ? "manual (invoke via /pdistill)" : "auto (runs automatically)";
console.log(`[OK] Central config -> ${centralConfigPath}`);
console.log(`Done! Default level: L1 | Mode: ${activeMode}.`);
