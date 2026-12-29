// Scene 4, "The hard part". Also exports the desk, the long form and the file heap that scene 5 opens on.
import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, mix, out4, sans, serif, useT } from '../../lib/ui';
import { G } from '../kit';

export const FORM_W = 720;
export const FIELD_Y = [172, 372, 572];
export const DRAFT_Y = [782, 868, 954];
export const LABELS = ['What you do', 'Who you help', 'How you work'];
/** Form pose and length at the end of scene 4 (scene 5 starts here). cx = centre, top = screen y, s = scale, h = unrolled length. */
export const END = { cx: 960, top: 135, s: 0.72, h: 1040 };

export const Tag: React.FC = () => (
  <div style={{ position: 'absolute', left: 80, top: 865, padding: '5px 18px', borderRadius: 30, border: `2px solid ${C.paper}`, color: C.paper, opacity: 0.7, fontFamily: sans, fontSize: 26, lineHeight: '30px', zIndex: 40, background: G.deep }}>Illustration</div>
);

const obj: React.CSSProperties = { position: 'absolute', boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(11,11,12,0.35)' };

/** The desk and the things on it. `jolt` shakes them, `leave` (0..1) pushes them off to the sides. */
export const Desk: React.FC<{ jolt?: number; leave?: number }> = ({ jolt = 0, leave = 0 }) => {
  const l = -760 * leave, r = 760 * leave;
  return (
    <>
      <div style={{ position: 'absolute', left: 84, top: 124, width: 1752, height: 790, borderRadius: 40, background: G.deep }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${l}px, ${jolt}px)` }}>
        {/* mug */}
        <div style={{ ...obj, left: 318, top: 208, width: 78, height: 66, borderRadius: 33, border: `18px solid ${C.paper}` }} />
        <div style={{ ...obj, left: 190, top: 170, width: 150, height: 150, borderRadius: 75, background: C.paper }} />
        <div style={{ position: 'absolute', left: 211, top: 191, width: 108, height: 108, borderRadius: 54, background: C.ink, opacity: 0.85 }} />
        {/* calculator */}
        <div style={{ ...obj, left: 196, top: 512, width: 222, height: 290, borderRadius: 24, background: C.text2, transform: 'rotate(-9deg)', padding: 20 }}>
          <div style={{ height: 62, borderRadius: 10, background: C.line }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 18 }}>
            {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ height: 34, borderRadius: 8, background: i === 11 ? C.green : C.paper }} />)}
          </div>
        </div>
        {/* pen */}
        <div style={{ position: 'absolute', left: 150, top: 410, width: 330, height: 26, transform: 'rotate(17deg)' }}>
          <div style={{ ...obj, left: 0, top: 0, width: 280, height: 26, borderRadius: 13, background: C.green }} />
          <div style={{ position: 'absolute', left: 278, top: 3, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `46px solid ${C.paper}` }} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${r}px, ${-jolt * 0.7}px)` }}>
        {/* in-tray of letters */}
        {[14, 7, 0].map((o, i) => (
          <div key={o} style={{ ...obj, left: 1500 + o, top: 180 + o, width: 250, height: 300, borderRadius: 8, background: [C.line2, C.line, C.warm][i], transform: `rotate(${6 - i * 3}deg)`, padding: 26 }}>
            {i === 2 ? [180, 198, 150, 190, 120, 170, 90].map((w, k) => <div key={k} style={{ height: 10, width: w, background: C.line2, borderRadius: 5, marginBottom: 24 }} />) : null}
          </div>
        ))}
        {/* sticky notes */}
        <div style={{ ...obj, left: 1480, top: 570, width: 160, height: 160, background: C.green, transform: 'rotate(-7deg)' }} />
        <div style={{ ...obj, left: 1610, top: 660, width: 150, height: 150, background: C.paper, transform: 'rotate(8deg)' }}>
          <div style={{ position: 'absolute', left: 16, top: 16, width: 22, height: 22, borderRadius: 11, background: G.amber }} />
          {[96, 70, 84].map((w, k) => <div key={k} style={{ position: 'absolute', left: 24, top: 60 + k * 26, width: w, height: 9, borderRadius: 5, background: C.mute }} />)}
        </div>
      </div>
    </>
  );
};

