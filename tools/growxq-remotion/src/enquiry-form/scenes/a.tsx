// Scenes 1 to 5: the lost enquiry, why it broke, the plan, the Sheet and script, putting the script online.
import React from 'react';
import { Img } from 'remotion';
import { C, inOut, sans, useT } from '../../lib/ui';
import { Head, Icon, Layer, Note, Rise, SOFT, Tick, Under } from '../../lib/soft';
import { ST } from '../kit';
import { Mark, Plate, Step, Win } from '../screens';
import { Arrow, Building, Cabinet, Fill, Helper, Inbox, Key, Label, Letter, Phone, img, title, useSec } from './art';

const Msg: React.FC = () => <div style={{ position: 'absolute', left: '11.5%', top: '39.4%', width: '76%', height: '9%', background: '#0A0E0D', color: '#F4F4F0', fontFamily: sans, fontSize: 15.5, lineHeight: 1.45, padding: '4px 8px', boxSizing: 'border-box' }}>Hello, I need help with my tax return.</div>;

export const S1: React.FC = () => {
  const s = ST(1), t = useT(), ours = s[3] - 0.35, fix = s[4] - 0.2, fail = s[1] + 0.95, m = t(s[1] + 1.8, 0.8, inOut), press = t(s[1] - 0.6, 0.18) * (1 - t(s[1] - 0.35, 0.2));
  return (
    <>
      <Layer until={ours}>
        <Phone x={785 - 365 * m} y={278}><Fill src="phone-ready.png" />{t(fail, 0.25) > 0 ? <Fill src="phone-fail.png" o={t(fail, 0.25)} /> : null}<Msg />
          <div style={{ position: 'absolute', left: '10.5%', top: '62.1%', width: '79%', height: '6.4%', borderRadius: 6, background: 'rgba(255,255,255,0.28)', opacity: press }} />
          <div style={{ position: 'absolute', left: '10.4%', top: '71.2%', height: '12.7%', width: `${79.2 * t(fail + 0.35, 0.6, inOut)}%`, border: '3px solid #fde68a', borderRadius: 8, boxSizing: 'border-box', opacity: t(fail + 0.35, 0.1) }} />
        </Phone>
        <Inbox at={s[1] + 2.3} name="Your inbox" style={{ left: 900, top: 330, width: 620, height: 470 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 380, gap: 22 }}><Rise at={s[1] + 2.75} style={{ fontSize: 36, fontWeight: 600 }}>No new enquiries</Rise><Rise at={s[2] + 0.4} style={{ fontSize: 32, color: C.text2 }}><Under at={s[2] + 0.8}>They may never try again</Under></Rise></div>
        </Inbox>
      </Layer>
      <Win n={1} gone={[[fix, 99]]}><Mark n={1} at={s[3] + 3.0} until={fix} r={[960, 836, 690, 112]} fill={false} /></Win>
      <Plate at={s[3] + 0.6} until={fix} left={300} top={880}>Our own website, part two</Plate>
      <Layer from={fix + 0.32}>
        <div style={{ ...SOFT, left: 330, top: 380, width: 420, height: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, fontSize: 34, fontWeight: 600 }}><Icon name="pen" size={120} draw={fix + 0.4} />Your website form</div>
        <Arrow x={750} y={530} w={420} at={s[4] + 1.5} />
        <div style={{ ...SOFT, left: 1170, top: 380, width: 420, height: 340, borderColor: t(s[4] + 2.4, 0.3) > 0.5 ? C.green : C.line, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, fontSize: 34, fontWeight: 600 }}><Icon name="mail" size={120} draw={fix + 0.6} />Your inbox<div style={{ position: 'absolute', right: -20, top: -20 }}><Tick at={s[4] + 2.5} size={52} /></div></div>
      </Layer>
      <Head at={-1} until={ours}>A new enquiry, lost</Head><Head at={fix + 0.35}>Let’s fix it</Head>
      {t(ours, 0.1) < 1 || t(fix, 0.3) > 0.9 ? <Note>Illustration, made-up firm</Note> : null}
    </>
  );
};

