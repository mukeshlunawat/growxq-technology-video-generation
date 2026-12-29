// Scene 13, "Close": the search from the opening with Neemstone in the gap, an address plate that turns over into the end card.
import React from 'react';
import { Easing, Img, staticFile, useCurrentFrame } from 'remotion';
import { Social } from '../../lib/blocks';
import { C, sans, serif } from '../../lib/ui';
import { G, ST } from '../kit';

const io = Easing.inOut(Easing.cubic);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const prog = (t: number, at: number, dur: number, e: (n: number) => number = io) => e(clamp01((t - at) / dur));
const out = Easing.out(Easing.cubic);
const pop = (t: number, at: number) => prog(t, at, 0.45, Easing.out(Easing.back(1.7)));
const paper: React.CSSProperties = { background: C.paper, borderRadius: 22, boxShadow: '0 30px 70px rgba(4,42,35,0.55)' };

// Same search box, query and cards as the opening scene.
const Search: React.FC<{ t: number }> = ({ t }) => {
  const query = 'Neemstone Riverton';
  const typed = query.slice(0, Math.round(lerp(7, query.length, prog(t, 0, 0.8, (n) => n))));
  const land = prog(t, 0.55, 0.85, out); // the finished page travels into the gap
  const hit = prog(t, 1.35, 0.5);
  const rise = (at: number) => `translateY(${(1 - prog(t, at, 0.6, out)) * 500}px)`;
  return (
    <div style={{ position: 'absolute', left: 290, top: 136, width: 950, color: C.ink, fontFamily: sans }}>
      <div style={{ height: 112, borderRadius: 70, background: C.white, boxShadow: '0 30px 70px rgba(4,42,35,0.55)', display: 'flex', alignItems: 'center', padding: '0 44px', gap: 28, fontSize: 52, fontWeight: 500, whiteSpace: 'pre' }}>
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="2.8" strokeLinecap="round"><circle cx="10" cy="10" r="7" /><path d="M15.5 15.5L21 21" /></svg>
        <span>{typed}</span>
        <span style={{ width: 5, height: 60, background: C.green, marginLeft: -20 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 140, width: 950, height: 340, borderRadius: 30, border: `6px dashed ${C.green}`, background: G.deep, boxSizing: 'border-box' }} />
      <div style={{ position: 'absolute', left: lerp(160, 0, land), top: lerp(800, 140, land), width: 950, height: 340, ...paper, borderRadius: 30, transform: `rotate(${(1 - land) * 7}deg)`, border: `${8 * hit}px solid ${C.green}`, boxSizing: 'border-box' }}>
        <div style={{ position: 'absolute', left: 22, top: 20, width: 340, height: 284, overflow: 'hidden', borderRadius: 12 }}>
          <Img src={staticFile('footage/site-home.png')} style={{ position: 'absolute', left: -170 * (340 / 980), top: 0, width: 1920 * (340 / 980), maxWidth: 'none' }} />
        </div>
        <div style={{ position: 'absolute', left: 396, top: 72, fontFamily: serif, fontWeight: 500, fontSize: 82, lineHeight: 1 }}>Neemstone</div>
        <div style={{ position: 'absolute', left: 398, top: 188, fontSize: 30, fontWeight: 600, color: C.mute, whiteSpace: 'nowrap' }}>Tax · Bookkeeping · Payroll</div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 506, width: 950, height: 134, borderRadius: 26, background: C.warm, transform: rise(0.05) }}>
        <div style={{ position: 'absolute', left: 36, top: 31, width: 72, height: 72, borderRadius: 18, background: C.line2 }} />
        <div style={{ position: 'absolute', left: 140, top: 24, fontSize: 46, fontWeight: 600 }}>Another firm</div>
        <div style={{ position: 'absolute', left: 143, top: 92, width: 460, height: 16, borderRadius: 8, background: C.line2 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 664, width: 950, height: 100, borderRadius: 24, background: C.warm, transform: rise(0.2) }}>
        <div style={{ position: 'absolute', left: 36, top: 24, width: 52, height: 52, borderRadius: 14, background: C.line }} />
        <div style={{ position: 'absolute', left: 140, top: 28, width: 280, height: 18, borderRadius: 9, background: C.line2 }} />
        <div style={{ position: 'absolute', left: 140, top: 62, width: 480, height: 13, borderRadius: 7, background: C.line }} />
      </div>
    </div>
  );
};

