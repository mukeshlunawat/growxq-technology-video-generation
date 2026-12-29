import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { C, Cursor, clamp, mix, sans, serif, useT, inOut, back, out4 } from '../../lib/ui';
import { G, ST } from '../kit';

type R = { x: number; y: number; w: number; h: number };
const lerp = (a: R, b: R, t: number): R => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
const abs = (r: R, style?: React.CSSProperties): React.CSSProperties => ({ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, boxSizing: 'border-box', ...style });
const quart = Easing.inOut(Easing.poly(4));
const easeIn = Easing.in(Easing.quad);

const BOX: R = { x: 360, y: 340, w: 1200, h: 470 };
const PAGE: R = { x: 330, y: 250, w: 1260, h: 650 };
const LEFT: R = { x: 370, y: 540, w: 570, h: 326 };
const RIGHT: R = { x: 980, y: 540, w: 570, h: 326 };

const LINES = ['A calm website', 'for a small', 'tax and accounting practice'];
const CHIPS = ['Tax returns', 'Bookkeeping', 'Payroll'];

/** A typed phrase that travels to its block and rolls over into the block's own title. */
const Morph: React.FC<{ from: string; to: string; p: number; x: number; y: number; size: number; font: string; color?: string; w?: number }> = ({ from, to, p, x, y, size, font, color = C.ink, w = 1200 }) => {
  const h = size * 1.3;
  const roll = interpolate(p, [0.3, 0.75], [0, 1], { ...clamp, easing: inOut });
  const line: React.CSSProperties = { height: h, lineHeight: `${h}px`, whiteSpace: 'nowrap', textAlign: 'center' };
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, overflow: 'hidden', fontSize: size, color }}>
      <div style={{ transform: `translateY(${-roll * h}px)` }}>
        <div style={{ ...line, fontFamily: sans, fontWeight: 500 }}>{from}</div>
        <div style={{ ...line, fontFamily: font, fontWeight: font === serif ? 500 : 600 }}>{to}</div>
      </div>
    </div>
  );
};

