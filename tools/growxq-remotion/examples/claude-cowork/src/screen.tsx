import React from 'react';
import { Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from 'remotion';
import footage from './footage.json';
import { C, clamp, Cursor } from './ui';

export const WIN = { x: 232, y: 128, w: 1456, h: 819 };
type Foot = { cursor: number[][]; clicks: number[]; hide: number[][] };
export const FOOT = footage as unknown as Record<string, Foot>;

// real cursor path; holds still between moves instead of drifting
const posAt = (c: number[][], t: number): [number, number] => {
  let i = 0;
  while (i + 1 < c.length && c[i + 1][0] <= t) i++;
  const a = c[i], b = c[i + 1];
  if (!b || b[0] - a[0] > 0.12) return [a[1], a[2]];
  const k = Math.min(1, Math.max(0, (t - a[0]) / Math.max(0.001, b[0] - a[0])));
  return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};

/** views: [t, x, y, w] in screen pixels; the window is 16:9. */
export const Screen: React.FC<{ id: string; views: number[][]; cursor?: boolean }> = ({ id, views, cursor = true }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const ts = views.map((v) => v[0]);
  const get = (i: number) => interpolate(t, ts, views.map((v) => v[i]), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const vx = get(1), vy = get(2), vw = get(3);
  const k = WIN.w / vw;
  const foot = FOOT[id];
  const [cx, cy] = posAt(foot.cursor, t);
  const click = foot.clicks.find((c) => t >= c && t - c < 0.45);
  const age = click === undefined ? 1 : (t - click) / 0.45;
  const press = foot.clicks.some((c) => t >= c && t < c + 0.16) ? 1 : 0;
  return (
    <div style={{ position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 24, overflow: 'hidden', background: '#1a1a1a', boxShadow: '0 46px 100px rgba(11,11,12,0.38), 0 8px 20px rgba(11,11,12,0.2)' }}>
      <OffthreadVideo muted src={staticFile(`footage/${id}.mp4`)} style={{ position: 'absolute', left: -vx * k, top: -vy * k, width: 1920 * k, height: 1080 * k, maxWidth: 'none' }} />
      {click !== undefined && cursor ? <div style={{ position: 'absolute', left: (cx - vx) * k - 64 * age, top: (cy - vy) * k - 64 * age, width: 128 * age, height: 128 * age, borderRadius: '50%', border: `6px solid ${C.green}`, opacity: 1 - age }} /> : null}
      {cursor ? <Cursor x={(cx - vx) * k} y={(cy - vy) * k} press={press} size={68} /> : null}
    </div>
  );
};