export const S2: React.FC = () => {
  const s = ST(2), t = useT(), move = s[1] - 0.25, key = s[2], stuck = s[3] - 0.2, go = t(s[1] + 1.4, 1.3, inOut);
  return (
    <>
      <Layer until={move}>
        <Helper x={480} y={420} at={0.3} w={400} /><Cabinet x={1080} y={430} at={1.6} w={300} open={t(3.6, 0.5, inOut) * (1 - t(5.0, 0.4, inOut))} />
        <Letter a={[610, 340]} b={[1130, 560]} at={1.9} go={3.9} dur={1.0} gone /><Label x={1060} y={830} w={340} at={5.2}>Locked drawer</Label>
      </Layer>
      <Layer from={move + 0.25}>
        <Building x={330} y={350} at={move + 0.3} w={510} owner="Lovable" /><Building x={1080} y={350} at={move + 0.5} w={510} owner="Hostinger" />
        <div style={{ position: 'absolute', left: 750 * go, top: -40 * Math.sin(Math.PI * go) }}><Helper x={1200 - 750} y={550} at={move + 0.4} w={270} /></div>
        <Key x={520} y={490} at={key + 0.3} size={130} /><Label x={330} y={650} w={510} at={key + 0.9} size={30}>The key stayed here</Label>
        <Rise at={key + 2.9} until={stuck + 0.2} style={{ position: 'absolute', left: 330, top: 710, width: 510, textAlign: 'center', fontFamily: sans, fontSize: 26, color: C.text2 }}>Lovable keeps it private, for safety</Rise>
        <Letter a={[1600, 560]} at={stuck + 0.5} /><Letter a={[1600, 470]} at={stuck + 0.9} />
        <Label x={1080} y={862} w={510} at={s[3] + 2.2} size={30}>Nowhere to put them</Label>
      </Layer>
      <Head at={-1} until={move}>Think of a form as a helper</Head><Head at={move + 0.35} until={key - 0.3}>We moved, and the helper came too</Head><Head at={key + 0.1}>But the key stayed behind</Head>
      <Note>Illustration, our best explanation</Note>
    </>
  );
};

