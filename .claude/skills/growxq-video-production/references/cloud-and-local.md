# Cloud first, local only when needed (owner, 2026-12-28)

Prefer **Claude Code on the web (cloud sessions)** for everything that can run there. Use the **owner's local machine** only for what must be recorded there, then hand the files to the cloud session.

## What runs where
| Work | Where | Why |
|---|---|---|
| Research, hooks, script, storyboard, pre-go package | Cloud | needs only the web and the repo |
| Voice generation (Smallest.ai `reva`) | Cloud | needs `SMALLEST_API_KEY` set in the cloud environment's variables (never in the repo) |
| Scene building, stills, part renders, assembly, sound mix, SRT | Cloud | Remotion renders headless; needs Node and ffmpeg (`bash setup.sh` as the environment's setup script) |
| QA team (script, visual, audio, sync, lead) | Cloud | works on the rendered files |
| Browser takes on public pages or private test copies with made-up data | Cloud | own headless Chrome via Playwright or CDP; no one's login |
| Browser takes in the owner's signed-in accounts (claude.ai, Google, Microsoft) | **Local** | the login lives on the owner's machine; never sign in for them |
| Desktop apps (Tally, Excel, Claude desktop, Cowork) | **Local** | needs the app and its screen; `rec-tools.ps1` on Windows |
| Final listen, publishing | Owner | Claude cannot hear; nothing is published without the owner's OK |

Mark every storyboard shot "cloud" or "local" in the pre-go table, so the owner knows in advance what will need their machine.

## Cloud environment setup (once, by the owner)
- Environment variables: `SMALLEST_API_KEY` (and `SARVAM_API_KEY` if used). `scripts/env.mjs` reads them from the environment before looking for `~/.growxq/.env`.
- Setup script: `bash setup.sh --cloud` (installs ffmpeg if missing, the Remotion kit and the sound tool; skips Windows-only parts).
- Network access must allow npm, Google Fonts, `api.smallest.ai`, and the sites to be researched or recorded.
- Hooks in `.claude/settings.json` run in cloud sessions too: the GO gate and git guard apply there.

## Hand-over: local take -> cloud session
The repo is public, so takes and voice files are never committed. Move them through the private channel below.

**Channel: the shared Google Drive folder Technology** (`drive-and-tracker.md`). A local session saves the baked takes in `Technology/Videos/<video name>/Takes/` (Drive for desktop, or the Drive connector); the cloud session downloads them into `public-<slug>/footage/`.

Whatever the channel, a hand-over always includes: the baked takes and their `.cursor.json` files for `public-<slug>/footage/`, a `manifest.json` with each file's name, size and SHA-256, and the recorder's beat list. The cloud session checks every SHA-256 before using a file.

## Deliverables back to the owner
Final mp4, SRT, thumbnail, Packaging.md and QA report go to `Technology/Videos/<video name>/` in Drive (`scripts/sync-drive.mjs <slug>` where Drive for desktop runs; the Drive connector in a cloud session). Check size after upload, and replace files in place.

## Claude desktop app takes (2026-12-28)
Computer use cannot click or type in the Claude desktop app (tier "read", no workaround allowed). For Claude-desktop-only features the owner performs the clicks while Claude runs the recorder; everything else (other desktop apps at full tier, browser takes) Claude drives itself.
