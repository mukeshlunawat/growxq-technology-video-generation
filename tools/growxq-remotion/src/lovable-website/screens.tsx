// Real recordings in one rounded window. Shots (several takes per scene) are baked to 1x by bake.py; the cursor is redrawn from the logs.
import React from 'react';
import { Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from 'remotion';
import shots from './shots.json';
import gpt from '../../public-lovable-website/footage/gpt.cursor.json';
import gptcopy from '../../public-lovable-website/footage/gptcopy.cursor.json';
import signup from '../../public-lovable-website/footage/signup.cursor.json';
import lov from '../../public-lovable-website/footage/lov.cursor.json';
import pub from '../../public-lovable-website/footage/pub.cursor.json';
import live from '../../public-lovable-website/footage/live.cursor.json';
import { C, Cursor, clamp, sans, useT } from '../lib/ui';

type Ev = { t: number; x: number; y: number; e: string };
type Shot = { take: string; from: number; to: number; at: number; dur: number; view: number[]; cs?: number; hide?: number; lag?: number };
// The publish take's page changed scale after the first click, so the resting pointer is put back on the button it had just pressed.
const pubEv: Ev[] = pub.events.flatMap((e) => (e.t === pub.events.find((q) => q.t > 12.2)!.t ? [{ t: 5.46, x: 2055, y: 36, e: '' }, { t: 12.2, x: 2055, y: 36, e: '' }] : [])).concat(pub.events.map((e) => (e.t > 12.2 && e.t < 13.47 ? { ...e, x: 2055 - (37 * (e.y - 32)) / 568, y: Math.max(36, e.y) } : e))).sort((a, b) => a.t - b.t);
const TRACK: Record<string, Ev[]> = { gpt: gpt.events, gptcopy: gptcopy.events, signup: signup.events, lov: lov.events, pub: pubEv, live: live.events };
const SHOTS = shots as unknown as Record<string, Shot[]>;
export const WIN = { x: 180, y: 140, w: 1560, h: 788 };

const pos = (ev: Ev[], t: number): [number, number] => {
  let a = ev[0];
  for (const e of ev) {
    if (e.t > t) { const k = Math.max(0, (t - a.t) / Math.max(0.001, e.t - a.t)); return [a.x + (e.x - a.x) * k, a.y + (e.y - a.y) * k]; }
    a = e;
  }
  return [a.x, a.y];
};

const Pointer: React.FC<{ s: Shot; sec: number }> = ({ s, sec }) => {
  const rate = (s.to - s.from) / s.dur, t = s.from + (s.lag ?? 0) + (sec - s.at) * rate, k = WIN.w / s.view[2], cs = s.cs ?? 1, tr = TRACK[s.take];
  const px = (x: number, y: number) => [(x * cs - s.view[0]) * k, (y * cs - s.view[1]) * k];
  const down = tr.find((e) => e.e === 'down' && e.t >= s.from + (s.lag ?? 0) && t >= e.t && t - e.t < 0.45 * rate);
  const age = down ? (t - down.t) / (0.45 * rate) : 1;
  const [x, y] = px(...pos(tr, t));
  const [cx, cy] = down ? px(down.x, down.y) : [0, 0];
  return (
    <>
      {down ? <div style={{ position: 'absolute', left: cx - 55 * age, top: cy - 55 * age, width: 110 * age, height: 110 * age, borderRadius: '50%', border: `5px solid ${C.green}`, opacity: 1 - age }} /> : null}
      <Cursor x={x} y={y} size={52} press={down && age < 0.4 ? 1 : 0} />
    </>
  );
};

/** The window with a scene's recording. `out` (scene seconds) slides it away to the left. Children are drawn inside, in window pixels. */
export const Win: React.FC<{ n: number; out?: number; children?: React.ReactNode }> = ({ n, out, children }) => {
  const sec = useCurrentFrame() / 30;
  const list = SHOTS[`scene${n}`];
  const s = [...list].reverse().find((q) => Math.round(sec * 30) >= Math.round(q.at * 30)) ?? list[0];
  const q = out === undefined ? 0 : interpolate(sec, [out, out + 0.7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (q >= 1) return null;
  return (
    <div style={{ position: 'absolute', left: WIN.x - q * 1900, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 26, overflow: 'hidden', background: C.white, border: '2px solid rgba(239,238,231,0.35)', boxSizing: 'content-box', boxShadow: '0 40px 90px rgba(0,0,0,0.45)' }}>
      <OffthreadVideo muted src={staticFile(`footage/scene${n}.mp4`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      {children}
      {s.hide ? null : <Pointer s={s} sec={sec} />}
    </div>
  );
};

/** Green marker in recording pixels (x, y, w, h) of the shot on screen at second `at`; wipes on, leaves at `until`. */
export const Mark: React.FC<{ n: number; at: number; until: number; r: number[]; fill?: boolean }> = ({ n, at, until, r, fill = true }) => {
  const t = useT(), sec = useCurrentFrame() / 30;
  if (sec < at || sec >= until) return null;
  const s = [...SHOTS[`scene${n}`]].reverse().find((q) => at >= q.at - 0.01)!;
  const k = WIN.w / s.view[2];
  return <div style={{ position: 'absolute', left: (r[0] - s.view[0]) * k, top: (r[1] - s.view[1]) * k, width: r[2] * k * t(at, 0.45), height: r[3] * k, boxSizing: 'border-box', borderRadius: 12, border: `5px solid ${C.green}`, background: fill ? 'rgba(0,166,130,0.14)' : 'transparent' }} />;
};

/** Step pill in the header row, so it never covers the screen. */
export const Step: React.FC<{ n: number; children: React.ReactNode; at?: number }> = ({ n, children, at = 0 }) => {
  const p = useT()(at, 0.5);
  return (
    <div style={{ position: 'absolute', left: 300, top: 32, display: 'flex', alignItems: 'center', gap: 16, background: C.paper, color: C.ink, borderRadius: 40, padding: '9px 30px 9px 10px', fontFamily: sans, fontWeight: 600, fontSize: 32, boxShadow: '0 14px 34px rgba(0,0,0,0.35)', transform: `translateY(${(1 - p) * -90}px)`, opacity: p }}>
      <span style={{ width: 46, height: 46, borderRadius: 23, background: C.green, color: C.white, display: 'grid', placeItems: 'center' }}>{n}</span>{children}
    </div>
  );
};

/** Paper label (address, note) that drops in on the window's top-right edge. */
export const Plate: React.FC<{ at: number; until?: number; children: React.ReactNode; right?: number; left?: number; top?: number; ring?: number }> = ({ at, until = 999, children, right = 220, left, top = 108, ring }) => {
  const t = useT(), p = t(at, 0.5), sec = useCurrentFrame() / 30;
  if (p <= 0 || sec >= until) return null;
  const g = ring === undefined ? 0 : t(ring, 0.4);
  return <div style={{ position: 'absolute', ...(left === undefined ? { right } : { left }), top, background: C.paper, color: C.ink, borderRadius: 40, padding: '14px 32px', fontFamily: sans, fontWeight: 600, fontSize: 32, whiteSpace: 'nowrap', opacity: p, transform: `translateY(${(1 - p) * -90}px)`, boxShadow: `0 14px 34px rgba(0,0,0,0.35), 0 0 0 ${6 * g}px ${C.green}` }}>{children}</div>;
};

/** Click sound cues taken from the logged mouse-downs that are on screen. */
export const clickCues = (): [number, number, string, number][] => Object.entries(SHOTS).flatMap(([k, l]) => l.flatMap((s) => (s.hide ? [] : TRACK[s.take].filter((e) => e.e === 'down' && e.t >= s.from + (s.lag ?? 0) && e.t < s.to + (s.lag ?? 0)).map((e) => [Number(k.slice(5)) - 1, s.at + (e.t - s.from - (s.lag ?? 0)) * s.dur / (s.to - s.from), 'click', 0.12] as [number, number, string, number]))));