/** Text that rolls from one line to the next, like a split-flap board. */
const Roll: React.FC<{ p: number; h: number; from: React.ReactNode; to: React.ReactNode; style: React.CSSProperties }> = ({ p, h, from, to, style }) => (
  <div style={{ position: 'absolute', height: h, overflow: 'hidden', whiteSpace: 'nowrap', textAlign: 'center', lineHeight: `${h}px`, ...style }}>
    <div style={{ transform: `translateY(${-p * h}px)` }}><div style={{ height: h }}>{from}</div><div style={{ height: h }}>{to}</div></div>
  </div>
);

const PLATE_W = 640;
const PLATE_H = 340;

const PlateFace: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(13);
  const write = prog(t, s[0] + 3.4, 0.9, (n) => n); // "your own web address"
  const roll = prog(t, s[1] + 0.5, 0.55); // "Grab the prompt"
  const addr = 'your own address';
  const screw = (x: number, y: number) => <div style={{ position: 'absolute', left: x, top: y, width: 18, height: 18, borderRadius: 9, background: C.line2 }} />;
  return (
    <div style={{ position: 'absolute', width: PLATE_W, height: PLATE_H, ...paper, border: `6px solid ${C.green}`, boxSizing: 'border-box', color: C.ink }}>
      {screw(20, 20)}{screw(590, 20)}{screw(20, 290)}{screw(590, 290)}
      <Roll p={roll} h={60} style={{ left: 20, right: 20, top: 50, fontFamily: sans, fontWeight: 600, fontSize: 36, color: C.mute }} from="Next video" to="Prompt in the description" />
      <Roll p={roll} h={120} style={{ left: 20, right: 20, top: 144, fontFamily: serif, fontWeight: 500, fontSize: 74 }} from={<span style={{ display: 'inline-block', clipPath: `inset(0 ${(1 - write) * 100}% 0 0)` }}>{addr}</span>} to="growxq.com" />
      <div style={{ position: 'absolute', left: 120, top: 272, width: 388 * (roll > 0.5 ? 1 : write), height: 8, borderRadius: 4, background: C.green }} />
    </div>
  );
};

/** "Build yours": the prompt's lines rearrange into the blocks of a page. */
const Prompt: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(13);
  const rise = prog(t, s[1] + 0.7, 0.6, out); // "from the description"
  const leave = prog(t, s[2] - 0.5, 0.4, Easing.in(Easing.cubic));
  const build = s[1] + 2.15; // "build yours"
  // [line x, y, w, h] -> [block x, y, w, h]
  const parts: [number[], number[], string][] = [
    [[44, 130, 390, 18], [36, 104, 448, 44], C.ink],
    [[44, 180, 430, 18], [36, 166, 448, 150], C.green],
    [[44, 230, 350, 18], [36, 334, 216, 108], C.line2],
    [[44, 280, 410, 18], [268, 334, 216, 108], C.line2],
    [[44, 330, 300, 18], [36, 460, 448, 40], C.mute],
  ];
  if (rise <= 0 || leave >= 1) return null;
  return (
    <div style={{ position: 'absolute', left: 1120 + leave * 900, top: 230 + (1 - rise) * 800, width: 520, height: 540, ...paper }}>
      <div style={{ position: 'absolute', left: 40, top: 30, fontFamily: serif, fontWeight: 500, fontSize: 52, color: C.ink }}>{t < build + 0.2 ? 'The prompt' : 'Your site'}</div>
      {parts.map(([a, b, color], i) => {
        const p = prog(t, build + i * 0.09, 0.5, Easing.out(Easing.back(1.2)));
        const typed = prog(t, s[1] + 1.15 + i * 0.16, 0.3);
        const [x, y, w, h] = a.map((v, k) => lerp(v, b[k], p));
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: w * typed, height: h, borderRadius: 10, background: p > 0.02 ? color : C.line2 }} />;
      })}
    </div>
  );
};

