// Check by hand: the page and a checklist, a test enquiry, then the rules of your profession.
import React from 'react';
import { Img } from 'remotion';
import { C, inOut, useT } from '../../lib/ui';
import { Head, Icon, Layer, Note, Rise, SOFT, Tick, Under, usePose } from '../../lib/soft';
import { ST } from '../kit';
import { Bar, Panel, Row, Shot, Swap, img, title } from './shared';

const K = 1000 / 1920; // home page picture, shown 1000 px wide
export const S11: React.FC = () => {
  const s = ST(11), t = useT(), slide = s[4] - 0.4;
  const card = usePose([[0, 1210, 340, 560, 500, 20], [slide, 480, 330, 960, 480, 20, 0.8]]); // the checklist becomes the rules card
  const cue = [s[1] + 0.6, s[1] + 1.15, s[1] + 1.8];
  const spot = (r: number[], i: number) => t(cue[i], 0.05) > 0 && t(s[2] - 0.15, 0.05) < 1 && <div key={i} style={{ position: 'absolute', left: r[0] * K, top: 50 + r[1] * K, width: r[2] * K * t(cue[i], 0.45, inOut), height: r[3] * K, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${C.green}` }} />;
  const cut = t(s[2] + 1.0, 0.9, inOut), gone = t(s[2] + 2.5, 0.5), sent = t(s[3] + 2.0, 0.3);
  return (
    <>
          <Layer until={slide}>
          <div style={{ ...SOFT, left: 150, top: 290, width: 1000, height: 612, overflow: 'hidden' }}>
            <Bar><Swap at={s[3] - 0.2} a="Your website" b="Contact page" /></Bar>
            <Layer until={s[3] - 0.2}><Shot src="site-home" from={0} push={0} />{[[186, 24, 214, 64], [546, 722, 194, 76], [206, 722, 322, 76]].map(spot)}</Layer>
            <Layer from={s[3]}><Shot src="site-contact" from={0} push={0} dy={-70} />{sent > 0 && <div style={{ position: 'absolute', left: 50, top: 494, width: 178 * sent, height: 62, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.green}` }} />}</Layer>
          </div>
          </Layer>
          <Panel at={0.3} style={card}>
            <Layer until={s[2] - 0.15} style={{ padding: '40px 44px' }}>
              <div style={title}>Read every line</div>
              {([['people', 'Names'], ['work', 'Services'], ['phone', 'Phone number']] as const).map(([icon, l], i) => <Row key={l} icon={icon} at={0.45 + i * 0.12} on={cue[i] - 0.15} style={{ marginTop: i ? 40 : 46 }} end={<Tick at={cue[i] + 0.3} />}>{l}</Row>)}
            </Layer>
            <Layer from={s[2] + 0.1} until={s[3] - 0.15} style={{ padding: '40px 44px' }}>
              <div style={title}>Did you give it this?</div>
              <div style={{ position: 'relative', marginTop: 46, padding: '30px 32px', borderRadius: 16, background: '#F4F4EF', fontSize: 31, lineHeight: 1.4, opacity: 1 - 0.75 * gone }}>“They saved us weeks.”<div style={{ fontSize: 26, color: C.mute, marginTop: 8 }}>A happy client</div>
                <div style={{ position: 'absolute', left: 28, top: 51, height: 3, width: 320 * cut, background: C.ink }} />
              </div>
              <Rise at={s[2] + 1.0} style={{ marginTop: 40, fontSize: 31, fontWeight: 500 }}>If not, delete it</Rise>
            </Layer>
            <Layer from={s[3] + 0.1} until={slide} style={{ padding: '40px 44px' }}>
              <div style={title}>One test message</div>
              <Row icon="pen" at={s[3] + 0.5} style={{ marginTop: 40 }} end={<Tick at={s[3] + 2.3} />}>Send it</Row>
              <Row icon="search" at={s[3] + 0.6} on={s[3] + 2.1} style={{ marginTop: 32 }} end={<Tick at={s[3] + 3.9} />}>Find it in Lovable</Row>
              <Rise at={s[3] + 2.2} style={{ marginTop: 32 }}>
                <div style={{ position: 'relative', width: 472, height: 96, overflow: 'hidden', borderRadius: 10, border: `2px solid ${C.green}` }}><Img src={img('lovable-saved-enquiries')} style={{ position: 'absolute', width: 2880 * 0.68, left: -2148 * 0.68, top: -451 * 0.68, maxWidth: 'none' }} /></div>
                <div style={{ marginTop: 16, fontSize: 22, color: C.mute, whiteSpace: 'nowrap' }}>More › Database › contact_submissions</div>
              </Rise>
            </Layer>
            <Layer from={slide + 0.45}>
              <div style={{ position: 'absolute', left: 70, top: 130 }}><Icon name="shield" size={210} draw={slide + 0.5} /></div>
              <div style={{ position: 'absolute', left: 360, right: 50, top: 74 }}>
                <div style={title}>Rules for websites</div>
                <Row icon="people" at={slide + 0.5} style={{ marginTop: 40 }}>Your professional body</Row>
                <Row icon="work" at={slide + 0.6} on={s[4] + 2.6} style={{ marginTop: 32 }} end={<Rise at={s[4] + 4.0} style={{ fontSize: 28, color: C.text2 }}>Strict</Rise>}><Under at={s[4] + 2.9}>Advocates</Under></Row>
                <Row icon="search" at={slide + 0.7} on={s[4] + 4.4} style={{ marginTop: 32, color: C.green }} end={<Tick at={s[4] + 4.9} />}>Check yours first</Row>
              </div>
            </Layer>
          </Panel>
      <Head at={0.05} until={s[2] - 0.15}>Before you publish</Head>
      <Head at={s[2] + 0.2} until={s[3] - 0.15}>Delete what you never gave it</Head>
      <Head at={s[3] + 0.2} until={slide}>Test the contact form</Head>
      <Head at={slide + 0.4}>Check the rules you follow</Head>
      <Note>Illustration, made-up firm</Note>
    </>
  );
};
