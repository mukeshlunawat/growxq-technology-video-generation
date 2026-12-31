// Scenes 6 to 9: Lovable and Publish, the test, staying safe, the close.
import React from 'react';
import { Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, sans, serif, useT } from '../../lib/ui';
import { Social } from '../../lib/blocks';
import { Head, Icon, Layer, Note, Rise, SOFT, Tick, Under } from '../../lib/soft';
import { ST } from '../kit';
import { Cover, Mark, Step, Win } from '../screens';
import { Arrow, Cabinet, Down, Helper, Key, Letter, Phone, img, useSec } from './art';

export const S6: React.FC = () => {
  const s = ST(6), t = useT(), sec = useSec(), host = s[4] - 0.2;
  return (
    <>
      <Win n={6} gone={[[host, 99]]}>
        <Cover n={6} at={2.6} until={6.9} r={[328, 846, 312, 86]} style={{ background: C.mint, border: `2.5px solid ${C.green}`, borderRadius: 10, fontSize: 24, fontWeight: 600, color: C.ink }}>Your web app address</Cover>
        <Mark n={6} at={s[1] + 1.8} until={10.9} r={[320, 676, 346, 154]} fill={false} />
      </Win>
      <Step n={4} until={s[2] - 0.2}>Ask Lovable</Step><Step n={5} at={s[2]}>Put the change live</Step>
      <Layer from={host + 0.25}>
        {([['Download the ZIP', 'GitHub, where your website files are', 'work', 330, s[4] + 1.9], ['Redeploy', 'Hostinger, puts them online again', 'publish', 1010, s[4] + 4.4]] as [string, string, string, number, number][]).map(([a, b, ic, x, at], i) => { const p = t(host + 0.3 + i * 0.2, 0.5), on = t(at, 0.4); return <div key={a} style={{ ...SOFT, left: x, top: 380, width: 580, height: 360, borderColor: on > 0.5 ? C.green : C.line, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: p * (0.45 + 0.55 * on) }}>{i ? <Icon name={ic} size={110} draw={at - 0.4} /> : <Down at={at - 0.4} />}<span style={{ fontSize: 38, fontWeight: 600 }}>{a}</span><span style={{ fontSize: 28, color: C.text2 }}>{b}</span></div>; })}
        <Arrow x={910} y={540} w={100} at={s[4] + 3.8} dur={0.5} />
      </Layer>
      <Head at={host + 0.35}>If your site is on Hostinger</Head>
      {sec < host ? <Note>{sec >= 6.9 && sec < 10.9 ? 'Real recording, wait shortened' : 'Real recording, web app address hidden'}</Note> : sec > host + 0.3 ? <Note>Illustration, same steps as part two</Note> : null}
    </>
  );
};

