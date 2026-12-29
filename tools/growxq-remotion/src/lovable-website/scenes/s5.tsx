// ChatGPT, for two reasons. Starts on part 4's last frame: same sheet, same panel, new contents.
import React from 'react';
import { C, inOut, useT } from '../../lib/ui';
import { Head, Icon, Layer, Note, Rise, SOFT } from '../../lib/soft';
import { ST } from '../kit';
import { title } from './shared';
import { Busy, DOC, SIDE, Sheet, Today, rowY } from './doc';

const CHATS: [string, string][] = [['work', 'Service list'], ['people', 'Welcome letter'], ['pen', 'How we work']];
export const S5: React.FC = () => {
  const s = ST(5), t = useT(), fill = [7.0, 7.9, 8.8];
  const used = (i: number) => t(s[3] + 3.9 + i * 0.45, 0.35);
  return (
    <>
      {CHATS.map(([, l], i) => <div key={l} style={{ position: 'absolute', right: 1920 - SIDE.left, top: DOC.top + rowY(i) + 44, height: 3, width: (SIDE.left - DOC.left - DOC.width) * t(fill[i] - 0.35, 0.5, inOut), background: C.green, opacity: 1 - t(s[3] - 0.2, 0.25) }} />)}
      <Sheet line={-9} left={DOC.left} labels={[-2, -2, -2]} fill={fill} draft={s[2] + 0.1} />
      <div style={{ ...SOFT, ...SIDE, overflow: 'hidden' }}>
        <Layer until={0.1}><Today at={-9} /></Layer>
        <Layer from={0.4} until={s[3] - 0.15} style={{ padding: '38px 44px' }}>
          <div style={title}>ChatGPT</div>
          <Layer until={s[1] + 0.05}>{['It may know your firm', 'It can save some credits'].map((l, i) => { const p = t(0.55 + i * 0.9, 0.55); return <div key={l} style={{ position: 'absolute', left: 44, top: rowY(i) + 14, display: 'flex', alignItems: 'center', gap: 24, fontSize: 31, fontWeight: 500, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}><span style={{ width: 54, height: 54, borderRadius: 27, background: C.mint, color: C.green, display: 'grid', placeItems: 'center', fontWeight: 600 }}>{i + 1}</span>{l}</div>; })}</Layer>
          {CHATS.map(([icon, l], i) => {
            const p = t(s[1] + 0.3 + i * 0.45, 0.55), on = t(fill[i] - 0.35, 0.3) > 0.5;
            return <div key={l} style={{ position: 'absolute', left: 44, right: 44, top: rowY(i) - 4, height: 100, boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${on ? C.green : C.line}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', fontSize: 31, fontWeight: 500, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}><Icon name={icon} size={42} draw={s[1] + 0.4 + i * 0.45} />{l}<span style={{ marginLeft: 'auto', fontSize: 26, fontWeight: 400, color: C.text2 }}>Past chat</span></div>;
          })}
        </Layer>
        <Layer from={s[3] + 0.15} style={{ padding: '38px 44px' }}>
          <div style={title}>Lovable credits</div>
          <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: 'repeat(5, 72px)', gap: '30px 42px' }}>
            {Array.from({ length: 10 }, (_, i) => { const p = t(s[3] + 0.5 + i * 0.07, 0.4), u = i > 5 ? used(9 - i) : 0; return <div key={i} style={{ width: 72, height: 72, borderRadius: 36, boxSizing: 'border-box', border: `2.5px solid ${u > 0.5 ? C.line2 : C.green}`, background: u > 0.5 ? 'transparent' : C.mint, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }} />; })}
          </div>
          <Rise at={s[3] + 3.9} style={{ marginTop: 56, fontSize: 31, fontWeight: 500 }}>Used up as Lovable works</Rise>
          <Rise at={s[3] + 4.2} style={{ marginTop: 18, fontSize: 28, color: C.text2 }}>Plan first, and you may need fewer</Rise>
        </Layer>
      </div>
      <Busy at={-2} until={0.05} />
      <Head at={0.5} until={s[1] - 0.1}>ChatGPT can help</Head>
      <Head at={s[1] + 0.2} until={s[2] - 0.1}>1. It may already know your firm</Head>
      <Head at={s[2] + 0.2} until={s[3] - 0.15}>So it can write the draft</Head>
      <Head at={s[3] + 0.2}>2. It can save you some credits</Head>
      <Note>Illustration</Note>
    </>
  );
};
