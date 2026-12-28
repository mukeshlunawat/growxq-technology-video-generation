#!/usr/bin/env bash
# One-time setup after cloning, for macOS and Linux. Run from the repo root:  bash setup.sh
# (Windows: double-click setup.cmd.) Screen recording with rec-tools.ps1 needs Windows; the headless-Chrome recording route works anywhere.
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"

cloud=0; [ "${1:-}" = "--cloud" ] && cloud=1   # cloud session: install ffmpeg if missing, no keys file (keys are environment variables there)
if [ "$cloud" = 1 ] && ! command -v ffmpeg >/dev/null 2>&1 && command -v apt-get >/dev/null 2>&1; then
  echo "Installing ffmpeg for the cloud session"
  sudo=""; [ "$(id -u)" -ne 0 ] && command -v sudo >/dev/null 2>&1 && sudo="sudo"
  $sudo apt-get update -qq && $sudo apt-get install -y -qq ffmpeg
fi

echo "1/5 Checking tools (node 20+, ffmpeg, git-lfs)"
# Without Apple's Command Line Tools, macOS still has git, make and python3 stubs that only fail when run.
if [ "$(uname -s)" = Darwin ] && ! xcode-select -p >/dev/null 2>&1; then
  echo "ERROR: Apple Command Line Tools are missing (git, make and python3 need them)."
  echo "Run: xcode-select --install   Click Install, wait for it to finish, then re-run: bash setup.sh"
  exit 1
fi
for t in node npm ffmpeg ffprobe git git-lfs; do
  command -v "$t" >/dev/null 2>&1 || echo "WARNING: missing $t. Install it (macOS: brew install ${t/ffprobe/ffmpeg}), then re-run."
done
if command -v node >/dev/null 2>&1; then
  major="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$major" -ge 20 ] || echo "WARNING: Node $major found; Node 20+ is needed."
fi
if ! git -C "$root" rev-parse --git-dir >/dev/null 2>&1; then
  echo "WARNING: this folder is not a git clone (ZIP download?), so large files cannot be pulled. Clone the repo to get them."
elif command -v git-lfs >/dev/null 2>&1; then git lfs install >/dev/null; git -C "$root" lfs pull; fi

echo "2/5 Installing the Remotion kit"
(cd "$root/tools/growxq-remotion" && npm install && node scripts/install-whisper.mjs)

echo "3/5 Installing video-shotcraft template packages"
sc="$root/.claude/skills/video-shotcraft/template"
if [ -f "$sc/package.json" ]; then (cd "$sc" && npm install); fi

echo "4/5 Installing HyperFrames (telemetry off) and earshot sound-effect maker"
export HYPERFRAMES_NO_TELEMETRY=1
hf="$root/tools/hyperframes"
mkdir -p "$hf"
(cd "$hf" && { [ -f package.json ] || npm init -y >/dev/null; } && npm install --save-exact hyperframes@0.10.23)
es="$root/tools/earshot"
if [ ! -f "$es/pyproject.toml" ]; then
  # the folder already holds a tracked file, so clone elsewhere and copy the tool in
  tmp="$(mktemp -d)"
  git clone -q https://github.com/Leonxlnx/earshot "$tmp"
  git -C "$tmp" -c advice.detachedHead=false checkout -q 7a7f7c5
  mkdir -p "$es"
  (cd "$tmp" && find . -mindepth 1 -maxdepth 1 ! -name .git -exec cp -R {} "$es/" \;)
  rm -rf "$tmp"
fi
py=""   # earshot needs Python 3.10+; macOS ships 3.9
for c in python3 python3.14 python3.13 python3.12 python3.11 python3.10 python; do
  if "$c" -c 'import sys; sys.exit(sys.version_info < (3, 10))' >/dev/null 2>&1; then py="$c"; break; fi
done
if [ -n "$py" ]; then "$py" -m venv --clear "$es/.venv" && "$es/.venv/bin/pip" install -q "$es"
else echo "WARNING: Python 3.10+ missing: earshot skipped (the kit already ships 5 ready sound effects)."; fi

echo "5/5 API keys"
env_file="$root/.env"   # git-ignored; never committed
if [ "$cloud" = 1 ]; then
  echo "Cloud session: set SMALLEST_API_KEY (and SARVAM_API_KEY) in the environment's variables, not in a file."
elif [ -f "$env_file" ]; then
  echo "Keys file already exists: $env_file"
elif [ -f "$HOME/.growxq/.env" ]; then
  echo "Using the older keys file in your home folder (~/.growxq). Move it to $env_file whenever you like."
else
  cp "$root/.env.example" "$env_file"
  chmod 600 "$env_file"
  echo "Created $env_file. Open it (open -e .env) and paste your SMALLEST_API_KEY after the = sign. Never commit it or paste it in chat."
fi
git -C "$root" check-ignore -q .env || echo "WARNING: .env is not git-ignored. Do not commit until .gitignore covers it."
echo "Done. Open this folder in Claude Code and ask for a video."
