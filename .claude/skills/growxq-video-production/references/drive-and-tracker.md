# Google Drive output and the video tracker

## Where files live
| What | Where | Why |
|---|---|---|
| Working files while a video is made (voice parts, takes, renders, scene code) | Local: `tools/growxq-remotion/src/<slug>/`, `public-<slug>/`, `output/<video name>/` | Renders and ffmpeg need fast local disk; nothing here is committed |
| Everything the owner reviews or keeps (Research.md, Pre-go, script table, stills, `Parts/`, final mp4, SRT, thumbnail, Packaging.md, Production log, `LICENSES.md`, `QA/`) | Google Drive: **Technology/Videos/<video name>/** | One shared place for the team; Drive keeps old versions when a file is replaced in place |
| Takes recorded on a local machine for a cloud session | Drive: **Technology/Videos/<video name>/Takes/** | The hand-over channel between local and cloud sessions |
| Earlier films' logs, SRTs, QA and the old owner rule files | Drive: **Technology/Archive/** | Out of the repo; lessons are kept in `video-history.md` and `lessons.md` |
| Tracker | Google Sheet **GrowXQ video tracker** in Technology | One row per video, its stage and what it waits on |

Drive IDs (owner's Technology folder, shared with the production account):
- Technology: `1w17VL00HmRakFnphFTyZKsI5pzOjjEXQ`
- Technology/Videos: `1r4UCRhJxr9VBi0_2gSO_-t-Sxuz2Z6i-`
- Technology/Archive: `1HfGRapnS0J_sVzCp1utRfq2K7stgqcqW`
- GrowXQ video tracker (Google Sheet): `1C6XUR4UGgrlCJQWP58saaqbNrvUl55NDT6gDC1143Gs`

## Copying to Drive
- **Machine with Google Drive for desktop** (the owner's Mac or PC): once, in Drive on the web, right-click **Technology** > Organize > **Add shortcut** > My Drive. It then syncs to `My Drive/Technology`, and `node scripts/sync-drive.mjs <slug>` (run in `tools/growxq-remotion`) copies new and changed files from `output/<video name>/` to `Technology/Videos/<video name>/`. It never deletes in Drive. Use `--dry` to preview. If the folder is somewhere unusual, set `GROWXQ_DRIVE` in the keys file.
- **Cloud session** (no Drive for desktop): upload with the Google Drive connector into the video's folder under Videos (create it with the video's plain name if missing). Text files and stills upload directly; for a large mp4 keep it for the local session to sync, or split it as `cloud-and-local.md` describes.
- Copy at every review point: after the pre-go package (Research.md, Pre-go), after stills, after parts, and at delivery. Replace files in place; never make "v2 copy" files.
- Uploading into this Drive folder is part of production, not publishing. Publishing (YouTube, social, sending to anyone) still needs the owner's explicit OK.

## The tracker sheet
Tab **Videos**, one row per video, columns:
`ID | Topic | Priority | Status | Slug | Video name | Next action / notes | Waiting on | Length | Drive folder | Final video | Chosen title | Started | Last updated | Delivered | Owner notes`

- **Status** is a drop-down; the stages and who acts are on the **Stages** tab: To do > Research > Script > Script QA > Pre-go: waiting for GO > Voice > Recording > Scenes and stills > Stills: waiting for approval > Parts and QA > Parts: waiting for review > Assembly and final QA > Packaging > Delivered (or On hold / Dropped). "waiting" rows turn amber.
- The manager updates the row automatically at every status change (table in `manager.md`): `scripts/track.mjs` records it and posts it straight to the sheet through the **GrowXQ automation web app** (`integrations/telegram/Code.gs`; `GROWXQ_AUTOMATION_URL` and `GROWXQ_AUTOMATION_TOKEN` in the keys file). It works in local and cloud sessions and needs no connector. If the web app is not set up or refuses, the change stays pending: the manager updates the row with the Sheets connector and runs `track.mjs <slug> --synced`, and a Stop hook will not let a session end with a row behind. `node scripts/track.mjs --list` shows every video's last status.
- Web app setup (admin, once): follow `docs/TELEGRAM.md`. The same standalone web app handles tracker updates and Telegram replies. After changing its code in the repo, paste it into the Apps Script project and Deploy > Manage deployments > Edit > New version, so the URL stays the same.
- **New topics:** the owner adds a row with Status "To do" and a Priority (High / Medium / Low). `/video` with no topic, or "next video", takes the highest-priority To do row (oldest first on a tie).
- Find the row by ID or Slug, never by row number; append new rows after the last one.

## Later: automatic pickup (not switched on yet)
The plan is a scheduled Claude Code task (cloud scheduled task or `/loop`) that, on each run:
1. reads the tracker and takes the first row that is "To do", or one whose stage has passed its gate;
2. runs only the next stage for that row (manager stages and gates unchanged: it still stops at every "waiting" status and never voices, records or renders without the owner's GO);
3. updates the row and the Drive folder, then ends.
Before switching it on: the cloud environment needs the voice key as an environment variable, the Drive and Sheets connectors, and the owner's OK on spend per run. Until then, run each video by hand with `/video`.