const CARD_W = 1440;
const CARD_H = 750;

const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(13);
  return (
    <div style={{ position: 'absolute', width: CARD_W, height: CARD_H, boxSizing: 'border-box', borderRadius: 40, background: G.deep, border: `4px solid ${C.green}`, boxShadow: '0 40px 90px rgba(11,11,12,0.45)' }}>
      <Img src={staticFile('growxq-logo-on-dark.svg')} style={{ position: 'absolute', left: (CARD_W - 560) / 2 - 4, top: 130, width: 560 }} />
      <div style={{ position: 'absolute', left: 0, width: '100%', top: 368, textAlign: 'center', fontFamily: serif, fontWeight: 500, fontSize: 72, color: C.paper }}>Follow GrowXQ for the next lesson</div>
      <div style={{ position: 'absolute', left: 0, width: '100%', top: 540, display: 'flex', justifyContent: 'center', gap: 90 }}>
        {(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => {
          const p = pop(t, s[2] + 0.8 + i * 0.45);
          return <div key={n} style={{ transform: `translateY(${(1 - p) * 60}px) scale(${p})`, width: 92, height: 92 }}><Social name={n} size={92} /></div>;
        })}
      </div>
    </div>
  );
};

export const S13: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const s = ST(13);
  const drop = prog(t, s[0] + 1.8, 0.8, Easing.out(Easing.back(1.3))); // the plate comes in: "give it your own web address"
  const move = prog(t, s[1] - 0.35, 0.75, Easing.inOut(Easing.poly(4))); // the list leaves, the plate takes the stage
  const flip = prog(t, s[2] - 0.45, 0.95);
  const next = pop(t, 0.7);
  // plate centre and width: beside the list, then centre left, then the whole card
  const cx = lerp(lerp(lerp(2250, 1545, drop), 620, move), 960, flip);
  const cy = lerp(lerp(440, 500, move), 525, flip);
  const w = lerp(lerp(520, 860, move), CARD_W, flip);
  const h = lerp((w / PLATE_W) * PLATE_H, CARD_H, flip);
  const angle = 180 * flip;
  const back = angle > 90;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {move < 1 ? <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 915, overflow: 'hidden', transform: `translateX(${-1500 * move}px)` }}><Search t={t} /></div> : null}
      {/* "In the next video": the tag lands where the plate will hang */}
      {drop < 0.5 && next > 0 ? (
        <div style={{ position: 'absolute', left: 1395, top: 390, width: 300, height: 92, borderRadius: 50, background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${next}) translateY(${drop * 500}px)` }}>Next video</div>
      ) : null}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 915, overflow: 'hidden' }}><Prompt t={t} /></div>
      {drop > 0 ? (
        <div style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, perspective: 2600 }}>
          <div style={{ width: w, height: h, transform: `rotateX(${back ? angle - 180 : angle}deg)` }}>
            <div style={{ transformOrigin: '0 0', transform: back ? `scale(${w / CARD_W}, ${h / CARD_H})` : `scale(${w / PLATE_W}, ${h / PLATE_H})` }}>
              {back ? <EndCard t={t} /> : <PlateFace t={t} />}
            </div>
          </div>
        </div>
      ) : null}
      {flip <= 0 ? <div style={{ position: 'absolute', left: 80, top: 865, height: 44, lineHeight: '42px', padding: '0 20px', borderRadius: 24, border: '2px solid rgba(239,238,231,0.45)', color: 'rgba(239,238,231,0.7)', background: G.ground, fontFamily: sans, fontSize: 26 }}>Illustration</div> : null}
    </div>
  );
};