const CHIPS = ['The Sheet', 'Your alert', 'Their reply'];
export const S7: React.FC = () => {
  const s = ST(7), t = useT(), sec = useSec(), three = s[1] + 1.35, sheet = s[2] - 0.9, alert = s[3] - 0.2, reply = s[4] - 0.2, m = t(three, 0.8, inOut), tap = (sec - 5.31) / 0.45;
  return (
    <>
      <Phone x={785 - 535 * m} y={272}>
        <OffthreadVideo muted src={staticFile('footage/phone-clip.mp4')} style={{ position: 'absolute', left: 0, top: 0, width: '100%' }} />
        {tap > 0 && tap < 1 ? <div style={{ position: 'absolute', left: 165 - 45 * tap, top: 412 - 45 * tap, width: 90 * tap, height: 90 * tap, borderRadius: '50%', border: '3px solid #fff', opacity: 1 - tap }} /> : null}
      </Phone>
      {CHIPS.map((c, i) => { const p = t(three + 0.5 + i * 0.2, 0.5), on = [sheet + 0.6, alert, reply][i]; return <div key={c} style={{ ...SOFT, left: 690 + i * 340, top: 280, width: 310, height: 76, borderRadius: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 30, fontWeight: 600, opacity: p, transform: `translateX(${(1 - p) * 60}px)`, borderColor: t(on, 0.3) > 0.5 ? C.green : C.line }}>{t(on + 1.3, 0.3) > 0 ? <Tick at={on + 1.3} size={38} /> : <span style={{ width: 34, height: 34, borderRadius: 19, border: `2px solid ${C.line2}`, boxSizing: 'border-box' }} />}{c}</div>; })}
      {t(sheet - 0.5, 0.6) > 0 ? <div style={{ ...SOFT, left: 690, top: 390, width: 990, height: 476, overflow: 'hidden', opacity: t(sheet - 0.5, 0.4), transform: `translateX(${(1 - t(sheet - 0.5, 0.7)) * 200}px)` }}>
        <Layer until={alert}><Img src={img('row-first.png')} style={{ position: 'absolute', left: 0, top: 0, width: 990 }} /><Sequence from={Math.round(sheet * 30)} layout="none"><OffthreadVideo muted src={staticFile('footage/row-clip.mp4')} style={{ position: 'absolute', left: 0, top: 0, width: 990 }} /></Sequence>
          <div style={{ position: 'absolute', left: 160, top: 61, width: 38.5, height: 26, background: '#fff' }} /><div style={{ position: 'absolute', left: 338.5, top: 61, width: 136, height: 26, background: '#fff' }} />
          {sec >= sheet + 1.03 ? <><div style={{ position: 'absolute', left: 342, top: 62, width: 132, height: 26, overflow: 'hidden', fontFamily: 'Arial', fontSize: 18.2, fontWeight: 400, lineHeight: '26px', whiteSpace: 'nowrap', color: '#000' }}>rohan.mehta@example.com</div><div style={{ position: 'absolute', left: 61, top: 60, height: 31, width: 900 * t(sheet + 1.3, 0.6, inOut), border: `3px solid ${C.green}`, borderRadius: 6, boxSizing: 'border-box' }} /></> : null}</Layer>
        <Layer from={alert + 0.25} until={reply}><Img src={img('mail-alert.png')} style={{ position: 'absolute', left: -30, top: 14, width: 1010 }} /></Layer>
        <Layer from={reply + 0.25}><Img src={img('mail-reply.png')} style={{ position: 'absolute', left: -30, top: 14, width: 1010 }} /></Layer>
      </div> : null}
      <Rise at={s[4] + 3.0} style={{ position: 'absolute', left: 690, width: 990, top: 884, textAlign: 'center', fontFamily: sans, fontSize: 28, fontWeight: 600, color: C.ink }}><Under at={s[4] + 3.7}>Missing? Look in spam</Under></Rise>
      <Step n={6}>Test it</Step>
      <Head at={-1} until={three}>Play the visitor</Head><Head at={three + 0.4}>Check three places</Head>
      <Note>{sec < three ? 'Real recording in a phone-size window' : 'Real test, made-up addresses'}</Note>
    </>
  );
};

