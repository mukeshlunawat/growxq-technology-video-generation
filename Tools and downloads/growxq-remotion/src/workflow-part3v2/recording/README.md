# Workflow Automation Part 3 (v2): how the screen footage was made

These scripts made the real screen recordings for Part 3. They ran on a Linux cloud machine, so paths start with /home/user/p3; change them for your machine.

1. `start-n8n.sh`: starts a private test n8n (2.49, Node 24) on 127.0.0.1:5678. A Mailpit test inbox ran beside it (SMTP 127.0.0.1:1025, web 127.0.0.1:8025).
2. `make_wf2.py`: builds the "Invoice reminders" workflow (12 nodes: Every day, Read invoices, Days to due, then Reminder N? > Email reminder N > Record reminder N for 3 days before, due today and 7 days late). Import it with the n8n public API (`POST /api/v1/workflows`, header X-N8N-API-KEY from your own test instance).
3. `reset2.py`: refills the "Invoice tracker" data table with 5 made-up invoices, dated from today so each reminder fires once, clears the test inbox and past runs.
4. `take.mjs` (main 5:40 take), `take-mini.mjs` (overview + tracker), `take-c.mjs` (the three condition panels): Playwright + Remotion's headless Chrome with a CDP screencast. Every email address on screen is blurred by an injected script. Each writes frames, `frames.json`, `take.cursor.json` and `take.marks.json`; turn frames into `take.mp4` with an ffmpeg concat list (per-frame durations from `frames.json`, then `fps=30`).
5. `synth-p3.mjs`: this video's own music track (copy of `scripts/synth-music.mjs`: seed 98731, 118 BPM, D major chords, new arpeggio).

The Remotion scene code is one folder up (`scenes.tsx`, `gen_shots.py` builds `shots.json` from the voice timing). Footage goes in `public-workflow-part3v2/footage/` (take.mp4, takeb.mp4, takec.mp4 with their cursor files; not committed).