/** The long paper form. `marks` highlight the three labels, `values` type the answers, `draft` types the website lines. */
export const Form: React.FC<{ cx: number; top: number; s: number; h: number; marks?: number[]; values?: string[]; draft?: React.ReactNode[]; rollY?: number; rollScale?: number; rollTilt?: number; band?: number }> = ({ cx, top, s, h, marks = [0, 0, 0], values = ['', '', ''], draft = [], rollY = 0, rollScale = 1, rollTilt = 0, band = 1 }) => {
  const d = interpolate(h, [40, 1040], [104, 46], clamp);
  return (
    <div style={{ position: 'absolute', left: cx - (FORM_W / 2) * s, top: top + rollY, width: FORM_W, height: h, transform: `scale(${s})`, transformOrigin: 'top left', fontFamily: sans, color: C.ink }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: C.paper, borderRadius: '12px 12px 0 0', boxShadow: '0 30px 60px rgba(11,11,12,0.4)' }}>
        <div style={{ position: 'absolute', left: 44, top: 34, fontFamily: serif, fontWeight: 500, fontSize: 72, lineHeight: '84px', whiteSpace: 'nowrap' }}>About your company</div>
        <div style={{ position: 'absolute', left: 44, top: 130, width: 632, height: 6, background: C.green }} />
        {LABELS.map((label, i) => (
          <div key={label} style={{ position: 'absolute', left: 44, top: FIELD_Y[i], width: 632 }}>
            <div style={{ position: 'absolute', left: -12, top: 0, height: 62, width: 340 * marks[i], background: 'rgba(0,166,130,0.32)', borderRadius: 8 }} />
            <div style={{ position: 'absolute', left: -30, top: 4, width: 9, height: 54 * marks[i], background: C.green, borderRadius: 5 }} />
            <div style={{ position: 'absolute', left: 0, top: 4, fontSize: 46, fontWeight: 600, lineHeight: '54px' }}>{label}</div>
            <div style={{ position: 'absolute', left: 0, top: 72, width: 640, fontSize: 40, lineHeight: '52px', fontWeight: 500, color: C.text2 }}>{values[i]}</div>
            {[124, 176].map((y) => <div key={y} style={{ position: 'absolute', left: 0, top: y, width: 632, height: 3, background: C.line2 }} />)}
          </div>
        ))}
        {DRAFT_Y.map((y, i) => (
          <React.Fragment key={y}>
            <div style={{ position: 'absolute', left: 44, top: y + 2, width: 632, fontSize: 38, lineHeight: '52px', fontWeight: 500, whiteSpace: 'nowrap' }}>{draft[i]}</div>
            <div style={{ position: 'absolute', left: 44, top: y + 58, width: 632, height: 3, background: C.line2 }} />
          </React.Fragment>
        ))}
      </div>
      {/* the roll of paper still to come */}
      <div style={{ position: 'absolute', left: -22, top: h - d * 0.45, width: FORM_W + 44, height: d, borderRadius: d / 2, background: `linear-gradient(${C.white}, ${C.paper} 45%, ${C.line2})`, boxShadow: '0 22px 34px rgba(11,11,12,0.4)', transform: `scale(${rollScale}) rotate(${rollTilt}deg)`, overflow: 'hidden' }}>
        {[0, 1, 2].map((k) => <div key={k} style={{ position: 'absolute', left: 30, right: 30, height: 3, top: ((h * 0.45 + (k * d) / 3) % d), background: C.line2 }} />)}
        {band > 0 ? <div style={{ position: 'absolute', left: FORM_W / 2 + 22 - 45 * band, width: 90 * band, top: 0, bottom: 0, background: C.green }} /> : null}
      </div>
    </div>
  );
};

/** Client files in the heap. x, y = centre on screen with the form centred at 960. */
export const FILES: { x: number; y: number; r: number; label?: string; tone: string }[] = [
  { x: 985, y: 505, r: 9, tone: C.line },
  { x: 800, y: 345, r: -6, label: 'Tax return', tone: C.white },
  { x: 1128, y: 432, r: 5, label: 'Payroll', tone: C.paper },
  { x: 930, y: 770, r: -8, tone: C.line2 },
  { x: 812, y: 576, r: 4, label: 'Audit file', tone: C.warm },
  { x: 1215, y: 764, r: 11, tone: C.line },
  { x: 1112, y: 652, r: -4, label: 'Notice reply', tone: C.white },
  { x: 665, y: 735, r: -13, tone: C.paper },
];
export const FILE_W = 380;
export const FILE_H = 236;

