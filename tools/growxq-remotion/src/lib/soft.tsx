// The calm look of the published GrowXQ channel videos: paper ground, white cards, small neat text, one idea at a time.
// Motion rule: always something small moving with the voice (a line drawing on, an icon sketching itself, text typing, a slow push-in),
// each move once, 0.5-0.9 s, no overshoot, no tilt. Never a still slide, never a show. Worked example: src/lovable-website/scenes/s1.tsx.
import React from 'react';
import { C, inOut, sans, serif, useT } from './ui';

export const SOFT: React.CSSProperties = { position: 'absolute', boxSizing: 'border-box', background: C.white, borderRadius: 20, border: `1.5px solid ${C.line}`, boxShadow: '0 18px 46px rgba(11,11,12,0.07)', fontFamily: sans, color: C.ink };

/** Fades in while rising 16 px, then rests. */
export const Rise: React.FC<{ at: number; until?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, until, style, children }) => {
  const t = useT(), p = t(at, 0.6), q = until === undefined ? 0 : t(until, 0.3);
  return <div style={{ opacity: p * (1 - q), transform: `translateY(${(1 - p) * 16}px)`, ...style }}>{children}</div>;
};
export const Head: React.FC<{ at: number; until?: number; children: React.ReactNode }> = ({ at, until, children }) => (
  <Rise at={at} until={until} style={{ position: 'absolute', left: 0, width: 1920, top: 176, textAlign: 'center', fontFamily: serif, fontVariantNumeric: 'lining-nums', fontWeight: 500, fontSize: 60, lineHeight: 1.1, color: C.ink }}>{children}</Rise>
);
/** Thin green line drawn under the words that matter. */
export const Under: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const p = useT()(at, 0.7, inOut);
  return <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>{children}<span style={{ position: 'absolute', left: 0, bottom: -7, height: 3, borderRadius: 2, width: `${p * 100}%`, background: C.green }} /></span>;
};
export const Tick: React.FC<{ at: number; size?: number; style?: React.CSSProperties }> = ({ at, size = 38, style }) => {
  const p = useT()(at, 0.5);
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ opacity: p, ...style }}><circle cx="12" cy="12" r="12" fill={C.green} /><path d="M7 12.4l3.3 3.3L17 9" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};
export const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: 'absolute', left: 80, top: 984, fontFamily: sans, fontWeight: 500, fontSize: 22, color: C.mute }}>{children}</div>;

/** Seamless changes: one object stays on screen and reshapes from beat to beat. [second, left, top, width, height, corner radius, seconds the change takes] */
export type Pose = [at: number, left: number, top: number, width: number, height: number, radius: number, dur?: number];
export const usePose = (poses: Pose[]): React.CSSProperties => {
  const t = useT();
  const v = [1, 2, 3, 4, 5].map((k) => poses.slice(1).reduce((x, q) => x + ((q[k] as number) - x) * t(q[0], q[6] ?? 0.9, inOut), poses[0][k] as number));
  return { left: v[0], top: v[1], width: v[2], height: v[3], borderRadius: v[4] };
};
/** What is inside the staying object. The old content leaves before the new arrives, so two pictures never overlap. */
export const Layer: React.FC<{ from?: number; until?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ from, until, style, children }) => {
  const t = useT(), o = (from === undefined ? 1 : t(from, 0.35)) * (until === undefined ? 1 : 1 - t(until, 0.25));
  return o > 0 ? <div style={{ position: 'absolute', inset: 0, opacity: o, ...style }}>{children}</div> : null;
};

const PATHS: Record<string, [string, string]> = {
  shield: ['M12 3l7.5 3v5.5c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.5V6z', 'M8.5 12l2.5 2.5 4.5-5'],
  search: ['M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', 'M15.5 15.5L20.5 20.5'],
  work: ['M4 8h16v11H4zM9 8V5.5h6V8', 'M4 13h16'],
  people: ['M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11zM3 19.5c0-3.5 2.6-5.5 6-5.5s6 2 6 5.5', 'M16 5.2a3 3 0 0 1 0 5.6M17.5 14.3c2.2.6 3.5 2.5 3.5 5.2'],
  phone: ['M6 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 5 5l1.5-2 4.5 1.5V18a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z', 'M15 4.5a5 5 0 0 1 4.5 4.5'],
  pen: ['M4.5 19.5l1-4.5L16 4.5l3.5 3.5L9 18.5z', 'M13.5 7l3.5 3.5'],
  code: ['M8 7l-5 5 5 5M16 7l5 5-5 5', 'M13.5 5l-3 14'],
  mobile: ['M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3z', 'M10.5 18h3'],
  mail: ['M3.5 6h17v12.5h-17z', 'M4 7l8 6 8-6'],
  publish: ['M5 14v5h14v-5', 'M12 15V4.5M8 8.5l4-4 4 4'],
  calendar: ['M4 6h16v14H4zM8 3.5V8M16 3.5V8', 'M4 11h16'],
};
/** A line that draws itself once, starting at second `at`. */
export const Draw: React.FC<{ d: string; at: number; dur?: number; stroke?: string }> = ({ d, at, dur = 0.7, stroke }) => {
  const p = useT()(at, dur, inOut);
  return p > 0 ? <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={stroke} /> : null;
};
/** Line icon; with `draw` it sketches itself from that second. */
export const Icon: React.FC<{ name: string; size?: number; draw?: number }> = ({ name, size = 40, draw }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={size > 50 ? 1.4 : 1.6} strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
    {draw === undefined ? <><path d={PATHS[name][0]} stroke={C.ink} /><path d={PATHS[name][1]} stroke={C.green} /></> : <><Draw d={PATHS[name][0]} at={draw} stroke={C.ink} /><Draw d={PATHS[name][1]} at={draw + 0.45} dur={0.5} stroke={C.green} /></>}
  </svg>
);
