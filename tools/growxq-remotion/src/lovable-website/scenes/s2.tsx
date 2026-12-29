// What Lovable is: its real start page, a plain description beside it, and the page that comes back.
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { C, clamp } from '../../lib/ui';
import { Head, Layer, Note, SOFT, Under, usePose } from '../../lib/soft';
import { ST } from '../kit';
import { Bar, Panel, Row, Shot, Swap, title } from './shared';

const ASK = 'A calm website for a small tax and accounting practice.';
export const S2: React.FC = () => {
  const s = ST(2), sec = useCurrentFrame() / 30, made = 6.6;
  const n = Math.round(interpolate(sec, [s[1] + 0.5, made - 0.35], [0, ASK.length], clamp));
  const win = usePose([[0, 480, 290, 960, 590, 20], [s[1] - 0.25, 800, 290, 960, 590, 20, 0.8]]);
  return (
    <>
      <div style={{ ...SOFT, ...win, overflow: 'hidden' }}>
        <Bar><Swap at={made} a={<Under at={1.7}>lovable.dev</Under>} b="First version" /></Bar>
        <Layer until={made}><Shot src="lovable-start" from={0.3} origin="50% 15%" push={0.05} /></Layer>
        <Layer from={made + 0.2}><Shot src="site-home" from={made} /></Layer>
      </div>
      <Panel at={s[1]} from={-560} style={{ left: 160, top: 400, width: 560, height: 360 }}>
        <Layer until={s[2] - 0.15} style={{ padding: '36px 40px' }}>
          <div style={{ fontSize: 24, color: C.mute }}>You describe it</div>
          <div style={{ marginTop: 22, fontSize: 36, lineHeight: 1.4, fontWeight: 500 }}>{ASK.slice(0, n)}<span style={{ borderLeft: `2.5px solid ${C.green}`, marginRight: -2.5 }} /><span style={{ opacity: 0 }}>{ASK.slice(n)}</span></div>
        </Layer>
        <Layer from={s[2] + 0.1} style={{ padding: '36px 40px' }}>
          <div style={title}>Neemstone</div>
          <Row icon="pen" at={s[2] + 0.3} on={s[2] + 2.2} style={{ marginTop: 30 }}>Made up for this lesson</Row>
          <Row icon="work" at={s[2] + 0.4} on={s[2] + 2.7} style={{ marginTop: 24 }}>Tax and accounting</Row>
          <Row icon="people" at={s[2] + 0.5} on={s[2] + 3.6} style={{ marginTop: 24 }}>A small practice</Row>
        </Layer>
      </Panel>
      <Head at={0.05} until={s[1] - 0.2}>Lovable</Head>
      <Head at={s[1] + 0.2} until={made - 0.05}>You say it in plain English</Head>
      <Head at={made + 0.35} until={s[2] - 0.15}>It builds a first version</Head>
      <Head at={s[2] + 0.2}>Our example: Neemstone</Head>
      <Note>Illustration</Note>
    </>
  );
};