export const ClientFile: React.FC<{ i: number; x: number; y: number; r: number; scale?: number }> = ({ i, x, y, r, scale = 1 }) => {
  const f = FILES[i];
  return (
    <div style={{ position: 'absolute', left: x - FILE_W / 2, top: y - FILE_H / 2, width: FILE_W, height: FILE_H, transform: `rotate(${r}deg) scale(${scale})`, filter: 'drop-shadow(0 18px 22px rgba(11,11,12,0.4))' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 160, height: 46, borderRadius: '16px 16px 0 0', background: C.green }} />
      <div style={{ position: 'absolute', left: 0, top: 24, width: FILE_W, height: FILE_H - 24, borderRadius: '0 18px 18px 18px', background: f.tone, borderTop: `8px solid ${C.green}`, boxSizing: 'border-box' }} />
      {f.label ? <div style={{ position: 'absolute', left: 30, top: 54, fontFamily: sans, fontWeight: 600, fontSize: 44, color: C.ink, whiteSpace: 'nowrap' }}>{f.label}</div> : null}
      {[250, 290, 180].map((w, k) => <div key={k} style={{ position: 'absolute', left: 30, top: (f.label ? 130 : 80) + k * 28, width: w, height: 10, borderRadius: 5, background: C.mute, opacity: 0.35 }} />)}
    </div>
  );
};

export const S4: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const lin = (n: number) => n;
  const accel = Easing.in(Easing.quad);

  // The roll drops on the desk ("one hard part"), its band snaps, then it unrolls ("needs to know all").
  const drop = t(0, 0.8, accel);
  const unrollA = t(2.5, 1.0, inOut);
  const unrollB = t(3.5, 1.7, inOut);
  const more = t(9.45, 3.0, inOut); // "keeps unrolling" while "writing all that takes time"
  const h = mix(mix(mix(40, 190, unrollA), 760, unrollB), END.h, more);
  const s = mix(mix(mix(1.02, 1.12, t(0.8, 1.6, inOut)), 0.95, unrollB), END.s, more);
  const top = mix(mix(mix(190, 210, t(0.8, 1.6, inOut)), 148, unrollB), END.top, more);
  const rollY = mix(150, 0, drop);
  const band = 1 - t(1.55, 0.35, Easing.in(Easing.cubic));

  const lands = [9.55, 10.1, 10.65, 11.1, 11.55, 12.0, 12.45, 12.9];
  const FALL = 0.42;
  const hit = (at: number, amp: number) => (sec >= at && sec < at + 0.45 ? Math.sin((sec - at) * 34) * amp * (1 - (sec - at) / 0.45) : 0);
  const jolt = hit(0.8, 16) + lands.reduce((a, at) => a + hit(at + FALL, 7), 0);

  return (
    <>
      <Desk jolt={jolt} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${jolt * 0.45}px)` }}>
        <Form cx={END.cx} top={top} s={s} h={h} rollY={rollY} rollScale={mix(1.12, 1, drop)} rollTilt={mix(-7, 0, drop)} band={band}
          marks={[t(5.6, 0.45), t(6.75, 0.45), t(7.85, 0.45)]} />
      </div>
      {FILES.map((f, i) => {
        if (sec < lands[i]) return null;
        const p = t(lands[i], FALL, accel);
        const settle = t(lands[i] + FALL, 0.2, lin);
        return <ClientFile key={i} i={i} x={f.x + (1 - p) * (f.x - 960) * 0.8} y={f.y - (1 - p) * (f.y + 260)} r={f.r + (1 - p) * (i % 2 ? 26 : -26)} scale={mix(1.35, 1, p) * (1 - 0.05 * Math.sin(Math.PI * settle) * (1 - out4(settle) * 0.5))} />;
      })}
      <Tag />
    </>
  );
};
