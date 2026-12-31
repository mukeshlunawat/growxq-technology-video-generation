// Pieces of this film: real browser and Excel windows as pictures, Chrome's menus and the folder window redrawn, small panels.
import { Note as Label } from '../../lib/soft';
import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, Cursor, clamp, inOut, sans, serif, useT } from '../../lib/ui';
import { Rise, SOFT, Under } from '../../lib/soft';
import { WIN } from '../screens';

export const useSec = () => useCurrentFrame() / 30;
export const type = (s: string, sec: number, a: number, b: number) => s.slice(0, Math.round(interpolate(sec, [a, b], [0, s.length], clamp)));
export const img = (n: string) => staticFile(`footage/${n}.png`);
export const title: React.CSSProperties = { fontFamily: serif, fontVariantNumeric: 'lining-nums', fontWeight: 500, fontSize: 42, lineHeight: 1.1, color: C.ink };
export const txt: React.CSSProperties = { fontFamily: sans, fontSize: 30, fontWeight: 500, color: C.ink };
const SYS = '-apple-system, "SF Pro Text", "Helvetica Neue", Arial';

/** The real recorded window (2560 x 1410 px) as a picture, `w` wide. Children sit in picture pixels. */
export const Page: React.FC<{ src: string; w: number; children?: React.ReactNode }> = ({ src, w, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 2560, height: 1410, transform: `scale(${w / 2560})`, transformOrigin: '0 0' }}><Img src={img(src)} style={{ position: 'absolute', inset: 0, width: 2560, height: 1410 }} />{children}</div>
);
/** White card that slides in from a side and rests. */
export const Panel: React.FC<{ at: number; until?: number; from?: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, until = 999, from = 500, style, children }) => {
  const t = useT(), p = t(at, 0.75), o = Math.min(1, p * 2) * (1 - t(until, 0.25));
  return o > 0 ? <div style={{ ...SOFT, overflow: 'hidden', ...style, transform: `translateX(${(1 - p) * from}px)`, opacity: o }}>{children}</div> : null;
};
/** Real window pictures in one frame; each one takes over at its second, as the screen itself would. */
export const Screens: React.FC<{ w: number; list: [string, number][]; children?: React.ReactNode }> = ({ w, list, children }) => { const sec = useSec(); const now = [...list].reverse().find(([, a]) => sec >= a) ?? list[0]; return <Page src={now[0]} w={w}>{children}</Page>; };
/** Outline that wipes on, in picture pixels. */
export const Box: React.FC<{ r: number[]; at: number; until?: number; color?: string; fill?: string; dur?: number }> = ({ r, at, until = 999, color = C.green, fill = 'transparent', dur = 0.6 }) => { const t = useT(), p = t(at, dur, inOut), o = 1 - t(until, 0.25); return p > 0 && o > 0 ? <div style={{ position: 'absolute', left: r[0], top: r[1], width: r[2] * p, height: r[3], boxSizing: 'border-box', border: `5px solid ${color}`, borderRadius: 14, background: fill, opacity: o }} /> : null; };
/** Marker behind words on a page, in picture pixels. */
export const Hi: React.FC<{ r: number[]; at: number; color?: string }> = ({ r, at, color = 'rgba(0,166,130,0.26)' }) => <div style={{ position: 'absolute', left: r[0] - 6, top: r[1] - 2, width: (r[2] + 12) * useT()(at, 0.5, inOut), height: r[3] + 4, borderRadius: 8, background: color, mixBlendMode: 'multiply' }} />;
/** A piece cut from a real window picture; `k` is its scale. */
export const Cut: React.FC<{ src: string; r: number[]; k: number; style?: React.CSSProperties }> = ({ src, r, k, style }) => <div style={{ position: 'absolute', width: r[2] * k, height: r[3] * k, overflow: 'hidden', ...style }}><Img src={img(src)} style={{ position: 'absolute', left: -r[0] * k, top: -r[1] * k, width: 2560 * k, height: 1410 * k }} /></div>;
/** A saved spreadsheet file. */
export const Sheet: React.FC<{ s?: number }> = ({ s = 60 }) => <svg width={s * 0.8} height={s} viewBox="0 0 20 26" fill={C.white} stroke="#a7abb0" strokeWidth="1.2" strokeLinejoin="round" style={{ flex: 'none' }}><path d="M1 1h12l6 6v18H1z" /><path d="M13 1v6h6" /><path d="M4.500 11h11v10h-11zM4.500 14.300h11M4.500 17.600h11M9 11v10" stroke={C.green} /></svg>;
/** The small window of a tool you could make next, in picture pixels under the toolbar. */
export const Pop: React.FC<{ at: number; name: string; button: string; done: string; press: number }> = ({ at, name, button, done, press }) => { const t = useT(), sec = useSec(), p = t(at, 0.25); return p > 0 ? <div style={{ position: 'absolute', left: 1650, top: 150, width: 600, padding: '30px 34px', boxSizing: 'border-box', background: C.white, boxShadow: '0 12px 40px rgba(11,11,12,0.28), 0 0 0 2px rgba(11,11,12,0.08)', borderRadius: 6, fontFamily: 'Arial', color: '#1c1c1c', opacity: p }}>
  <div style={{ fontSize: 34, fontWeight: 700 }}>{name}</div><div style={{ marginTop: 22, background: sec > press && sec < press + 0.25 ? '#00755c' : '#00866a', color: C.white, fontWeight: 700, fontSize: 30, textAlign: 'center', padding: '18px 0', borderRadius: 10 }}>{button}</div>
  <div style={{ fontSize: 30, fontWeight: 700, color: '#00755c', marginTop: 22, height: 38, opacity: t(press + 0.7, 0.3) }}>{done}</div></div> : null; };

