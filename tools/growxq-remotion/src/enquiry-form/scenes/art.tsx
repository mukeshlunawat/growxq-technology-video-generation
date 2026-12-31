// Small line drawings of this film: the office helper, the drawer cabinet, the key, the letter, the hosting building, a mail row.
import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, sans, serif, useT } from '../../lib/ui';
import { Draw, Icon, SOFT } from '../../lib/soft';

export const img = (n: string) => staticFile(`footage/${n}`);
export const useSec = () => useCurrentFrame() / 30;
export const type = (s: string, sec: number, a: number, b: number) => s.slice(0, Math.round(interpolate(sec, [a, b], [0, s.length], clamp)));
export const title: React.CSSProperties = { fontFamily: serif, fontVariantNumeric: 'lining-nums', fontWeight: 500, fontSize: 42, lineHeight: 1.1, color: C.ink };
export const Label: React.FC<{ x: number; y: number; w: number; at: number; until?: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, w, at, until = 999, size = 32, color = C.ink, children }) => {
  const t = useT(), p = t(at, 0.5) * (1 - t(until, 0.25));
  return p > 0 ? <div style={{ position: 'absolute', left: x, top: y, width: w, textAlign: 'center', fontFamily: sans, fontSize: size, fontWeight: 600, color, opacity: p, whiteSpace: 'nowrap' }}>{children}</div> : null;
};
/** Person behind a desk with a "Contact form" sign. */
export const Helper: React.FC<{ x: number; y: number; at: number; w?: number }> = ({ x, y, at, w = 340 }) => (
  <svg width={w} height={w} viewBox="0 0 100 100" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: x, top: y }}>
    <Draw d="M50 38a13 13 0 1 0 0-26 13 13 0 0 0 0 26z" at={at} stroke={C.ink} /><Draw d="M28 62c0-13 9-19 22-19s22 6 22 19" at={at + 0.2} stroke={C.ink} />
    <Draw d="M6 63h88M13 63v31M87 63v31" at={at + 0.4} stroke={C.ink} /><Draw d="M25 71h50v14H25z" at={at + 0.6} stroke={C.green} />
    <text x="50" y="80.6" textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize="6.8" fill={C.ink} opacity={useT()(at + 0.9, 0.4)}>Contact form</text>
  </svg>
);
/** Three-drawer cabinet. `open` 0..1 pulls the middle drawer; `lock` draws its keyhole in ink (theirs) or green (ours). */
export const Cabinet: React.FC<{ x: number; y: number; at: number; w?: number; open?: number; own?: boolean }> = ({ x, y, at, w = 270, open = 0, own }) => {
  const col = own ? C.green : C.ink;
  return (
    <svg width={w} height={w * 1.25} viewBox="0 0 80 100" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}>
      <Draw d="M6 4h68v92H6z" at={at} stroke={C.ink} /><Draw d="M12 11h56v21H12z" at={at + 0.2} stroke={C.line2} /><Draw d="M12 68h56v21H12z" at={at + 0.3} stroke={C.line2} />
      <g transform={`translate(${-9 * open} ${8 * open}) scale(${1 + 0.2 * open} ${1 + 0.1 * open})`}><path d="M12 38h56v24H12z" fill={C.white} opacity={open > 0 ? 1 : 0} /><Draw d="M12 38h56v24H12z" at={at + 0.4} stroke={col} /><Draw d="M40 53v-4M40 49a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z" at={at + 0.7} stroke={own ? C.green : C.ink} /></g>
    </svg>
  );
};
export const Key: React.FC<{ x: number; y: number; at: number; size?: number; color?: string }> = ({ x, y, at, size = 110, color = C.green }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: x, top: y }}><Draw d="M7.5 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" at={at} stroke={color} /><Draw d="M11.5 12H22M18 12v3.5M21.5 12v3" at={at + 0.3} stroke={color} /></svg>
);
/** An enquiry travelling from a to b. */
export const Letter: React.FC<{ a: [number, number]; b?: [number, number]; at: number; go?: number; dur?: number; gone?: boolean; label?: string }> = ({ a, b = a, at, go = 99, dur = 0.9, gone, label = 'Enquiry' }) => {
  const t = useT(), p = t(go, dur, inOut), o = t(at, 0.4) * (gone ? 1 - t(go + dur - 0.2, 0.25) : 1);
  return o > 0 ? <div style={{ ...SOFT, left: a[0] + (b[0] - a[0]) * p, top: a[1] + (b[1] - a[1]) * p, height: 72, borderRadius: 14, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, fontWeight: 500, whiteSpace: 'nowrap', opacity: o, transform: `scale(${1 - (gone ? 0.35 : 0) * p})` }}><Icon name="mail" size={34} />{label}</div> : null;
};
/** Always-on building where a website lives. */
export const Building: React.FC<{ x: number; y: number; at: number; w?: number; owner: string }> = ({ x, y, at, w = 430, owner }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: x, top: y, width: w }}>
    <svg width={w} height={w * 0.98} viewBox="0 0 200 196" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><path d="M14 190V22h172v168" fill={C.white} opacity={t(at + 0.4, 0.5)} /><Draw d="M14 190V22h172v168" at={at} stroke={C.ink} /><Draw d="M2 190h196" at={at + 0.2} stroke={C.ink} /></svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: w * 0.15, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.ink, opacity: t(at + 0.4, 0.5) }}>{owner}</div>
  </div>;
};
/** Arrow whose head appears when the line arrives. */
export const Arrow: React.FC<{ x: number; y: number; w: number; at: number; dur?: number }> = ({ x, y, w, at, dur = 0.8 }) => <svg style={{ position: 'absolute', left: x, top: y }} width={w} height="40" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><Draw d={`M14 20H${w - 16}`} at={at} dur={dur} stroke={C.green} /><Draw d={`M${w - 32} 8l16 12-16 12`} at={at + dur * 0.8} dur={0.25} stroke={C.green} /></svg>;
/** An arrow going down into a tray. */
export const Down: React.FC<{ at: number; size?: number }> = ({ at, size = 110 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><Draw d="M5 14v5h14v-5" at={at} stroke={C.ink} /><Draw d="M12 4.5V15" at={at + 0.3} dur={0.4} stroke={C.green} /><Draw d="M8 11l4 4 4-4" at={at + 0.6} dur={0.3} stroke={C.green} /></svg>;
/** A phone showing the real contact page (picture or clip as children, 1170 x 2240). */
export const Phone: React.FC<{ x: number; y: number; w?: number; children: React.ReactNode }> = ({ x, y, w = 330, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w + 20, height: w * 2240 / 1170 + 20, borderRadius: 42, background: C.ink, padding: 10, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(11,11,12,0.18)' }}><div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 33, overflow: 'hidden' }}>{children}</div></div>
);
export const Fill: React.FC<{ src: string; o?: number }> = ({ src, o = 1 }) => <Img src={img(src)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', opacity: o }} />;
/** A plain inbox card. */
export const Inbox: React.FC<{ at: number; style: React.CSSProperties; name: string; children?: React.ReactNode }> = ({ at, style, name, children }) => {
  const p = useT()(at, 0.7);
  return p > 0 ? <div style={{ ...SOFT, overflow: 'hidden', ...style, opacity: Math.min(1, 2 * p), transform: `translateX(${(1 - p) * 260}px)` }}>
    <div style={{ height: 84, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', borderBottom: `1.5px solid ${C.line}`, background: C.warm, fontSize: 30, fontWeight: 600 }}><Icon name="mail" size={44} draw={at + 0.2} />{name}</div>{children}
  </div> : null;
};
