# Changelog

One line per change to how videos are made. Owner's words and reasons: `.claude/skills/growxq-video-production/references/feedback-log.md`.

## 2026-12-28: production-ready repository
- Moved to the owner's private repo `shreyansmaloo/growxq-technology-video-generation` ("GrowXQ Technology Video Generation").
- Standard folders: `tools/`, `brand/`, `docs/`; `output/`, `footage/`, `reference/` are git-ignored working folders. Keys in the git-ignored `.env` in the project folder.
- `rules.md` rewritten as one current rulebook (no "newer section wins").
- Google Drive folder Technology is the shared output: `scripts/sync-drive.mjs`, `references/drive-and-tracker.md`. GrowXQ video tracker Google Sheet with every video and its stage; `/video next` takes the top "To do" topic.
- Earlier films: source in `tools/growxq-remotion/examples/past-films/` (reference only); logs, SRTs, QA and the old owner rule files archived to Drive Technology/Archive.
- Exact tool versions pinned (Remotion 4.0.549, React 19.3.1, TypeScript 5.9.3, HyperFrames 0.10.23); `.nvmrc` (Node 24).
- New agent `growxq-packager` (titles that sell, SEO description, tags, thumbnail); every agent loads its named skills.
- GO check fixed: only the owner's own message that is or starts with "GO" counts; "cancel GO" withdraws one.
- Windows setup is a single `setup.cmd`.
- The manager updates the tracker sheet by itself at every status change (`scripts/track.mjs`); a Stop hook will not let a session end with a row behind.
- Project permission allowlist in `.claude/settings.json`; `docs/TEAM.md` onboarding page.
