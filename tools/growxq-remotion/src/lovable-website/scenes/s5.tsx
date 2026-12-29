// Scene 5, "Two reasons for ChatGPT". Opens on the buried form of scene 4.
import React from 'react';
import { Easing, useCurrentFrame } from 'remotion';
import { C, back, inOut, mix, out4, sans, serif, useT } from '../../lib/ui';
import { G } from '../kit';
import { ClientFile, DRAFT_Y, Desk, END, FIELD_Y, FILES, Form, Tag } from './s4';

const VALUES = ['Tax returns, bookkeeping and payroll', 'Small businesses and salaried people', 'Plain words, office in Riverton'];
const CHATS = ['Meeting agenda', 'Payroll query', 'Notice reply', 'Newsletter', 'Service list', 'Client letter', 'Engagement note'];
const PIECES: { title: string; line: string }[] = [
  { title: 'Service list', line: 'Returns, books, payroll' },
  { title: 'Client letter', line: 'For your small business' },
  { title: 'Engagement note', line: 'How we work with you' },
];
const PIECE_Y = [232, 462, 692];

const typed = (text: string, p: number) => text.slice(0, Math.round(text.length * p));

export const S5: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const lin = (n: number) => n;
  const accel = Easing.in(Easing.cubic);

  const aside = t(0.05, 1.3, inOut); // the heap slides right, ChatGPT takes the left
  const open = t(3.85, 1.2, inOut); // files lift, form comes forward
  const two = t(13.2, 1.0, inOut); // reason two: form to the middle, credits on the right
  const cx = mix(mix(END.cx, 1360, aside), 1000, two);
  const s = mix(END.s, 0.74, open);
  const top = mix(END.top, 130, open);

  const values = [t(7.95, 1.0, lin), t(9.15, 1.0, lin), t(10.35, 1.1, lin)].map((p, i) => typed(VALUES[i], p));
  // Planning goes on in ChatGPT: the headline is struck through and rewritten.
  const strike = t(14.2, 0.45, inOut);
  const head = sec < 14.75
    ? <span style={{ position: 'relative' }}>{typed('Headline: Tax help in plain words', t(11.55, 0.7, lin))}<span style={{ position: 'absolute', left: 0, top: 26, height: 4, width: `${strike * 100}%`, background: C.ink }} /></span>
    : <span>{typed('Headline: Your tax, made clear', t(14.75, 1.0, lin))}</span>;
  const draft = [head, typed('Services: tax, books, payroll', t(12.15, 0.6, lin)), typed('Contact: 000 555 0100', t(12.7, 0.55, lin))];

  // Past chats scroll by "every day", stopping on the three that describe the firm.
  const chatsIn = t(4.15, 0.7);
  const scroll = t(4.7, 1.7, inOut) * 4 * 110;
  const chatsOut = t(13.1, 0.7, accel);

  const pillIn = [t(2.3, 0.45, back), t(2.55, 0.45, back)];
  const on = [t(3.8, 0.35) * (1 - t(13.2, 0.35)), t(13.2, 0.35)];

  return (
    <>
      <Desk leave={t(0.05, 1.1, accel)} />

      {/* green frame: this planning happens in ChatGPT */}
      {sec >= 13.6 ? (
        <div style={{ position: 'absolute', left: cx - 292, top: 130, width: 584, height: 778, transform: `scale(${mix(1.12, 1, t(13.6, 0.55))})`, borderRadius: 22, border: `6px solid ${C.green}`, boxSizing: 'border-box' }} />
      ) : null}

      <Form cx={cx} top={top} s={s} h={END.h} marks={[1, 1, 1]} values={values} draft={draft} band={0} />

      {/* the heap, lifting away */}
      {FILES.map((f, i) => {
        const at = 3.85 + (FILES.length - 1 - i) * 0.09;
        const p = t(at, 0.7, accel);
        if (p >= 1) return null;
        const dx = cx - END.cx;
        return <ClientFile key={i} i={i} x={f.x + dx + p * (f.x - 960) * 2.2} y={f.y - p * (f.y + 300)} r={f.r + p * (i % 2 ? 30 : -30)} scale={1 + 0.3 * p} />;
      })}

      {/* ChatGPT, in type */}
      <div style={{ position: 'absolute', left: 120, top: 128, height: 170, overflow: 'hidden', display: 'flex', fontFamily: serif, fontWeight: 500, fontSize: 148, lineHeight: '160px', color: C.paper }}>
        {'ChatGPT'.split('').map((ch, i) => <span key={i} style={{ display: 'inline-block', transform: `translateY(${(1 - t(0.8 + i * 0.05, 0.35)) * 190}px)` }}>{ch}</span>)}
      </div>

      {/* the two reasons */}
      {['Knows your firm', 'Can save some credits'].map((label, i) => sec < [2.3, 2.55][i] ? null : (
        <div key={label} style={{ position: 'absolute', left: 124, top: 312 + i * 86, width: mix(72, 500, t(i === 0 ? 7.5 : 14.9, 0.45, inOut)), overflow: 'hidden', height: 72, borderRadius: 40, transform: `scale(${pillIn[i] * (1 + 0.05 * on[i])})`, transformOrigin: 'left center', background: on[i] > 0.5 ? C.green : G.raise, fontFamily: sans, color: on[i] > 0.5 ? C.white : C.paper }}>
          <div style={{ position: 'absolute', left: 6, top: 6, width: 60, height: 60, borderRadius: 30, background: C.paper, color: C.ink, fontFamily: serif, fontSize: 48, lineHeight: '56px', textAlign: 'center', fontVariantNumeric: 'lining-nums' }}>{i + 1}</div>
          <div style={{ position: 'absolute', left: 86, top: 0, lineHeight: '72px', fontSize: 34, fontWeight: 600, whiteSpace: 'nowrap', transform: `translateY(${(1 - t(i === 0 ? 7.55 : 15.0, 0.4)) * 80}px)`, opacity: sec >= (i === 0 ? 7.55 : 15.0) ? 1 : 0 }}>{label}</div>
        </div>
      ))}

      {/* past chats */}
      <div style={{ position: 'absolute', left: 124, top: 486, width: 500, transform: `translateX(${-720 * Math.max(chatsOut, 1 - chatsIn)}px)`, opacity: sec >= 4.15 ? 1 : 0, fontFamily: sans }}>
        <div style={{ color: C.paper, fontSize: 30, fontWeight: 600, marginBottom: 14 }}>Your past chats</div>
        <div style={{ height: 320, overflow: 'hidden' }}>
          <div style={{ transform: `translateY(${-scroll}px)` }}>
            {CHATS.map((c, i) => {
              const k = i - 4;
              const lit = k >= 0 && sec >= 6.8 + k * 0.15;
              return (
                <div key={c} style={{ height: 96, marginBottom: 14, borderRadius: 22, background: lit ? C.paper : G.raise, color: lit ? C.ink : C.paper, border: `3px solid ${lit ? C.green : G.raise}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', fontSize: 34, fontWeight: 500 }}>
                  <div style={{ width: 40, height: 30, borderRadius: 12, background: C.green, flex: 'none' }} />
                  {c}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* reason two: the draft is planned here, in ChatGPT */}
      {sec >= 13.85 ? (
        <div style={{ position: 'absolute', left: 124, top: 548, width: 500, transform: `translateX(${(1 - t(13.85, 0.6)) * -720}px)`, fontFamily: sans, color: C.paper }}>
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 70, lineHeight: '78px' }}>Your draft,<br />planned here</div>
          <div style={{ position: 'absolute', left: 0, top: 190, height: 8, width: 500 * t(14.2, 0.5), background: C.green, borderRadius: 4 }} />
          <div style={{ position: 'absolute', left: 482, top: 176, width: 0, height: 0, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: `30px solid ${C.green}`, transform: `scale(${t(14.6, 0.3, back)})` }} />
        </div>
      ) : null}

      {/* pieces of everyday work slide out of the chats and go into the form */}
      {PIECES.map((p, i) => {
        const outAt = 6.95 + i * 0.18;
        const goAt = [7.6, 8.8, 10.0][i];
        if (sec < outAt || sec >= goAt + 0.55) return null;
        const a = t(outAt, 0.6, out4);
        const b = t(goAt, 0.55, Easing.inOut(Easing.cubic));
        const rowY = 486 + 52 + i * 110 + 48;
        const x = mix(mix(374, 850, a), 1360, b);
        const y = mix(mix(rowY, PIECE_Y[i] + 72, a), top + (FIELD_Y[i] + 100) * s, b);
        const k = mix(mix(0.55, 1, a), 0.25, b);
        return (
          <div key={p.title} style={{ position: 'absolute', left: x - 190, top: y - 72, width: 380, height: 144, transform: `scale(${k}) rotate(${mix(0, [-3, 2, -2][i], a) * (1 - b)}deg)`, background: C.white, borderRadius: 16, borderLeft: `12px solid ${C.green}`, boxSizing: 'border-box', boxShadow: '0 20px 36px rgba(11,11,12,0.4)', fontFamily: sans, color: C.ink, padding: '22px 22px', zIndex: 5 }}>
            <div style={{ fontSize: 36, fontWeight: 600, lineHeight: '46px', whiteSpace: 'nowrap' }}>{p.title}</div>
            <div style={{ fontSize: 28, lineHeight: '46px', color: C.mute, whiteSpace: 'nowrap' }}>{p.line}</div>
          </div>
        );
      })}

      {/* the draft lines get a marker as they are written */}
      {[11.55, 12.15, 12.7].map((at, i) => (
        <div key={at} style={{ position: 'absolute', left: cx - 360 * s + 18 * s, top: top + (DRAFT_Y[i] + 14) * s, width: 8, height: 30 * t(at, 0.3), borderRadius: 4, background: C.green }} />
      ))}

      {/* Lovable credits: built up full, and left alone while the planning goes on */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const at = 13.45 + i * 0.17;
        if (sec < at) return null;
        const p = t(at, 0.45, Easing.in(Easing.quad));
        return (
          <div key={i} style={{ position: 'absolute', left: 1420, top: 624 - i * 56 - (1 - p) * 900, width: 300, height: 92 }}>
            <div style={{ position: 'absolute', left: 0, top: 30, width: 300, height: 62, borderRadius: '50%', background: '#007F64' }} />
            <div style={{ position: 'absolute', left: 0, top: 30, width: 300, height: 31, background: '#007F64' }} />
            <div style={{ position: 'absolute', left: 0, top: 0, width: 300, height: 62, borderRadius: '50%', background: C.green, border: `4px solid ${C.paper}`, boxSizing: 'border-box' }} />
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 1330, top: 738, width: 480, textAlign: 'center', fontFamily: sans, color: C.paper }}>
        <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 68, lineHeight: '74px', whiteSpace: 'nowrap', opacity: sec >= 15.55 ? 1 : 0, transform: `translateY(${(1 - t(15.55, 0.45)) * 60}px)` }}>Lovable credits</div>
        <div style={{ display: 'inline-block', marginTop: 10, padding: '6px 24px', borderRadius: 30, background: G.raise, fontSize: 32, fontWeight: 500, lineHeight: '44px', opacity: sec >= 18.2 ? 1 : 0, transform: `translateY(${(1 - t(18.2, 0.45)) * 60}px)` }}>used up as it works</div>
      </div>
      <Tag />
    </>
  );
};
