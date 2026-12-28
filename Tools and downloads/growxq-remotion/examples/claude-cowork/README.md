# Worked example: Claude Cowork (2026-12-28)

A full film built the current way: word-synced motion graphics plus real desktop takes. Study the structure; do not copy its hook, story shape or ending.

- `Pre-go - script and storyboard.md`: script and storyboard in one table.
- `scripts/`: voice (`make-vo.mjs`), word timings (`align.mjs`), practice files (`make-files.py`, needs Pillow), desktop take driver (`driver.ps1`, `step.sh`, `rec-tools.ps1`), footage bake with blur masks (`bake.mjs`), stills and part renders.
- `src/`: `scenes.tsx` (12 scenes timed with `at(scene, word)`), `index.tsx` (seams, chapter pills, captions, SFX, Part1..12), `screen.tsx` (window, camera views, large cursor).

Recordings and voice files are not in the repo (it is public), so screen scenes need your own takes. Mask positions and click points belong to one PC's screen and app layout: set them again.

Check a graphics scene: `node examples/claude-cowork/scripts/stills.mjs 1:5.5 3:12.5` (run from the `growxq-remotion` folder).
