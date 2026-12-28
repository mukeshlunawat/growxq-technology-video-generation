// Shared helpers: key loading (never prints keys), paths.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** Repository root (the kit lives at <repo>/tools/growxq-remotion). */
export const REPO = path.resolve(KIT, '..', '..');
/**
 * Keys file, first one found: $GROWXQ_ENV, then <repo>/.env (git-ignored, never committed),
 * then the older ~/.growxq/.env. Format: NAME=value per line. Environment variables win over all.
 */
const LEGACY_ENV = path.join(os.homedir(), '.growxq', '.env');
export const ENV_FILE = process.env.GROWXQ_ENV
  || [path.join(REPO, '.env'), LEGACY_ENV].find((f) => fs.existsSync(f))
  || path.join(REPO, '.env');

/** A non-secret setting (a folder path): environment first, then the keys file. Never use it for keys. */
export function setting(name) {
  if (process.env[name]) return process.env[name];
  try {
    const m = fs.readFileSync(ENV_FILE, 'utf8').match(new RegExp(`^[ \\t]*${name}[ \\t]*=[ \\t]*["']?([^"'\\r\\n]+)`, 'm'));
    return m?.[1]?.trim() || '';
  } catch { return ''; }
}

/** Local working copy of every video's deliverables: GROWXQ_FINAL, default <repo>/output (git-ignored). */
export const FINAL = setting('GROWXQ_FINAL') || path.join(REPO, 'output');

/**
 * The shared Google Drive folder "Technology/Videos" as synced by Google Drive for desktop.
 * GROWXQ_DRIVE wins; otherwise the usual Mac and Windows locations are tried. '' when not found.
 */
export function driveVideos() {
  const set = setting('GROWXQ_DRIVE');
  if (set) return set;
  const tries = [];
  const cs = path.join(os.homedir(), 'Library', 'CloudStorage');
  try { for (const d of fs.readdirSync(cs)) if (d.startsWith('GoogleDrive-')) tries.push(path.join(cs, d, 'My Drive', 'Technology', 'Videos')); } catch {}
  for (const l of 'GHIJKLMNOP') tries.push(`${l}:\\My Drive\\Technology\\Videos`);
  return tries.find((p) => fs.existsSync(p)) || '';
}

export function loadKey(name) {
  if (process.env[name]) return process.env[name];
  if (!fs.existsSync(ENV_FILE)) throw new Error(`${name} not set and ${ENV_FILE} does not exist. Run setup (it copies .env.example to .env), then ask the owner to paste the key into .env. Never paste keys in chat.`);
  const m = fs.readFileSync(ENV_FILE, 'utf8').match(new RegExp(`^[ \\t]*${name}[ \\t]*=[ \\t]*["']?([^"'\\r\\n]+)`, 'm'));
  const v = m?.[1]?.trim();
  if (!v) throw new Error(`${name} is empty in ${ENV_FILE}. Ask the owner to add it; do not print it.`);
  return v;
}

/** Brand logos copied into each new project. */
export const LOGOS = path.join(REPO, 'brand', 'logos');

/**
 * Paths for one video. Deliverables go to FINAL/<folder>, where <folder> is config.json "folder"
 * (the video's plain name, e.g. "Claude in Chrome"); falls back to the slug for older projects.
 */
export function projectPaths(slug) {
  const src = path.join(KIT, 'src', slug);
  let folder = slug;
  try { folder = JSON.parse(fs.readFileSync(path.join(src, 'config.json'), 'utf8')).folder || slug; } catch {}
  return { src, pub: path.join(KIT, `public-${slug}`), final: path.join(FINAL, folder) };
}
