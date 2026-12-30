# What has been made (and what each one taught)

Source for each lives in `tools/growxq-remotion/src/<name>`, logs in `output/<name>`. Paths inside the examples are the original author's machine; read them as patterns, not runnable code (the reusable engine is in `tools/growxq-remotion/`).

| # | Film | Date | Length | Story shape | Status | Key lessons |
|---|---|---|---|---|---|---|
| 0 | Claude Code for Complete Beginners (Hermes pipeline) | 2026-12-01 | about 7 min | one-camera desk world, chapter dots | **Reference film, the minimum bar** (kept at `reference/`, not in this repo) | framing rule, caption splitting, push-ins, audience order |
| 1 | What is a skill? ("Stop retyping your instructions") `skill-video` | 2026-12-08 | 1:04 | repeated-instruction pile collapses into a folder | cut 1 delivered | Sarvam voice (bulbul:v4-flash, aparna_en_edtech), scene-per-file VO, drawn illustrations labelled, real screenshots still to add |
| 2 | GrowXQ launch film, narrated `launch-video` | 2026-12-08 | 1:16 | hook, big firms, reveal, 4 benefits, offer, end card | "good, not bad" | real public-page captures with names blurred; verify offer claims; Smallest voice reva |
| 3 | "Green Line" one-line drawn concept `line-film` (not in repo) | 2026-12-08 | | | **rejected**: the owner wanted a SaaS product launch video | ask what kind of film before building |
| 4 | GrowXQ SaaS launch film (v2) `saas-film` | 2026-12-08 | 1:55 | owner's script, music only, light green flowing ground, glossy white 3D panels, typed prompt, big cursor clicks, forward push | **approved by the team** ("The video is good. Team appreciated!") | work from the owner's references, 15 s sample first, forward Z push, owner's animated logo, product screens are illustrations: check claims before publishing |
| 5 | Claude in Chrome: your assistant inside the browser `chrome-video` | 2026-12-09/10 | 3:07 | hook: a normal chatbot can't log in; real recordings of install, side panel, a tax-form job; limits; end card with social glyphs | delivered, team liked it; planned to become the base template | real recordings with staged-click disclosures; review-1 changes; parts workflow; S5 zoom in/out between clips still open |
| 6 | What are Claude Skills `skills-video` | 2026-12-11 | 2:15 | repeat problem, what a skill is, Claude picks the right one, make one (one continuous take), use next month, examples, cautions, end card | delivered; part 4 re-recorded after "looks like screenshots" | one-take recording rule, Capptivo look, device control |
| 7 | Claude Skills: company PPT `ppt-video` | 2026-12-12/14 | 2:57 (was 3:22) | hook: same request Monday and Thursday gives different-looking decks; real skill creation and `/` call; drawn example decks | revision 1 done 2026-12-14; part 5 gap and pace open | smoothness measurement, honest logs, lag rule, end card socials, ink theme with paper cards |
| 8 | Workflow Automation Part 1 | 2026-12-18 | 2:00 | one task, two ways | delivered | tool-neutral series ("say AI"), light paper theme |
| 9 | Workflow Automation Part 2 | 2026-12-18 | 1:38 | first workflow in n8n | delivered | reva about 165 wpm |
| 10 | 29 short learning videos (v01-v29), voiced | 2026-12-21 | about 1:15-1:30 each | silent originals given reva voice, scenes stretched to fit | delivered to the team; not for YouTube | per-part stretch factors logged |
| 11 | Claude computer use (v2) | 2026-12-22 | 2:41 | Excel pivot demo, real settings recording on the owner's PC | delivered | re-render part N+1 when scene N changes; real recording beats drawn settings |
| 12 | Types of prompting | 2026-12-22 | 2:27 | zero shot to prompt chaining, expense labelling demo | delivered | real claude.ai recording with made-up data |
| 13 | Workflow Automation Part 3 (v2) `workflow-part3v2` | 2026-12-24 | 2:58 | Part 3 intro, the problem and time by hand, workflow overview, node by node, branches 2-3 fast, real run and re-run, AI JSON tip, JSON in description | delivered, not published | private test n8n + Mailpit, slow takes in Claude's own browser, email blur by injected CSS, own music track, workflow JSON next to the film |
| 14 | Workflow Automation Part 3 (v3) `workflow-part3v3` | 2026-12-26 | 9:07 | rebuilt for viewers new to n8n: built from an empty canvas, each node explained, set up by drag and drop and run; branches 2-3 by copy and change; full run, re-run, publish; AI JSON tip | delivered, not published (replaces v2 in place) | stills approved first; 12:33 slow take; page-load flashes frozen to the loaded page; 8-chapter bar; own F major track |

## Visual vocabulary that worked
Push slides between scenes (18 frames, no crossfade); pop-in cards with overshoot; chapter pills top right with logo top left; paper caption box in its own bottom band; follow-cursor zoom on a rounded window with big shadow; large cursor with click ripple, hidden while typing and during time-lapse; green filled highlighter boxes; step pill above the screen window ("1 Ask for a skill" ...); end card with logo, follow line and three social glyphs.

## What the owner still wants better
- Motion graphics richer than "card pop-ups" (the PPT film's graphic scenes 2, 3, 6, 7 were called plainer than the reference).
- Voice pace nearer 140-165 wpm while speaking (the PPT film measured about 172).
- A real thumbnail for each film.
- Listening checks of sound effects by the owner.

- **Claude Cowork (2026-12-28, parts in review):** hook "a client sent 'everything', 40 files", then upload-in-batches vs give-the-folder. New-joiner analogy, real desktop takes, ending: "the next time a client sends everything, you won't sigh. Much." Example code in `growxq-remotion/examples/claude-cowork`.
- **Build a Website with ChatGPT and Lovable** `lovable-website` (2026-12-30, 3:48): hook "a new client just searched for your firm. You weren't found." First dark, heavy cut rejected; the calm channel look and the mix of scene changes come from this film. Lessons: get one part approved before building the rest; show coming items in grey and turn them dark on their word, so a card is never empty; end one part on the shape the next part starts with; recorded clips need a frame-by-frame check at every cut. The first full cut had a stretched voice; it was re-voiced without stretching and joined again.
