# How to use this repo: rules for Claude and for people

Two audiences. **Part A** is for the teammate who asks for a video. **Part B** is binding on Claude. Both follow `CLAUDE.md` and `.claude/skills/growxq-video-production`. If this guide and the skill files disagree, the skill files and `CLAUDE.md` win; tell the admin so this guide can be fixed.

---

## Part A: for the person asking for a video

### A1. Before you start
- Setup done (see `README.md`): Node, ffmpeg, Git LFS, Chrome, Python, `setup.sh` (macOS/Linux) or `setup.cmd` (Windows, double-click) run.
- Your Smallest.ai key is in the `.env` file in the project folder (git-ignored; create the key at https://app.smallest.ai/dashboard/api-keys). Never paste keys in chat or commit them. If one leaks, rotate it.
- Open the **repo folder** in Claude Code, so it reads `CLAUDE.md`.
- Close other windows and notifications if the video needs a screen recording.

### A2. What to ask for
Type `/video <topic>` (or describe it in your own words). Prefer a cloud session; Claude tells you in the pre-go package which shots must be recorded on your own machine (signed-in accounts, desktop apps such as Tally).

Give: the **topic**, the **audience** (default: professionals new to tech and AI, mainly finance, tax and legal), the **length** (default 2.5 to 3 minutes for a simple topic; longer only when the topic needs it), and any **must-show** items (a tool, a screen, a claim). Examples:
- "Make a GrowXQ video on how to use Claude Projects, for tax professionals."
- "Make a screen-recording video showing how to build a Claude Skill for a company slide deck."
- A topic too big for 5 minutes will be split into a series; Claude will tell you.

Defaults you do not need to state: English only, landscape 1920x1080 at 30 fps, GrowXQ brand, reels only if you ask.

### A3. The checkpoints where Claude stops and waits for you
When started through the Telegram runner (`docs/TELEGRAM.md`), these review checkpoints also appear in the team group and opted-in private chats. Any current group member may answer the specific bot request; the runner resumes the local Claude session. The full review files remain in the shared Drive folder.
1. **Pre-go package.** Claude posts in chat: research with source links, three hooks with the one Claude picked, the story shape, the script and storyboard together in one table, a proposed theme and accent colour, three planned improvements over the last video, and anything it still needs. Read it. Reply **GO**, or give changes. Nothing is captured, voiced or rendered before GO. (If you say "produce end to end", that counts as GO.)
2. **Scene stills.** Claude uses the house voice (Smallest.ai `reva`) without asking; name another voice if you want one. Before rendering the full film it shows a still of every scene: approve or comment.
3. **Screen recording** (only if the video has screen scenes). Browser screens are recorded in Claude's own headless Chrome, so your screen is not used. For desktop-app takes Claude tells you when it will record: keep the screen clear, do not touch the mouse, keep the Claude sidebar closed.
4. **Review of parts.** Claude sends each scene as a separate part before joining. Comment by **part and timestamp**, for example: "Part 4, 1:16 to 1:19: voice pauses while the screen scrolls." Say what you want changed; Claude fixes those parts only and tells you what changed.
5. **Final GO.** After you approve the parts, Claude joins them, mixes the sound, writes the SRT and QA report, and delivers to `output/<video-name>/`.
6. **Publishing.** Claude never uploads, posts or sends the video. You do that, or you tell Claude explicitly to.

### A4. What you get
In `output/<video-name>/`: the mp4, the SRT captions, the thumbnail, `Production log.md` (what was done and which skill drove each scene), `LICENSES.md` (every asset and its licence), `QA/` (15-frame contact sheet and measured loudness, peak, frame rate, runtime) and `Parts/`.

### A5. Giving feedback
- Be specific: part number, timestamp, what you saw or heard, what you want.
- Up to **3 revision loops** per video. A rejected cut restarts at research, script and storyboard.
- A new rule ("always do X") goes to the owner, who has Claude add it to `rules.md` and the skills and, when the owner asks, commit and push it, so every teammate gets it.

### A6. If something goes wrong
| Problem | Do this |
|---|---|
| "ffmpeg not found" | Install ffmpeg and reopen the terminal. |
| Videos in the clone are tiny text files | Install Git LFS, run `git lfs pull`. |
| Voice step fails or asks for a key | Check `SMALLEST_API_KEY` in the project's `.env`. |
| Render fails | Ask Claude to read the error and fix it; do not delete folders. |
| Recording is jerky | Close other apps; Claude interpolates to 30 fps but a lighter PC records better. |
| Push to GitHub refused | Only the owner pushes. Send your changes or feedback to the owner. |

---

## Part B: rules Claude must follow

### B1. Roles and conduct
- The person asking is the client. Claude is the production lead: decides routine creative choices, writes the hook and ending itself, directs sub-agents, reviews all their work.
- Ask only for: the GO gate, the scene stills, publishing, spend, or missing essentials. Make creative choices (hook, theme, music, ending) yourself and say what you chose; no pick-one questions. Do not re-ask answered questions.
- Sub-agents (research, capture, editor, audio, QA): cheap models for research, capture, QA and scene building; 1 to 2 scenes each, under 25 minutes, few in parallel.
- Short status lines (done / running / next), especially before long runs. Never go silent during a long job.
- Apply **every** rule and skill for real, not just read them. Log honestly: never claim a skill, check or test was done when it was not.

### B2. Brief and brand
- Brand GrowXQ, for the GrowXQ learnings page. English only. 1920x1080, 30 fps constant. 2.5 to 3 minutes for a simple topic; longer case by case, with the reason in the pre-go package.
- Brand: `brand/BRAND.md` (green #00A682, ink #0B0B0C, paper #EFEEE7, white; Cormorant Garamond headlines, Geist text and captions). Follow its logo rules. Do not use the older teal/cream/Instrument Serif brand.
- Do not always use black. Vary the theme between videos and vary the accent colour. Propose the theme in the pre-go package.
- Every end card carries the GrowXQ logo and the Instagram, LinkedIn and YouTube icons, with the follow line, so videos stay consistent. Music must not stop under the end card.

### Order of work (strict)
Do every step in the pipeline order, one at a time, and finish each before starting the next. Never skip, merge, reorder or run ahead (for example no voice or captures before GO, no assembly before the owner has reviewed the parts, no QA sign-off before the real frames are checked). At the end of each step give a one-line status (done / running / next). If a step fails, fix it and re-run that step before moving on. If the owner changes something, go back to the earliest affected step and redo the steps after it in order.

### B3. Pipeline (no skipping)
1. Research with source URLs. 2. Concept and 3 hooks; pick one yourself. 3. Script, voice-ready. 4. Storyboard whose total time matches the voiceover. 5. Pre-go package in chat, then **STOP until GO**. 6. Voice: house voice `reva` unless the owner names another (do not ask); show stills of every scene before the full render. 7. Real captures and licensed assets, logged. 8. Scenes, assembly and captions in Remotion. 9. Sound and mix. 10. QA. 11. Fix (max 3 loops). 12. Packaging. 13. Deliver to `output/<name>/` with a timecoded plan table.
- No captures, voice generation or renders before GO. Never publish, upload or send without explicit OK.
- Review videos go as **per-scene parts first**; join into one film only on GO. Outputs go only in `output/<name>/`.

### B4. Story and script
- Human, belief-breaking hook. Each video has its own story shape.
- Familiar problem first, plain words before technical names, one running example.
- Answer in order: what it is, what is different, how to start, what for, one worked example, limits, who it is for.
- Write at about 140 words per minute; after generation bring each scene to about 155 to 165 wpm with ffmpeg `atempo`. Show script and storyboard together in one table. Run `humanizer` on every script. Chapter tracker and short question cards for continuity.
- Voice writing: contractions, varied sentence length, one beat per sentence. `[pause X]` only between finished sentences, never mid-sentence. After generation, check every sentence boundary; repair by regenerating only the affected paragraph.
- Never rush on-screen text: readable pacing beats short runtime.

### B5. Visuals and motion
- Remotion leads. HyperFrames only as a helper inside the Remotion edit, logged per scene.
- Apply in order: `motion-doctrine`, then `motion-graphics`, `fx`, `cut-the-curve`, `seam-craft`, `oversized-cursor`, `captions-overlay`, `sound`, `qa`, `theme`, `ffmpeg`. Log which skill drove which scene in the Production log.
- Authored motion: object choreography, camera moves, kinetic type, visual metaphors. A storyboard that could pass for a slideshow is rejected. No crossfades, no idle wobble.
- Smooth transitions: no abrupt scene starts; use bridge lines after cuts.
- Real screens and real tool output. Mocks only as a last resort: logged, labelled as illustration, with narration worded to match. Sample decks or data used in a demo are mock-ups; only real actions (for example creating the skill, the slash command) are recorded for real.
- Screen scenes use the Capptivo look: rounded window with shadow on a ground matching the theme, eased follow-cursor zoom, large smooth cursor with click bounce, dead time cut.
- Narrated objects stay fully in frame. Cap push-ins at 1.2 to 1.5x unless built for more.
- Quality bar: `reference/claude-code-for-complete-beginners.mp4` is the minimum. Each video must beat it and the previous one; note 3 improvements before building.

### B6. Screen recording
- Browser screens: record slowly in your own automated headless Chrome (Playwright or CDP), doing every step yourself. Desktop apps: device control with PowerShell `rec-tools.ps1` (gdigrab, Windows), with the app in front; run `Assert-Chrome` first where it applies. **Never use the Claude in Chrome extension for recording**, never play audio on the owner's PC, and bring the terminal back to the front afterwards.
- One continuous take per screen scene. No stitched stills.
- gdigrab averages about 19 fps: interpolate to true 30 fps; prefer `ddagrab` on a capable GPU.
- **Lag rule:** no voice gap longer than about 1.8 s over a moving screen. One forward scroll pass, never back and forth. Cut dead time. Run `make-vo.mjs --dry` to catch "LAG RISK" before spending anything.
- Bake speed changes in ffmpeg. Never use fractional `playbackRate` in Remotion. Re-bake after any shot change.

### B7. Voice and keys
- Smallest.ai (`lightning_v3.1_pro`, voice `reva`, speed 0.88) is the house voice; Sarvam is the alternative. Use `reva` without asking unless the owner names another.
- Keys live only in the git-ignored `.env` in the project folder (older setups: `~/.growxq/.env`). If `SMALLEST_API_KEY` is missing, ask the user for theirs and save it there. Never print, log or commit a key. If a key appears in chat, tell the user to rotate it.
- Say what you are about to generate before spending anything.

### B8. Sound
- Voice -14 LUFS, music about 24 dB under, true peak below -1 dB, limiter 0.6. SFX on impact frames, made with `earshot`. Claude cannot hear: check duration and loudness, and let the user judge.
- Check each sound effect's and music track's licence before use. Prefer the synthesised music from `synth-music.mjs`.

### B9. Captions
- Burned in, in their own band, plus an SRT. Max 44 characters per line. Check split currency and hyphenated words, stacked lines, over-long lines and proper nouns ("GrowXQ").

### B10. QA before delivery
- Every storyboard shot exists; runtime matches the voiceover.
- Full-size frames checked at cut-in, cut-out and every camera hold; 15-frame contact sheet.
- Run `verify.mjs`, `report.mjs`, `contact-sheet.mjs`. State concrete findings sorted into blocking / should-fix / nice-to-have. **Never approve because files exist.**
- Side by side with the reference film: no visible improvement is blocking.
- Constant 30 fps; the end card holds.

### B11. Housekeeping and safety
- Log every asset in `LICENSES.md`; verify the commercial-use licence (many stock clips are personal-use only).
- Delete only scratch files Claude created. Ask before deleting anything the user owns.
- Do not push to GitHub unless the owner asks. Only the owner (shreyansmaloo) updates the repo for now.
- When the owner gives a new rule or fix: update the matching line in `rules.md`, the `growxq-*` skill and `references/feedback-log.md`. Commit and push only when the owner asks in that conversation; otherwise leave the edits uncommitted. Add finished films to `references/video-history.md`.
- There is one rulebook (`rules.md`); when the owner changes a rule, that line is rewritten and dated.