/** A pointer that glides between points [second, x, y] and presses at the given seconds. */
export const Hand: React.FC<{ path: [number, number, number][]; press?: number[]; until?: number; size?: number }> = ({ path, press = [], until = 999, size = 46 }) => {
  const t = useT(), sec = useSec(); if (sec < path[0][0] || sec >= until) return null;
  const [x, y] = [1, 2].map((k) => path.slice(1).reduce((v, q) => v + (q[k] - v) * t(q[0] - 0.75, 0.75, inOut), path[0][k]));
  const d = press.find((p) => sec >= p && sec < p + 0.45), a = d === undefined ? 1 : (sec - d) / 0.45;
  return <>{a < 1 ? <div style={{ position: 'absolute', left: x - 50 * a, top: y - 50 * a, width: 100 * a, height: 100 * a, borderRadius: '50%', border: `3px solid ${C.green}`, opacity: 1 - a, zIndex: 19 }} /> : null}<Cursor x={x} y={y} size={size} press={a < 0.4 ? 1 : 0} /></>;
};

const MENU: React.CSSProperties = { position: 'absolute', background: C.white, borderRadius: 14, boxShadow: '0 10px 34px rgba(11,11,12,0.24), 0 0 0 1px rgba(11,11,12,0.08)', fontFamily: SYS, fontSize: 21, color: '#1f1f1f', padding: '10px 0', whiteSpace: 'nowrap' };
const Item: React.FC<{ on?: boolean; end?: React.ReactNode; children: React.ReactNode }> = ({ on, end, children }) => <div style={{ height: 43, display: 'flex', alignItems: 'center', padding: '0 24px', background: on ? '#e8eaed' : 'transparent' }}>{children}<span style={{ marginLeft: 'auto', color: '#5f6368', fontSize: 18 }}>{end}</span></div>;
const Rule = () => <div style={{ height: 1, background: '#e3e5e8', margin: '8px 0' }} />;
/** Chrome's three-dot menu, opened at the right edge of the recorded window; then its Extensions list. */
export const DotMenu: React.FC<{ at: number; ext: number; manage: number; until: number }> = ({ at, ext, manage, until }) => {
  const t = useT(), sec = useSec(); if (sec < at || sec >= until) return null; const o = t(at, 0.18), o2 = t(ext, 0.18);
  return (<>
    <div style={{ ...MENU, right: 14, top: 98, width: 400, opacity: o }}>
      <Item end="⌘T">New tab</Item><Item end="⌘N">New window</Item><Rule /><Item end="›">History</Item><Item end="⌥⌘L">Downloads</Item><Item end="›">Bookmarks and lists</Item><Item on={sec >= ext - 0.1} end="›">Extensions</Item><Rule /><Item end="⌘P">Print…</Item><Item end="›">Find and edit</Item><Item end="›">More tools</Item><Rule /><Item end="⌘,">Settings</Item>
    </div>
    {sec >= ext ? <div style={{ ...MENU, right: 420, top: 330, width: 370, opacity: o2 }}><Item on={sec >= manage - 0.1}>Manage extensions</Item><Item>Visit Chrome Web Store</Item></div> : null}
  </>);
};
export const PuzzleIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#1f1f1f' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"><path d="M4 6h5.2a2 2 0 1 1 3.6 0H18v5.2a2 2 0 1 1 0 3.6V20H4v-5a2 2 0 1 0 0-4z" /></svg>;
const G: React.FC<{ s?: number; c?: string }> = ({ s = 28, c = 'T' }) => <span style={{ width: s, height: s, borderRadius: 3, background: '#5f6063', color: C.white, display: 'grid', placeItems: 'center', fontFamily: SYS, fontWeight: 600, fontSize: s * 0.62, flex: 'none' }}>{c}</span>;
/** The puzzle-piece list with the pin. `pin`: second it is pinned. */
export const PuzzleMenu: React.FC<{ at: number; pin?: number; until?: number; style?: React.CSSProperties; names?: string[] }> = ({ at, pin = 999, until = 999, style, names = ['Table to Excel'] }) => {
  const t = useT(), sec = useSec(); if (sec < at || sec >= until) return null; const on = sec >= pin;
  return <div style={{ ...MENU, right: 120, top: 98, width: 440, padding: '18px 0 10px', opacity: t(at, 0.18), ...style }}>
    <div style={{ padding: '0 24px 14px', fontSize: 23, fontWeight: 600 }}>Extensions</div><Rule />
    {names.map((n) => <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 24px' }}><G c={n[0]} />{n}<svg style={{ marginLeft: 'auto' }} width="26" height="26" viewBox="0 0 24 24" fill={on ? '#0b57d0' : 'none'} stroke={on ? '#0b57d0' : '#5f6368'} strokeWidth="2" strokeLinejoin="round"><path d="M8 3h8l-1.5 2v5l3 3.5v1.5h-11v-1.5l3-3.5V5zM12 15v6" /></svg></div>)}
    <Rule /><Item>Manage extensions</Item>
  </div>;
};
/** Covers the tool's toolbar icon (window pixels) before it is pinned. */
export const NoIcon: React.FC<{ until: number; puzzle?: boolean }> = ({ until, puzzle }) => useSec() < until ? <>{puzzle ? <div style={{ position: 'absolute', left: 408, top: 1, width: 292, height: 42, background: '#ceddfa' }} /> : null}<div style={{ position: 'absolute', left: 1234, top: 50, width: puzzle ? 90 : 38, height: 40, background: '#fffefe' }} /></> : null;

export const FILES = ['manifest.json', 'popup.html', 'popup.js', 'content.js'];
export const FileIcon: React.FC<{ s?: number }> = ({ s = 28 }) => <svg width={s * 0.8} height={s} viewBox="0 0 20 26" fill={C.white} stroke="#a7abb0" strokeWidth="1.4" strokeLinejoin="round" style={{ flex: 'none' }}><path d="M1 1h12l6 6v18H1z" /><path d="M13 1v6h6" /></svg>;
/** A Mac folder window. `rows` land one by one. */
export const Finder: React.FC<{ name: string; rows: { n: string; at: number; end?: React.ReactNode; dir?: boolean; on?: boolean }[]; side?: string; style: React.CSSProperties; foot?: React.ReactNode }> = ({ name, rows, side = 'Documents', style, foot }) => { const t = useT(); return (
  <div style={{ position: 'absolute', background: C.white, borderRadius: 16, overflow: 'hidden', boxShadow: '0 26px 70px rgba(11,11,12,0.24), 0 0 0 1px rgba(11,11,12,0.12)', fontFamily: SYS, color: '#1d1d1f', ...style }}>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 220, background: '#e9e8e6', borderRight: '1px solid #d6d5d2', fontSize: 20 }}>
      <div style={{ display: 'flex', gap: 10, padding: '22px 20px 26px' }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c }} />)}</div>
      <div style={{ padding: '0 20px 8px', fontSize: 16, fontWeight: 600, color: '#85858a' }}>Favourites</div>
      {['Desktop', 'Documents', 'Downloads'].map((s) => <div key={s} style={{ margin: '0 10px', padding: '8px 12px', borderRadius: 8, background: s === side ? '#d3d2cf' : 'transparent' }}>{s}</div>)}
    </div>
    <div style={{ position: 'absolute', left: 221, right: 0, top: 0, bottom: 0 }}>
      <div style={{ height: 62, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', fontSize: 23, fontWeight: 700, borderBottom: '1px solid #e4e4e4', background: '#fbfbfa' }}><span style={{ color: '#9a9a9e', fontWeight: 400, letterSpacing: 12 }}>‹›</span>{name}</div>
      <div style={{ padding: '10px 24px', fontSize: 17, color: '#6e6e73', borderBottom: '1px solid #ececec' }}>Name</div>
      <div style={{ padding: 8 }}>{rows.map((r, i) => { const p = t(r.at, 0.4); return <div key={r.n} style={{ height: 52, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', borderRadius: 8, fontSize: 24, background: r.on ? '#0a63e0' : i % 2 ? '#f4f5f5' : C.white, color: r.on ? C.white : undefined }}><span style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateY(${(1 - p) * -26}px)` }}>{r.dir ? <svg width="32" height="26" viewBox="0 0 32 26"><path d="M1 4a3 3 0 0 1 3-3h7l3 4h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="#5ab7f2" /></svg> : <FileIcon />}{r.n}</span><span style={{ marginLeft: 'auto', fontSize: 20 }}>{r.end}</span></div>; })}</div>
      {foot}
    </div>
  </div>); };
/** A side note with short lines that arrive on their words. */
export const Lines: React.FC<{ head: string; at: number; items: [string, number][]; num?: boolean }> = ({ head, at, items, num }) => (
  <div style={{ padding: '34px 36px' }}><div style={{ ...title, fontSize: 38 }}>{head}</div>{items.map(([s, a], i) => <Rise key={s} at={Math.max(at + 0.3, a)} style={{ ...txt, fontSize: 28, marginTop: 24, display: 'flex', gap: 16, alignItems: 'center' }}>{num ? <span style={{ width: 36, height: 36, borderRadius: 18, background: C.mint, color: C.green, display: 'grid', placeItems: 'center', fontSize: 21, fontWeight: 600, flex: 'none' }}>{i + 1}</span> : null}{s}</Rise>)}</div>
);
/** Note in the empty margin beside a window. */
export const Side: React.FC<{ at: number; until?: number; left: number; top: number; width: number; children: React.ReactNode }> = ({ at, until, left, top, width, children }) => <Rise at={at} until={until} style={{ ...SOFT, left, top, width, boxSizing: 'border-box', padding: '20px 22px', borderColor: C.green, ...txt, fontSize: 26, lineHeight: 1.3, fontWeight: 600, zIndex: 4 }}>{children}</Rise>;
export const inWin = (y: number) => WIN.y + y;
export { Under };
/** Bottom-left label. In a scene that slides in, it waits for the slide to end, so it never passes behind the caption. */
export const Slides = React.createContext(false);
export const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => { const t = useT(), late = React.useContext(Slides); return <div style={{ opacity: late ? t(0.35, 0.25) : 1 }}><Label>{children}</Label></div>; };
