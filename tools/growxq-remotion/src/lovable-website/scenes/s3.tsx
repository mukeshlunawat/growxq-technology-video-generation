// Why Lovable: a plain comparison, then the four things it keeps in one place.
import React from 'react';
import { Img } from 'remotion';
import { C, Cursor, inOut, mix, useT } from '../../lib/ui';
import { Head, Icon, Layer, Note, Rise, SOFT, Tick, usePose } from '../../lib/soft';
import { ST } from '../kit';
import { Bar, Row, Shot, img, title } from './shared';

export const S3: React.FC = () => {
  const s = ST(3), t = useT(), all = s[2] - 0.2;
  const cue = [s[3] + 0.1, s[3] + 1.5, s[3] + 4.6, s[3] + 5.9];
  const left = usePose([[0, 160, 400, 560, 360, 20], [0.05, 660, 340, 600, 440, 20, 0.75], [s[1] - 0.5, 330, 340, 600, 440, 20, 0.7]]);
  const box = usePose([[0, 990, 340, 600, 440, 20], [all, 150, 300, 1620, 570, 20]]);
  const arrive = t(s[1] - 0.1, 0.75), press = cue[3] + 0.75;
  const art = [
    <Img src={img('site-phone')} style={{ width: 196, borderRadius: 22, border: `6px solid ${C.ink}`, display: 'block' }} />,
    <div style={{ width: 330, height: 244, borderRadius: 12, overflow: 'hidden' }}><Img src={img('site-contact')} style={{ width: 372, marginLeft: -14, marginTop: -16, display: 'block' }} /></div>,
    <Icon name="shield" size={170} draw={cue[2] + 0.1} />,
    <div style={{ position: 'relative', background: '#2F55E6', color: C.white, borderRadius: 16, padding: '22px 46px', fontSize: 36, fontWeight: 600, transform: `scale(${1 - 0.06 * t(press, 0.12) + 0.06 * t(press + 0.14, 0.2)})` }}>Publish</div>,
  ];
  return (
    <>
      <Layer until={0.02}>
        <div style={{ ...SOFT, left: 800, top: 290, width: 960, height: 590, overflow: 'hidden' }}><Bar>First version</Bar><Shot src="site-home" from={-9} /></div>
        <Head at={-9}>Our example: Neemstone</Head>
      </Layer>
      <Layer until={all}>
        <div style={{ ...SOFT, ...left, overflow: 'hidden' }}>
          <Layer until={0.02} style={{ padding: '36px 40px' }}>
            <div style={title}>Neemstone</div>
            {([['pen', 'Made up for this lesson', 30], ['work', 'Tax and accounting', 24], ['people', 'A small practice', 24]] as const).map(([icon, l, m]) => <Row key={l} icon={icon} at={-9} style={{ marginTop: m }}>{l}</Row>)}
          </Layer>
          <Layer from={0.22} style={{ padding: '40px 46px' }}>
          <div style={title}>ChatGPT and Claude</div>
          <Row icon="pen" at={0.4} style={{ marginTop: 40 }}>Writing</Row>
          <Row icon="search" at={0.55} style={{ marginTop: 32 }}>Research</Row>
          <Row icon="code" at={1.3} style={{ marginTop: 32 }} end={<Tick at={1.9} />}>Web pages too</Row>
          </Layer>
        </div>
      </Layer>
      {arrive > 0 ? (
        <div style={{ ...SOFT, ...box, overflow: 'hidden', borderColor: C.green, opacity: Math.min(1, arrive * 2), transform: `translateX(${(1 - arrive) * 700}px)` }}>
          <Layer until={all + 0.1} style={{ padding: '40px 46px' }}>
            <div style={title}>Lovable</div>
            <Row icon="work" at={s[1] + 0.2} on={s[1] + 1.9} style={{ marginTop: 40 }}>Made for websites</Row>
            <Row icon="mobile" at={s[1] + 0.3} on={s[1] + 3.0} style={{ marginTop: 32 }}>And for apps</Row>
          </Layer>
          {['Phone preview', 'Saved enquiries', 'Security check', 'One Publish button'].map((label, i) => {
            const p = t(cue[i], 0.6), slot = t(all + 0.55 + i * 0.35, 0.5);
            return (
              <div key={label} style={{ position: 'absolute', left: 36 + i * 391, top: 38, width: 375, height: 490 }}>
                <div style={{ position: 'absolute', inset: '0 0 74px 0', borderRadius: 16, border: `2px dashed ${C.line2}`, opacity: slot * (1 - p), display: 'grid', placeItems: 'center' }}><div style={{ opacity: 0.22 }}><Icon name={['mobile', 'mail', 'shield', 'publish'][i]} size={96} draw={all + 0.6 + i * 0.75} /></div></div>
                <div style={{ position: 'absolute', inset: '0 0 74px 0', borderRadius: 16, background: '#F4F4EF', opacity: p, display: 'grid', placeItems: 'center', overflow: 'hidden' }}><div style={{ transform: `translateY(${(1 - p) * 20}px)`, maxHeight: 372, overflow: 'hidden', borderRadius: i === 0 ? '22px 22px 0 0' : 0 }}>{art[i]}</div></div>
                <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 500, opacity: slot, color: p > 0.4 ? C.ink : '#A3A79B' }}>{label}<Tick at={s[4] + 0.2 + i * 0.25} size={30} style={{ marginRight: -42 }} /></div>
              </div>
            );
          })}
          <Rise at={s[3] + 2.9} style={{ ...SOFT, left: 463, top: 372, width: 303, height: 66, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', fontSize: 26, fontWeight: 500 }}><Tick at={s[3] + 3.2} size={30} />Enquiry saved</Rise>
          {sec(t, cue[3] + 0.1) ? <Cursor x={mix(1640, 1420, t(cue[3] + 0.15, 0.6, inOut))} y={mix(520, 262, t(cue[3] + 0.15, 0.6, inOut))} size={46} press={t(press, 0.1) - t(press + 0.15, 0.15)} /> : null}
        </div>
      ) : null}
      <Head at={0.3} until={s[1] - 0.2}>They can build web pages too</Head>
      <Head at={s[1] + 0.2} until={all}>Made for websites and apps</Head>
      <Head at={all + 0.4} until={s[4] - 0.15}>All in one place</Head>
      <Head at={s[4] + 0.2}>Less to figure out</Head>
      <Note>Illustration</Note>
    </>
  );
};
const sec = (t: ReturnType<typeof useT>, at: number) => t(at, 0.05) > 0;
