#!/usr/bin/env bash
# @author SufarweeDeDev | Growth Engineer • Full-Stack Dev • SEO & SEM Specialist
set -e

REPO_URL="https://github.com/sufarwee/prompt-distill.git"
TMP_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

git clone --depth 1 "$REPO_URL" "$TMP_DIR/prompt-distill-skill" >/dev/null 2>&1

if command -v node >/dev/null 2>&1; then
  node "$TMP_DIR/prompt-distill-skill/bin/install.js" "$@"
elif command -v python3 >/dev/null 2>&1; then
  python3 "$TMP_DIR/prompt-distill-skill/src/pdistill_skill/install.py" "$@"
else
  echo "[ERROR] Requires Node.js or Python 3."
  exit 1
fi