const JUNK = ['Buy 10,000 followers now', 'You have won a prize', 'Cheap loans, click here', 'Rank first on Google'];
const Field: React.FC<{ l: string; at: number; h?: number }> = ({ l, at, h = 64 }) => <Rise at={at} style={{ marginBottom: 20 }}><div style={{ fontSize: 26, fontWeight: 600, marginBottom: 8 }}>{l}</div><div style={{ height: h, borderRadius: 12, border: `1.5px solid ${C.line2}`, background: C.warm }} /></Rise>;
export const S8: React.FC = () => {
  const s = ST(8), t = useT(), sec = useSec(), rec = s[2] - 0.25, ask = s[3] - 0.25, rules = s[4] - 0.25, forms = s[5] - 0.25, share = s[3] + 2.9, mb = t(s[1] - 0.1, 0.8, inOut), mf = t(share - 0.2, 0.8, inOut);
  return (
    <>
      <Layer until={rec}>
        <div style={{ ...SOFT, left: 660 - 330 * mb, top: 320, width: 600, height: 500, padding: '30px 36px', opacity: t(0.05, 0.4) }}><div style={{ fontSize: 30, fontWeight: 600, marginBottom: 22 }}>Your enquiries</div>
          {JUNK.map((j, i) => { const p = t(0.3 + i * 0.5, 0.45); return <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 20, height: 92, borderTop: `1.5px solid ${C.line}`, fontSize: 29, color: C.text2, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}><Icon name="mail" size={38} />{j}</div>; })}</div>
        {t(s[1], 0.7) > 0 ? <div style={{ ...SOFT, left: 990, top: 420, width: 600, height: 300, padding: '46px 44px', opacity: Math.min(1, 2 * t(s[1], 0.7)), transform: `translateX(${(1 - t(s[1], 0.7)) * 500}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, border: `1.5px solid ${C.line2}`, borderRadius: 12, padding: '26px 28px', fontSize: 32, fontWeight: 500 }}><span style={{ width: 46, height: 46, borderRadius: 8, border: `2px solid ${C.line2}`, display: 'grid', placeItems: 'center' }}><Tick at={s[1] + 3.6} size={38} /></span>I’m not a robot</div>
          <Rise at={s[1] + 2.7} style={{ marginTop: 32, fontSize: 28, color: C.text2, textAlign: 'center' }}><Under at={s[1] + 3.2}>Not included in these steps</Under></Rise></div> : null}
      </Layer>
      <Layer from={rec + 0.25} until={ask}>
        <div style={{ ...SOFT, left: 400, top: 290, width: 1120, height: 566, overflow: 'hidden', opacity: t(rec + 0.25, 0.5), transform: `translateY(${(1 - t(rec + 0.25, 0.6)) * 16}px)` }}><Img src={img('mail-reply.png')} style={{ position: 'absolute', left: -20, top: 24, width: 1160 }} />
          {[[350, 301, 158, s[2] + 2.1, 0.7], [513, 301, 216, s[2] + 3.8, 0.8], [80, 331, 94, s[2] + 4.6, 0.4]].map(([x, y, w, a, d], i) => <div key={i} style={{ position: 'absolute', left: x, top: y, height: 3, borderRadius: 2, background: C.green, width: w * t(a, d, inOut) }} />)}</div>
      </Layer>
      <Layer from={ask + 0.25} until={rules}>
        <div style={{ ...SOFT, left: 680 - 350 * mf, top: 310, width: 560, height: 540, padding: '42px 46px', opacity: t(ask + 0.25, 0.4) }}><Field l="Name" at={s[3] + 0.9} /><Field l="Email" at={s[3] + 1.4} /><Field l="Message" at={s[3] + 1.9} h={150} /></div>
        {t(share, 0.7) > 0 ? <div style={{ ...SOFT, left: 950, top: 310, width: 640, height: 528, overflow: 'hidden', opacity: Math.min(1, 2 * t(share, 0.7)), transform: `translateX(${(1 - t(share, 0.7)) * 500}px)` }}><Img src={img('share.png')} style={{ width: 640, display: 'block' }} />
          <div style={{ position: 'absolute', left: 22, top: 348, height: 66, width: 420 * t(share + 0.7, 0.5, inOut), border: `3px solid ${C.green}`, borderRadius: 10, boxSizing: 'border-box' }} /></div> : null}
      </Layer>
      <Layer from={rules + 0.25} until={forms}>
        <Rise at={rules + 0.3} style={{ ...SOFT, left: 560, top: 380, width: 800, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, fontSize: 36, fontWeight: 600 }}><Icon name="shield" size={130} draw={rules + 0.4} /><Under at={s[4] + 1.2}>Your professional body’s website rules</Under></Rise>
      </Layer>
      <Layer from={forms + 0.25}>
        <div style={{ ...SOFT, left: 640, top: 290, width: 640, height: 500, overflow: 'hidden', borderRadius: 14, background: '#F0EBF8', opacity: t(forms + 0.25, 0.5), transform: `translateY(${(1 - t(forms + 0.25, 0.6)) * 16}px)` }}>
          <div style={{ margin: '26px 34px 0', background: C.white, borderRadius: 10, border: '1px solid #DADCE0', borderTop: '12px solid #673AB7', padding: '20px 28px' }}><div style={{ fontSize: 36 }}>Contact Neemstone</div></div>
          {['Your name', 'Email', 'How can we help?'].map((q, i) => { const p = t(forms + 0.7 + i * 0.3, 0.45); return <div key={q} style={{ margin: '14px 34px 0', background: C.white, borderRadius: 10, border: '1px solid #DADCE0', padding: '16px 28px 18px', fontSize: 25, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>{q}<div style={{ marginTop: 26, borderBottom: '1.5px solid #BDC1C6', width: 330 }} /></div>; })}
        </div>
        <Rise at={s[5] + 2.3} style={{ position: 'absolute', left: 0, width: 1920, top: 858, textAlign: 'center', fontFamily: sans, fontSize: 28, fontWeight: 500, color: C.ink }}>It sends visitors a copy of their answers, not your own reply</Rise>
      </Layer>
      <Head at={-1} until={rec}>Watch out for bots</Head><Head at={rec + 0.35} until={ask}>The reply is only a receipt</Head><Head at={ask + 0.35} until={rules}>Ask for little, keep it private</Head><Head at={rules + 0.35} until={forms}>Check your rules</Head><Head at={forms + 0.35}>No script? Try Google Forms</Head>
      <Note>{sec >= rec && sec < ask ? 'Real reply, made-up address' : sec >= ask && sec < rules ? 'Drawn form, real sharing window' : 'Illustration, sample data'}</Note>
    </>
  );
};

export const S9: React.FC = () => {
  const s = ST(9), t = useT(), sec = useCurrentFrame() / 30, test = s[1] - 0.2, end = s[2] - 0.45;
  const out = interpolate(sec, [end, end + 0.35], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }), card = t(end + 0.35, 0.8);
  return (
    <>
      {out < 1 ? <div style={{ position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + 0.3 * out})` }}>
        <Helper x={330} y={420} at={0.1} w={390} /><Cabinet x={840} y={430} at={0.5} w={290} own open={t(1.7, 0.5, inOut) * (1 - t(s[1] + 1.7, 0.4, inOut))} /><Key x={1150} y={550} at={1.3} size={120} />
        <Letter a={[440, 330]} b={[880, 560]} at={test + 0.1} go={s[1] + 0.5} gone label="Test enquiry" />
        <Rise at={s[1] + 1.9} style={{ ...SOFT, left: 1290, top: 480, width: 340, height: 230, borderColor: C.green, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, fontSize: 32, fontWeight: 600 }}><Icon name="mail" size={90} draw={s[1] + 2.0} />It reached you<div style={{ position: 'absolute', right: -18, top: -18 }}><Tick at={s[1] + 2.7} size={50} /></div></Rise>
        <Head at={-1} until={test}>A form is a promise to answer</Head><Head at={test + 0.35}>Test yours this week</Head><Note>Illustration</Note>
      </div> : null}
      {card > 0 ? <div style={{ position: 'absolute', inset: 0, opacity: card, transform: `scale(${0.86 + 0.14 * card})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44, paddingBottom: 60, boxSizing: 'border-box' }}>
        <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 460 }} /><div style={{ fontFamily: serif, fontWeight: 500, fontSize: 56, color: C.ink }}>Follow GrowXQ for the next lesson</div>
        <div style={{ display: 'flex', gap: 52 }}>{(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => <Rise key={n} at={end + 0.9 + i * 0.25}><Social name={n} color={C.ink} size={62} /></Rise>)}</div></div> : null}
    </>
  );
};
