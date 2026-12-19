# task.md — sudd Roadmap & Backlog

Last updated: 2026-12-19 (Evening)

## Completed (2026-12-19 — 5 Efficiency Upgrades)
- [x] **1. Anti-drift `OUTPUT_LEVEL_DIRECTIVES` (`L2`/`L3`)** in `skills/sudd/scripts/distill.py` — forbids greetings, sign-offs, hedging, and question recaps while keeping `L1` friendly and preserving security warnings, breaking changes, and edge cases.
- [x] **2. English / ASCII output directive in `prompt_hook.py`** — injects constant `additionalContext` (cache-safe) only when `output_level` is `L2`/`L3` and `en_output_directive` is enabled (default `true`).
- [x] **3. Dev-workflow sub-commands in `distill.py` (no `SKILL.md` bloat)** — `--commit` (1-line conventional commit), `--review` (1-line-per-finding), `--compress <file>` (dry-run by default with unified diff + safety check + `.bak-sudd` backup on `--apply`).
- [x] **4. Smart Skip / Cost-Guard + Opt-in Latin detection** — added `min_chars` (default `0`), `en_output_directive` (default `true`), `latin_detect` (default `false`), CLI toggles (`--min-chars`, `--en-output`, `--latin-detect`), and config screen display.
- [x] **5. Safe read-only Zero-Token `word-trigger` chores** — added allowlisted `_git_status`, `_git_log`, `_git_branch` using `shell=False` and specific trigger phrases to avoid false blocking.
- [x] Technical README created (`README.tech.md`), plus `project.md` and `HANDOFF.md` updated.

## Completed (2026-12-19 Evening — Full `sudd` Rename, External Keys, Quota Alerts & Website)
- [x] Full rename `prompt-distill` / `pdistill` → `sudd-skill` / `sudd` across directories (`skills/sudd/`, `src/sudd_skill/`), central dir (`~/.sudd/` with safe auto-migration from `~/.pdistill/`), rule markers (`<!-- SUDD_AUTO_RULE -->`), `stale_paths` cleanup, `pyproject.toml`, `package.json`, `install.sh`/`.ps1`, plugins, hooks, CI, bench, tests, website, and all 14 `README*.md`.
- [x] Zipped legacy `docs/` site to `legacy-website-docs-backup.zip` (`docs/` retained while `pages.yml` still copies `docs/assets/shots` & `install-npx.*`).
- [x] Fixed `--statusline on` and `--hook on` in `distill.py` to overwrite stale `skills/pdistill/...` paths in `settings.json`, and highlighted `sudd` in bold bright yellow (`\033[1;93m`, respects `NO_COLOR`).
- [x] Added first-class `openrouter` provider preset (`OPENROUTER_API_KEY`, `openrouter_translate_model`) in `distill.py` and `skills/sudd/config.json`.
- [x] Added `[QUOTA]` (HTTP 429 / `RESOURCE_EXHAUSTED`), `[AUTH]` (401/403), and `[MODEL]` (404) warnings in `distill.py`, surfaced as non-blocking `⚠️ sudd:` `systemMessage` in `prompt_hook.py`.
- [x] Upgraded `web-suddskill/`:
  - [x] 5-stage symmetric `sudd-workflow.svg` (`INPUT` → `sudd core L0–L3` → `primary LLM` → `output level L0–L3` → `FINAL REPLY`, `L1 [default]` yellow, symmetric `extra: external lite` / `extra: output_translate`).
  - [x] Updated `sudd-claude-examples.svg` (`INPUT`, `sudd (compresses)`, `OUTPUT` / `L0–L3 (default L1)`, generic smallest-model names) and `sudd-works-with.svg`.
  - [x] Hero `#scene` non-overlapping `INPUT`/`OUTPUT` badges, Thai `#distill` example (`Reply in Thai`), EN `#distill` reply-language line, 3-line Thai `#levels` example, full-width `.extbar` callout bar below workflow SVG.
  - [x] New EN & TH guide pages `external-keys.html` / `th/external-keys.html` (Claude Code + Gemini, Claude Code + OpenRouter, agy & OpenCode + OpenRouter) + updated `sitemap.xml` (fixed `impeccable` kicker finding).
- [x] Unit & integration tests verified: **53/53 passing** (`python3 -m unittest discover -s tests -v`).

## Pending / Next
- [ ] Re-run `node /Users/sufarwee/sudd-skill/bin/install.js --installed-only --yes` locally to sync yellow `sudd` status bar, OpenRouter preset, and HTTP 429 warnings into `~/.claude` / `~/.gemini` / etc.
- [ ] Create `benchmark.html` / `th/benchmark.html` (initial results from `bench/thai-output/RESULTS.md` + GitHub Issue / Email submission form).
- [ ] Create `report.html` / `th/report.html` (bug/issue reporting via GitHub Issue template + `mailto:sufarwee@gmail.com` fallback) and link in nav/footer + `sitemap.xml`.
- [ ] Smoke-test live `GEMINI_API_KEY` and `OPENROUTER_API_KEY` calls with `distill.py`, plus `--commit`, `--review`, `--compress`.
- [ ] Complete L2/L3 and `opusplan` benchmarks in `bench/thai-output/`.
- [ ] Rollout: rename GitHub repo `prompt-distill` → `sudd-skill`, update git remote & push `main`, verify GitHub Pages, `npm publish` (`sudd-skill`) + deprecate `prompt-distill-skill`, update PyPI Trusted Publisher + release tag.
- [ ] Optional: move `docs/assets/shots` & `docs/assets/install-npx.*` into `web-suddskill/assets/` and update `.github/workflows/pages.yml` before removing `docs/`.
- [ ] Future monetization idea (if pursued): Open-Core — keep `sudd-skill` free/open-source; consider hosted hotkey menu-bar app / Chrome extension + lightweight 1-tool remote MCP for chat apps (100 free calls / first 1,000 founding users, then 100 THB / $5).