export const S2: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const st = ST(2);

  // sentence 1: name and address, large; then they step up to the header
  const up = t(st[1] - 0.3, 0.8, quart);
  const addr = 'lovable.dev';
  const typedAddr = Math.round(interpolate(sec, [1.25, 2.35], [0, addr.length], clamp));

  // sentence 2: describe, first version, change
  const boxIn = t(st[1] - 0.05, 0.6);
  const all = LINES.join('').length;
  const typed = Math.round(interpolate(sec, [st[1] + 0.35, st[1] + 2.5], [0, all], clamp));
  const lineText = LINES.map((l, i) => l.slice(0, Math.max(0, typed - LINES.slice(0, i).join('').length)));
  const caretLine = lineText.findIndex((s, i) => s.length < LINES[i].length);
  const make = st[1] + 2.85; // "and it makes a first version"
  const split = t(make, 1.0, quart);
  const block = (i: number) => t(make + 0.72 + i * 0.12, 0.45, back);

  const click = st[1] + 4.45; // "you can change"
  const press = t(click, 0.1) - t(click + 0.1, 0.22);
  const swap = t(click + 0.08, 0.72, quart);
  const green = t(click, 0.22);
  const curIn = t(click - 0.75, 0.7);
  const curOut = t(click + 0.6, 0.7, easeIn);
  const curX = mix(mix(1980, 1270, curIn), 1900, curOut);
  const curY = mix(mix(800, 745, curIn), 1100, curOut);
  const ripple = t(click, 0.5);

  // sentence 3: Neemstone, made-up
  const name = t(st[2] + 0.95, 0.65);
  const tag = t(st[2] + 2.05, 0.45, back);
  const info = (i: number) => t(st[2] + 1.35 + i * 0.3, 0.45);
  const step = (i: number) => t(st[2] + 2.5 + i * 0.55, 0.3, back);

  const arc = Math.sin(Math.PI * swap) * 46;
  const services = lerp(LEFT, RIGHT, swap);
  const contact = lerp(RIGHT, LEFT, swap);
  services.y -= arc;
  contact.y += arc * 0.4;

  const page = lerp(BOX, PAGE, split);
  const boxY = (1 - boxIn) * 900;

  const title = (i: number): [number, number] => [960, BOX.y + 130 + i * 122];
  const to = (i: number, rect: R): [number, number] => {
    const [x, y] = title(i);
    return [mix(x, rect.x + rect.w / 2, split), mix(y, rect.y + 62, split)];
  };
  const head: [number, number] = [960, mix(title(2)[1], mix(422, 476, name), split)];

  const Services = (
    <div style={abs(services, { background: C.paper, borderRadius: 26, transform: `scale(${block(0)})` })}>
      {CHIPS.map((c, i) => (
        <div key={c} style={{ position: 'absolute', left: 40, top: 118 + i * 66, width: 490, height: 56, borderRadius: 30, background: step(i) > 0.3 ? C.green : C.white, color: step(i) > 0.3 ? C.white : C.ink, border: `2px solid ${step(i) > 0.3 ? C.green : C.line2}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 600, transform: `scale(${t(make + 0.8 + i * 0.12, 0.4, back)})` }}>{c}</div>
      ))}
    </div>
  );
  const ink = green > 0.5 ? C.white : C.ink;
  const Contact = (
    <div style={abs(contact, { background: green > 0.5 ? C.green : C.paper, borderRadius: 26, transform: `scale(${block(1) * (1 - 0.04 * press)})`, boxShadow: swap > 0 && swap < 1 ? '0 30px 60px rgba(11,11,12,0.3)' : 'none', color: ink })}>
      {['000 555 0100', '27 Station Road', 'Riverton'].map((line, i) => (
        <div key={line} style={{ position: 'absolute', left: 0, width: '100%', top: 116 + i * 62, height: 60, overflow: 'hidden', textAlign: 'center' }}>
          {name === 0 ? (
            <div style={{ margin: '18px auto 0', width: (i === 0 ? 300 : 380 - i * 60) * t(make + 0.85 + i * 0.12, 0.4), height: 24, borderRadius: 12, background: green > 0.5 ? C.mint : C.line2 }} />
          ) : (
            <div style={{ fontSize: i === 0 ? 46 : 36, fontWeight: i === 0 ? 600 : 500, lineHeight: '60px', transform: `translateY(${(1 - info(i)) * 64}px)` }}>{line}</div>
          )}
        </div>
      ))}
    </div>
  );

  const letters = 'Lovable'.split('');
  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: sans, color: C.ink }}>
      {/* name */}
      <div style={{ position: 'absolute', left: mix(960, 758, up), top: mix(355, 176, up), transform: `translate(-50%, -50%) scale(${mix(1, 0.34, up)})`, display: 'flex', fontFamily: serif, fontSize: 290, lineHeight: '330px', color: C.paper, whiteSpace: 'nowrap' }}>
        {letters.map((l, i) => (
          <span key={i} style={{ display: 'inline-block', transform: `translateY(${(1 - t(i * 0.06, 0.6, out4)) * 70}px)` }}>{l}</span>
        ))}
      </div>
      {/* address */}
      <div style={{ position: 'absolute', left: mix(960, 1140, up), top: mix(635, 178, up), transform: `translate(-50%, -50%) scale(${mix(1, 0.46, up)})`, width: 720, height: 150, borderRadius: 80, background: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 80, fontWeight: 600, whiteSpace: 'pre' }}>
        <svg width={60} height={60} viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth="2.2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2c3 3 4 6.500 4 10s-1 7-4 10c-3-3-4-6.500-4-10s1-7 4-10z" /></svg>
        <div style={{ display: 'flex', alignItems: 'center', width: 470 }}>
          {addr.slice(0, typedAddr)}
          {typedAddr < addr.length && <span style={{ width: 6, height: 84, marginLeft: 4, background: C.green }} />}
        </div>
      </div>

      {/* prompt box that becomes the page */}
      {sec >= st[1] - 0.05 && (
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${boxY}px)`, clipPath: boxY > 0 ? `inset(-200px 0 ${165 + boxY}px 0)` : 'none' }}>
          <div style={abs(page, { background: C.white, borderRadius: 34, boxShadow: '0 30px 80px rgba(0,0,0,0.35)', overflow: 'hidden', border: `${mix(6, 0, split)}px solid ${C.green}` })}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: 58, background: C.paper, transform: `translateY(${(split - 1) * 62}px)` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 34 + i * 38, top: 19, width: 20, height: 20, borderRadius: 10, background: C.line2 }} />)}
            </div>
          </div>
          <div style={{ position: 'absolute', left: BOX.x + 46, top: BOX.y + 24, fontSize: 30, fontWeight: 600, color: C.mute, transform: `scale(${1 - t(make, 0.3, inOut)})`, transformOrigin: 'left center' }}>Your description</div>

          {split === 0 ? (
            lineText.map((s, i) => (
              <div key={i} style={{ position: 'absolute', left: title(i)[0] - 600, width: 1200, top: title(i)[1] - 46, height: 92, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 70, fontWeight: 500, whiteSpace: 'pre' }}>
                {s}
                {(caretLine === i || (caretLine === -1 && i === 2)) && <span style={{ width: 5, height: 78, marginLeft: 6, background: C.green }} />}
              </div>
            ))
          ) : (
            <>
              {Services}
              {Contact}
              <Morph from={LINES[1]} to="Services" p={split} x={to(1, services)[0]} y={to(1, services)[1]} size={mix(70, 54, split)} font={sans} w={560} />
              <Morph from={LINES[0]} to="Contact" p={split} x={to(0, contact)[0]} y={to(0, contact)[1]} size={mix(70, 54, split)} font={sans} color={ink} w={560} />
              <Morph from={LINES[2]} to="Tax and accounting practice" p={split} x={head[0]} y={head[1]} size={mix(70, mix(80, 46, name), split)} font={serif} />
              {name > 0 && (
                <div style={{ position: 'absolute', left: 460, top: 320, width: 1000, height: 126, overflow: 'hidden' }}>
                  <div style={{ textAlign: 'center', fontFamily: serif, fontSize: 138, lineHeight: '122px', transform: `translateY(${(1 - name) * 130}px)` }}>Neemstone</div>
                </div>
              )}
              <div style={{ position: 'absolute', left: 1292, top: 356, padding: '10px 24px', borderRadius: 30, border: `3px solid ${C.green}`, background: C.mint, fontSize: 32, fontWeight: 600, whiteSpace: 'nowrap', transform: `scale(${tag})` }}>Made-up firm</div>
            </>
          )}
        </div>
      )}

      {ripple > 0 && ripple < 1 && (
        <div style={{ position: 'absolute', left: 1270 - 120 * ripple, top: 745 - 120 * ripple, width: 240 * ripple, height: 240 * ripple, borderRadius: '50%', border: `${10 * (1 - ripple)}px solid ${C.white}` }} />
      )}
      {sec > click - 0.75 && curOut < 1 && <Cursor x={curX} y={curY} press={press} size={108} />}

      <div style={{ position: 'absolute', left: 80, top: 865, fontSize: 26, color: 'rgba(239,238,231,0.7)', border: '2px solid rgba(239,238,231,0.4)', borderRadius: 30, padding: '6px 18px', background: G.ground }}>Illustration</div>
    </div>
  );
};