const HEADS = ['Date', 'Name', 'Email', 'Message'], ROW = ['12/31/2026', 'Rohan Mehta', 'rohan.mehta@…', 'I need help with my tax return.'], CW = [190, 230, 260, 440];
const STEPS = ['Make the Sheet', 'Paste the script', 'Put it online', 'Ask Lovable', 'Publish', 'Test it'];
export const S3: React.FC = () => {
  const s = ST(3), t = useT(), sheet = s[1] - 0.25, mail = s[2] - 0.2, plan = s[3] - 0.25, firm = s[4] - 0.2, up = t(mail, 0.8, inOut);
  return (
    <>
      <Layer until={sheet}><Cabinet x={680} y={390} at={0.2} w={340} own open={t(2.6, 0.6, inOut)} /><Key x={1090} y={510} at={1.5} size={170} /><Label x={1040} y={690} w={270} at={2.1}>Your firm</Label></Layer>
      <Layer from={sheet + 0.25} until={plan}>
        <div style={{ ...SOFT, left: 400, top: 420 - 130 * up, width: 1120, height: 252, overflow: 'hidden', opacity: t(sheet + 0.25, 0.5) }}>
          <div style={{ height: 84, display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', fontSize: 30, fontWeight: 600 }}><svg width="34" height="44" viewBox="0 0 34 44"><path d="M4 0h18l12 12v28a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#0F9D58" /><path d="M8 20h18v14H8zM8 27h18M17 20v14" stroke="#fff" strokeWidth="2.4" fill="none" /></svg>Neemstone enquiries</div>
          {[HEADS, ROW].map((r, k) => <div key={k} style={{ display: 'flex', height: 84, borderTop: `1.5px solid ${C.line2}`, background: k ? `rgba(0,166,130,${0.1 * t(s[1] + 1.4, 0.5)})` : C.warm }}>{r.map((c, i) => <div key={i} style={{ width: CW[i], boxSizing: 'border-box', borderRight: `1.5px solid ${C.line2}`, padding: '0 20px', lineHeight: '82px', fontSize: 27, fontWeight: k ? 400 : 600, whiteSpace: 'nowrap', opacity: k ? t(s[1] + 1.0 + i * 0.2, 0.4) : 1 }}>{c}</div>)}</div>)}
        </div>
        {(['mail-alert.png', 'mail-reply.png'] as const).map((f, i) => { const a = i ? s[2] + 1.3 : mail + 0.5, p = t(a, 0.7); return p > 0 ? <React.Fragment key={f}>
          <div style={{ position: 'absolute', left: 675 + i * 570, top: 544, width: 3, height: 44 * t(a, 0.4, inOut), background: C.green }} />
          <div style={{ ...SOFT, left: 400 + i * 575, top: 590, width: 545, height: 320, overflow: 'hidden', opacity: p, transform: `translateY(${(1 - p) * -24}px)` }}><div style={{ height: 60, lineHeight: '60px', padding: '0 28px', background: C.warm, borderBottom: `1.5px solid ${C.line}`, fontSize: 26, fontWeight: 600 }}>{i ? 'To the visitor' : 'To you'}</div><div style={{ padding: '26px 28px', whiteSpace: 'normal' }}><div style={{ fontSize: 30, fontWeight: 600 }}>{i ? 'We have received your enquiry' : 'New website enquiry'}</div><div style={{ fontSize: 26, lineHeight: 1.45, color: C.text2, marginTop: 14 }}>{i ? 'Thank you for writing to Neemstone. We have received your message and will reply.' : <>Rohan Mehta<br />I need help with my tax return.</>}</div></div></div></React.Fragment> : null; })}
      </Layer>
      <Layer from={plan + 0.25} >
        {STEPS.map((n, i) => { const p = t(plan + 0.3 + i * 0.22, 0.5); return <div key={n} style={{ ...SOFT, left: 330 + (i % 3) * 430, top: 350 + Math.floor(i / 3) * 190, width: 400, height: 150, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', fontSize: 30, fontWeight: 600, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, whiteSpace: 'nowrap' }}><span style={{ flex: 'none', width: 48, height: 48, borderRadius: 24, background: C.mint, display: 'grid', placeItems: 'center', fontSize: 26 }}>{i + 1}</span>{n}</div>; })}
        {t(firm, 0.6) > 0 ? <div style={{ ...SOFT, left: 560, top: 745, width: 800, height: 150, overflow: 'hidden', borderColor: C.green, opacity: t(firm, 0.6), transform: `translateY(${(1 - t(firm, 0.6)) * 16}px)`, display: 'flex', alignItems: 'center' }}><Img src={img('site-home.png')} style={{ width: 270, height: 150, objectFit: 'cover', objectPosition: '20% 30%' }} /><div style={{ paddingLeft: 36 }}><div style={title}>Neemstone</div><div style={{ fontSize: 28, color: C.text2, marginTop: 8 }}><Under at={s[4] + 1.9}>A made-up tax practice</Under></div></div></div> : null}
      </Layer>
      <Head at={-1} until={sheet}>A new drawer, one you own</Head><Head at={sheet + 0.35} until={plan}>{'It’s a Google Sheet'}</Head><Head at={plan + 0.35}>Six steps</Head>
      <Note>Illustration, sample data</Note>
    </>
  );
};

export const S4: React.FC = () => {
  const s = ST(4);
  return (
    <>
      <Win n={4}>
        <Mark n={4} at={10.55} until={11.65} r={[614, 44, 92, 34]} />
        <Mark n={4} at={s[3] + 0.5} until={18.45} r={[456, 172, 256, 88]} fill={false} />
        <Mark n={4} at={26.65} until={29.4} r={[456, 273, 474, 62]} fill={false} />
      </Win>
      <Step n={1} until={s[2] - 0.2}>Make the Sheet</Step><Step n={2} at={s[2]}>Paste the script</Step>
      <Plate at={s[3] + 0.4} until={s[4] - 0.25} left={300} top={840}>A script: written instructions for your Sheet</Plate>
      <Plate at={s[4] + 2.0} until={s[5] - 0.45} left={272} top={690}>The script is linked<br />in the description</Plate>
      <Note>Real recording, made-up address</Note>
    </>
  );
};

export const S5: React.FC = () => {
  const s = ST(5), t = useT(), sec = useSec(), out = 8.35, back = 12.45;
  return (
    <>
      <Win n={5} gone={[[out, back + 0.35]]}>
        <Mark n={5} at={s[3] + 0.5} until={15.4} r={[726, 472, 734, 100]} fill={false} /><Mark n={5} at={18.1} until={20.45} r={[726, 600, 734, 100]} fill={false} />
        <Mark n={5} at={s[6] + 0.4} until={27.7} r={[300, 350, 600, 150]} fill={false} /><Mark n={5} at={s[7] + 0.3} until={30.65} r={[1052, 560, 382, 36]} />
        <Mark n={5} at={37.4} until={41} r={[472, 652, 104, 42]} fill={false} />
      </Win>
      <Layer from={out + 0.3} until={back}>
        {([['Your website form', 'pen', 330], ['Your script', 'code', 1170]] as [string, string, number][]).map(([l, ic, x], i) => <Rise key={l} at={out + 0.35 + i * 0.25} style={{ ...SOFT, left: x, top: 390, width: 420, height: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 34, fontWeight: 600 }}><Icon name={ic} size={110} draw={out + 0.5 + i * 0.25} />{l}</Rise>)}
        <Arrow x={750} y={530} w={420} at={s[2] + 1.9} />
        <Label x={750} y={470} w={420} at={s[2] + 1.4} size={30}>Web address</Label>
      </Layer>
      <Head at={out + 0.35} until={back}>An address your form can reach</Head>
      <Step n={3}>Put the script online</Step>
      <Plate at={18.3} until={20.4} left={727} top={772}>Visitors can send. They can’t see your Sheet</Plate>
      <Plate at={22.3} until={24.05} left={760} top={640}>If it asks, pick your account</Plate>
      <Plate at={s[7] + 0.2} until={30.65} left={330} top={640}>Only a script you trust</Plate>
      {sec < out || sec >= back ? <Note>{sec >= 35.9 ? 'Real recording, wait shortened' : 'Real recording, private details hidden'}</Note> : t(out + 0.3, 0.2) > 0.9 ? <Note>Illustration</Note> : null}
    </>
  );
};
