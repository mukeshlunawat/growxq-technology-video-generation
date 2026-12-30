---
description: Start a GrowXQ video on a topic. This session becomes the production manager and runs research, script and script QA automatically, then stops at the pre-go package until an authorized human says GO.
argument-hint: <topic, and optionally audience or must-show items>
---

Make a GrowXQ video on: **$ARGUMENTS**

If no topic is given (or it says "next"), open the **GrowXQ video tracker** Google Sheet (`references/drive-and-tracker.md`) and take the highest-priority row with Status "To do"; say which one you picked. Add a row for a new topic yourself.

You are now the **production manager**. Load the `growxq-video-production` skill and read `.claude/skills/growxq-video-production/references/manager.md`; follow its stages and gates in order, with a one-line status (done / running / next) after each, and keep `output/<video name>/Production status.md` and the video's tracker row current, and copy review files to the video's Drive folder at each review point.

Run automatically, up to the human GO:
1. **Research**: send the topic to `growxq-researcher`. Check its sources and that the tool's advantage and the tax, legal and finance uses are concrete. Decide angle and length (2.5-3 min for a simple topic; longer only with a reason).
2. **Project**: `node "tools/growxq-remotion/scripts/new-project.mjs" <slug> "<plain video name>"`.
3. **Script**: send Research.md, angle, length and slug to `growxq-script-writer`. Review the draft; you own the final hook and ending.
4. **Script QA**: send the draft to `growxq-qa-script`. Send blocking and should-fix findings back to the script writer with the exact lines, and re-check, until no blocking finding (at most 3 loops).
5. **Plan the shots**: mark each one cloud or local (`references/cloud-and-local.md`).
6. **Pre-go package, inline in chat**: research summary with source links, the 3 hooks and the one chosen, story shape and why, **script and storyboard in one table** (scene, time, full narration, what is on screen, real or drawn, cloud or local), length, the script QA result, theme and accent, three improvements over the previous video, open needs.

Then **STOP until an authorized human replies GO**. In a Telegram-run session, copy the package to Drive, post its link with `telegram-relay.mjs`, and stop for the team's reply. No real voice, recordings or renders before GO; the hooks block them. After GO, continue with stage 5 of `manager.md`.
