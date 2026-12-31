# GrowXQ video team: getting started

This is the page for a teammate who will make GrowXQ videos with Claude Code. The detailed rules are in `docs/GUIDE.md` and the rulebook in `.claude/skills/growxq-video-production/references/rules.md`.

## 1. One-time setup (about 20 minutes)
1. Ask the owner to add you to the private GitHub repo `shreyansmaloo/growxq-technology-video-generation` and to share the Google Drive folder **Technology** with you.
2. Install: Node 24 (see `.nvmrc`; 20 to 24 work), Git with Git LFS, ffmpeg (with ffprobe), Google Chrome, Python 3, Claude Code, and Google Drive for desktop.
3. Clone and set up:
   ```
   git clone https://github.com/shreyansmaloo/growxq-technology-video-generation.git
   cd growxq-technology-video-generation
   bash setup.sh          # Mac or Linux
   setup.cmd              # Windows: double-click it
   ```
   Setup installs the video engine, Whisper, HyperFrames and the sound tool, and creates the keys file `.env` from `.env.example`.
4. Voice key: open `.env` in a text editor and paste the Smallest.ai key after `SMALLEST_API_KEY=`. Get it from the owner, or create one at https://app.smallest.ai/dashboard/api-keys. Never paste a key in a chat, never commit it. (From 1 January 2027 the company account's key replaces the individual one: just replace the line.)
5. Drive: in Drive on the web, right-click **Technology** > Organize > **Add shortcut** > My Drive. Drive for desktop then syncs it, and the engine finds `Technology/Videos` by itself.
6. In Claude Code (opened in the repo folder), connect the Google Drive and Google Sheets connectors so the manager can update the tracker.
7. For team replies through Telegram, follow `docs/TELEGRAM.md` and add the relay URL and key to your local `.env`.

## 2. Making a video
1. Add the topic as a new row in the **GrowXQ video tracker** sheet (in Technology): Status "To do", a Priority.
2. In Claude Code, type `/video <topic>` (or `/video next` to take the top "To do" row).
3. Claude researches, writes and checks the script, then posts the **pre-go package** in chat and stops. Read it. Reply **GO** to go ahead (or "GO, but ..." with changes), or send your changes.
4. Claude makes the voice, the recordings and the scenes, and shows a **still of every scene**. Approve them or send notes.
5. Claude renders the film in **parts** and puts them in Drive, `Technology/Videos/<video name>/Parts/`. Watch them; send notes by part and timestamp, or reply **GO** to join them.
6. Claude delivers the final film, SRT, thumbnail and `Packaging.md` (titles, SEO description, tags) to the video's Drive folder and marks the tracker row "Delivered". Nothing is published: you upload to YouTube yourself.

Only a message you type yourself counts as GO: just "GO", or a message that starts with "GO". "cancel GO" takes back an unused GO.

For team Telegram mode, start the video with `node scripts/telegram-session.mjs "topic"` from `tools/growxq-remotion`. The bot posts each review request to the team group and opted-in private chats. Any current group member can reply to the request; the local runner resumes that video session. See `docs/TELEGRAM.md`. Keep the runner and computer online.

## 3. Good to know
- Status lines: Claude says what is done, running and next before every long step. The tracker shows every video's stage at a glance.
- Signed-in apps and desktop apps (Tally, Excel, the Claude desktop app) are recorded on your own machine; everything else can run in a Claude Code cloud session. See `cloud-and-local.md`.
- Keep the Mac awake for long runs (`caffeinate -dimsu` in a terminal). To follow along from your phone: `claude remote-control --name "GrowXQ"`.
- Do not edit the rules or skills yourself. Send new rules or feedback to the owner, who has them added and pushes the update. Pull the latest with `git pull` before starting a video.

## 4. When something goes wrong
| Problem | What to do |
|---|---|
| "SMALLEST_API_KEY is empty" | Paste the key into `.env` (step 4). |
| A step is blocked "needs the owner's GO" | Reply GO if you approve; Claude cannot get around it. |
| "Google Drive folder Technology/Videos was not found" | Do step 5, wait for Drive to sync, or set `GROWXQ_DRIVE` in `.env`. |
| Setup fails on Windows | Send the owner the last 20 lines of the setup window. |
| `git push` refused | Only the owner pushes. Send your change or feedback to the owner. |
