// Next video, the prompt, and the standard end card.
import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, serif, useT } from '../../lib/ui';
import { Social } from '../../lib/blocks';
import { Head, Icon, Note, Rise, SOFT, Under, usePose } from '../../lib/soft';
import { ST } from '../kit';
import { WIN } from '../screens';
import { Bar, Panel, Row, Shot, Swap, title } from './shared';

const OWN = 'neemstone.example';
export const S13: React.FC = () => {
  const s = ST(13), t = useT(), sec = useCurrentFrame() / 30, end = s[2] - 0.45, swap = 2.75;
  const win = usePose([[0, WIN.x, WIN.y, WIN.w, WIN.h, 20], [0.05, 480, 290, 960, 590, 20, 0.8], [s[1] - 0.25, 200, 290, 960, 590, 20, 0.8]]);
  const out = interpolate(sec, [end, end + 0.35], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }), card = t(end + 0.35, 0.8);
  const typed = OWN.slice(0, Math.round(interpolate(sec, [swap + 0.35, swap + 1.4], [0, OWN.length], clamp)));
  return (
    <>
      {out < 1 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + 0.3 * out})` }}>
          <div style={{ ...SOFT, ...win, overflow: 'hidden' }}>
            <Bar><Swap at={swap} a="neemstone-riverton-tax-accounting.lovable.app" b={<span style={{ color: C.ink, fontWeight: 600 }}><Under at={swap + 1.5}>{typed}</Under></span>} /></Bar>
            <Shot src="site-home" from={0} />
          </div>
          <Panel at={s[1]} style={{ left: 1220, top: 380, width: 500, height: 410, borderColor: C.green }}>
            <div style={{ padding: '42px 44px' }}>
              <Icon name="pen" size={64} draw={s[1] + 0.3} />
              <div style={{ ...title, marginTop: 24 }}>The website prompt</div>
              <Row icon="search" at={s[1] + 0.8} style={{ marginTop: 34 }}>In the description</Row>
              <Rise at={s[1] + 1.4} style={{ marginTop: 24, fontSize: 28, color: C.text2 }}>Also at growxq.com</Rise>
            </div>
          </Panel>
          <Head at={0.5} until={s[1] - 0.2}>Next: your own web address</Head>
          <Head at={s[1] + 0.2}>Now build yours</Head>
          <Note>Illustration, made-up firm</Note>
        </div>
      ) : null}
      {card > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: card, transform: `scale(${0.86 + 0.14 * card})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44, paddingBottom: 60, boxSizing: 'border-box' }}>
          <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 460 }} />
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 56, color: C.ink }}>Follow GrowXQ for the next lesson</div>
          <div style={{ display: 'flex', gap: 52 }}>{(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => <Rise key={n} at={end + 0.9 + i * 0.25}><Social name={n} color={C.ink} size={62} /></Rise>)}</div>
        </div>
      ) : null}
    </>
  );
};
