// Scenes 8 to 12: what it sees, the catch, before client work, other tools to make, sharing it, end card.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, inOut, sans, serif, useT } from '../../lib/ui';
import { Social } from '../../lib/blocks';
import { Draw, Head, Icon, Layer, Rise, SOFT, Tick, Under, usePose } from '../../lib/soft';
import { AMBER, ST } from '../kit';
import { Box, Cut, Hand, Hi, Note, Page, Panel, Pop, PuzzleIcon, Screens, Sheet, img, title, txt } from './art';

const Drawn = <Note>Illustration, made-up data</Note>;
const chip = (good: boolean): React.CSSProperties => ({ ...txt, fontSize: 28, fontWeight: 600, background: good ? C.mint : C.white, color: good ? '#00755c' : C.mute, border: `1.5px solid ${good ? C.green : C.line2}`, borderRadius: 24, padding: '8px 22px', whiteSpace: 'nowrap' });

export const S8: React.FC = () => {
  const s = ST(8), t = useT(), W = 1200, k = W / 2560, x = 360, y = 330, on = s[1] + 0.4, veil = t(on, 0.5);
  return (
    <>
      <div style={{ ...SOFT, left: x, top: y, width: W, height: 560, overflow: 'hidden' }}><Page src="tabs" w={W}>
        <div style={{ position: 'absolute', left: 720, top: 0, width: 960, height: 74, background: 'rgba(206,221,250,0.66)', opacity: veil }} /><Box r={[246, 4, 468, 72]} at={on} /><Box r={[2226, 90, 72, 72]} at={on} dur={0.3} /><Box r={[162, 545, 2236, 717]} at={on + 0.3} dur={0.9} /></Page></div>
      <Rise at={on + 0.1} style={{ position: 'absolute', left: x + 480 * k, top: y - 62, transform: undefined }}><span style={{ ...chip(true), position: 'absolute', transform: 'translateX(-50%)' }}>Can see</span></Rise>
      {[955, 1435].map((c, i) => <Rise key={c} at={on + 0.5 + i * 0.2} style={{ position: 'absolute', left: x + c * k, top: y - 62, transform: undefined }}><span style={{ ...chip(false), position: 'absolute', transform: 'translateX(-50%)' }}>Can’t see</span></Rise>)}
      <Hand path={[[0.3, 1150, 800], [s[1] + 1.5, x + 2262 * k, y + 125 * k]]} press={[s[1] + 1.75]} />
      <Head at={0.1} until={s[1] - 0.2}>What can the tool see?</Head><Head at={s[1] + 0.1}>This tool: only the tab you click it on</Head>
      <Note>Real browser tabs, notes added</Note>
    </>
  );
};

export const S9: React.FC = () => {
  const s = ST(9), t = useT(), files = s[2] - 0.2, sum = s[3] - 0.2, web = s[4] - 0.2, wrong = s[5] - 0.2, side = s[2] + 2.6;
  const win = usePose([[0, 380, 270, 1160, 639, 20], [side, 130, 320, 980, 540, 20, 0.7]]), w = 1160 - 180 * t(side, 0.7, inOut), row = (i: number, a: string, c: string, d: number, at: number) => <Rise key={i} at={at} style={{ height: 112, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1.5px solid ${C.line}`, ...txt, fontSize: 32 }}>{a}<span style={{ display: 'flex', alignItems: 'center', gap: 16, fontWeight: 600 }}>{c}<Tick at={d} size={38} /></span></Rise>;
  return (
    <>
      <div style={{ ...SOFT, ...win, overflow: 'hidden' }}><Screens w={w} list={[['bank', 0], ['pdf', web + 0.15], ['bank', wrong + 0.1]]}>
        <Box r={[170, 1262, 330, 62]} at={s[1] + 0.9} until={sum} /><Box r={[2090, 1262, 310, 62]} at={s[2] + 1.0} until={sum} /><Box r={[162, 545, 2236, 717]} at={s[1] + 0.3} until={files} dur={0.9} />
        <Box r={[730, 425, 460, 96]} at={s[3] + 3.1} until={web} /><Box r={[1290, 425, 460, 96]} at={s[3] + 3.5} until={web} />
        <Layer from={web + 1.1} until={wrong - 0.2}><Img src={img('nopop')} style={{ position: 'absolute', left: 1640, top: 150, width: 640, boxShadow: '0 12px 40px rgba(11,11,12,0.45)' }} /></Layer>
        <Layer from={wrong + 0.3}><div style={{ position: 'absolute', left: 1580, top: 895, width: 226, height: 50, background: AMBER.bg, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 10, boxSizing: 'border-box', fontFamily: 'Helvetica Neue, Arial', fontSize: 31, color: AMBER.ink }}>48,702.50</div></Layer>
      </Screens></div>
      <Panel at={side + 0.4} style={{ left: 1170, top: 320, width: 620, height: 540 }}>
        <Layer until={sum} style={{ padding: '44px 46px' }}><div style={title}>Five pages, five files</div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '34px 10px', marginTop: 42 }}>{[1, 2, 3, 4, 5].map((n, i) => <Rise key={n} at={s[2] + 3.4 + i * 0.55} style={{ display: 'grid', placeItems: 'center', gap: 12, ...txt, fontSize: 26 }}><Sheet s={104} />Page {n}</Rise>)}</div></Layer>
        <Layer from={sum + 0.2} until={web} style={{ padding: '44px 46px' }}><div style={{ ...title, display: 'flex', alignItems: 'center', gap: 22 }}><Sheet s={64} />All five, joined</div><div style={{ marginTop: 34 }}>{row(0, 'Paid out', '21,84,960.25', s[3] + 3.4, s[3] + 0.3)}{row(1, 'Paid in', '23,09,415.00', s[3] + 3.8, s[3] + 0.8)}</div><Rise at={s[3] + 4.0} style={{ ...txt, fontSize: 28, marginTop: 40 }}><Under at={s[3] + 4.3}>Same as the statement’s summary</Under></Rise></Layer>
        <Layer from={web + 0.2} until={wrong} style={{ padding: '44px 46px' }}><div style={title}>What it can’t do</div>{([['A PDF', 'No', 0.1], ['Some websites', 'May not work', 2.2]] as [string, string, number][]).map(([a, c, d]) => <Rise key={a} at={s[4] + d} style={{ ...txt, fontSize: 34, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1.5px solid ${C.line}` }}>{a}<span style={{ padding: '8px 24px', borderRadius: 24, background: AMBER.bg, color: AMBER.ink, fontWeight: 600, fontSize: 28 }}>{c}</span></Rise>)}</Layer>
        <Layer from={wrong + 0.2} style={{ padding: '44px 46px' }}><div style={title}>Wrong in, wrong out</div>{([['On the page', '48,702.50', 0.1], ['In your file', '48702.5', 2.5]] as [string, string, number][]).map(([a, c, d]) => <Rise key={a} at={s[5] + d} style={{ ...txt, fontSize: 32, height: 112, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1.5px solid ${C.line}` }}>{a}<span style={{ fontWeight: 600, background: AMBER.bg, color: AMBER.ink, borderRadius: 8, padding: '6px 14px' }}>{c}</span></Rise>)}<Rise at={s[5] + 2.2} style={{ ...txt, fontSize: 28, marginTop: 36 }}>The right amount: <Under at={s[5] + 2.8}>48,720.50</Under></Rise></Layer>
      </Panel>
      <Head at={0.1} until={files - 0.05}>Only what’s on the page</Head><Head at={files + 0.35} until={sum - 0.05}>One page at a time</Head><Head at={sum + 0.35} until={web - 0.05}>Join them, then check the totals</Head><Head at={web + 0.35} until={wrong - 0.05}>Web pages, not PDFs</Head><Head at={wrong + 0.35}>It copies mistakes too</Head>
      <Layer until={side}><Note>Real page, notes added</Note></Layer><Layer from={side + 0.2} until={web}><Note>Page 1 is real, files are drawn</Note></Layer><Layer from={web + 0.2} until={wrong}><Note>Real page, notes added</Note></Layer><Layer from={wrong + 0.2}><Note>One number changed, file drawn</Note></Layer>
    </>
  );
};

export const S10: React.FC = () => {
  const s = ST(10), t = useT(), b = s[1] - 0.25, box = usePose([[0, 480, 320, 960, 480, 24], [b, 560, 340, 800, 440, 24, 0.8]]);
  return (
    <>
      <div style={{ ...SOFT, ...box }}>
        <Layer until={b} style={{ padding: '54px 70px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center' }}><Icon name="people" size={76} draw={0.1} /><div style={{ ...title, fontSize: 48, marginTop: 24 }}>Ask your IT team</div><Rise at={2.6} style={{ ...txt, fontSize: 36, marginTop: 44 }}><Under at={3.9}>What does it read?</Under></Rise><Rise at={3.3} style={{ ...txt, fontSize: 36, marginTop: 36 }}><Under at={4.7}>What does it send?</Under></Rise></Layer>
        <Layer from={b + 0.2} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
          <svg width="180" height="138" viewBox="0 0 90 69" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><Draw d="M4 12a6 6 0 0 1 6-6h20l8 9h42a6 6 0 0 1 6 6v38a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" at={b + 0.2} stroke={C.ink} /></svg>
          <div style={{ ...txt, fontSize: 36, opacity: t(s[1] + 0.05, 0.4) }}><Under at={s[1] + 1.6}>Sent by someone else</Under></div><Rise at={s[1] + 3.0}><span style={{ ...txt, fontWeight: 600, fontSize: 32, background: AMBER.bg, color: AMBER.ink, padding: '12px 30px', borderRadius: 30 }}>Ask IT first</span></Rise></Layer>
      </div>
      <Head at={0.1} until={b - 0.05}>Before client work</Head><Head at={b + 0.35}>Don’t load a folder someone sends you</Head><Note>Illustration</Note>
    </>
  );
};

export const S11: React.FC = () => {
  const s = ST(11), t = useT(), [job, pics, inv, own] = [1, 2, 3, 4].map((i) => s[i] - 0.2), W = 1200, x = 360, y = 262, k = W / 2560, fold: [number, number] = [2060, 1010];
  const mk = [[1022, 612, 186, 45], [563, 796, 90, 45], [821, 796, 76, 45]], sv = [[162, 391], [919, 391], [1677, 391], [162, 858], [919, 858], [1677, 858]], grab = s[2] + 3.1;
  const hand = (a: number): [number, number, number][] => [[a, x + 1700 * k, y + 1200 * k], [a + 1.15, x + 1950 * k, y + 265 * k]];
  return (
    <>
      <Layer until={job}>{['apply', 'shop', 'invoices'].map((n, i) => <Rise key={n} at={0.4 + i * 0.7} style={{ ...SOFT, left: 60 + i * 610, top: 400, width: 580, height: 580 * 1410 / 2560, overflow: 'hidden' }}><Page src={n} w={580} /></Rise>)}</Layer>
      <Layer from={job + 0.15} until={own}><div style={{ ...SOFT, left: x, top: y, width: W, height: W * 1410 / 2560, overflow: 'hidden' }}><Screens w={W} list={[['apply', 0], ['shop', pics], ['invoices', inv]]}>
        <Layer until={pics - 0.3}>{mk.map((r, i) => <Hi key={i} r={r} at={s[1] + 2.75 + i * 0.35} />)}<Pop at={s[1] + 0.9} name="Skill finder" button="Find the skills" done="3 skills found" press={s[1] + 2.3} /></Layer>
        <Layer from={pics + 0.1} until={inv - 0.3}><Pop at={s[2] + 1.8} name="Picture saver" button="Save them together" done="6 pictures saved" press={s[2] + 2.9} /></Layer>
        <Layer from={inv + 0.1}>{[[202, 712, 133, 37], [202, 1001, 133, 37]].map((r, i) => <Hi key={i} r={r} at={s[3] + 2.15 + i * 0.25} color="rgba(240,180,41,0.5)" />)}{[683, 972].map((q, i) => <Box key={q} r={[166, q, 2228, 96]} at={s[3] + 2.15 + i * 0.25} color="#e0a100" />)}<Pop at={s[3] + 0.7} name="Repeat checker" button="Mark repeats" done="1 repeated number" press={s[3] + 1.9} /></Layer>
      </Screens></div></Layer>
      <Layer from={pics + 0.1} until={inv - 0.3}>{sv.map(([a, c], i) => { const g = t(grab + i * 0.1, 0.6, inOut), q = k * (1 - 0.86 * Math.min(1, g * 1.7)); return g > 0 && g < 1 ? <Cut key={i} src="shop" r={[a, c, 721, 356]} k={q} style={{ left: x + (a + (fold[0] - a) * g) * k, top: y + (c + (fold[1] - c) * g) * k, borderRadius: 10, boxShadow: '0 10px 26px rgba(11,11,12,0.2)' }} /> : null; })}
        <Rise at={s[2] + 2.9} style={{ ...SOFT, left: x + 1960 * k, top: y + 900 * k, width: 230, height: 150, display: 'grid', placeItems: 'center', borderColor: C.green }}><svg width="96" height="74" viewBox="0 0 90 69"><path d="M4 12a6 6 0 0 1 6-6h20l8 9h42a6 6 0 0 1 6 6v38a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#5ab7f2" /></svg><span style={{ ...txt, fontSize: 24, fontWeight: 600 }}>My pictures</span></Rise>
        <Rise at={s[2] + 1.0} style={{ position: 'absolute', left: x + 720 * k, top: y + 284 * k }}><span style={{ ...chip(false), color: C.ink, fontSize: 25 }}>Only pictures you may use</span></Rise></Layer>
      <Hand path={hand(s[1] + 1.0)} press={[s[1] + 2.3]} until={s[1] + 2.9} /><Hand path={hand(s[2] + 1.6)} press={[s[2] + 2.9]} until={s[2] + 3.5} /><Hand path={hand(s[3] + 0.6)} press={[s[3] + 1.9]} until={s[3] + 2.5} />
      <Layer from={own + 0.2}>{['Explain it', 'Save the files', 'Load unpacked'].map((n, i) => <Rise key={n} at={s[4] + 0.05 + i * 0.6} style={{ ...SOFT, left: 260 + i * 485, top: 440, width: 430, height: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, ...txt, fontSize: 36 }}><span style={{ width: 62, height: 62, borderRadius: 31, background: C.mint, color: C.green, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 32 }}>{i + 1}</span>{n}</Rise>)}<Rise at={s[4] + 3.0} style={{ position: 'absolute', left: 0, width: 1920, top: 760, textAlign: 'center', ...txt, fontSize: 34 }}><Under at={s[4] + 3.4}>The same three steps, your own rules</Under></Rise></Layer>
      <Head at={0.1} until={job - 0.05}>Many jobs, the same shortcut</Head><Head at={job + 0.35} until={pics - 0.05}>Hiring: find the skills</Head><Head at={pics + 0.35} until={inv - 0.05}>Pictures: save them together</Head><Head at={inv + 0.35} until={own - 0.05}>Invoices: spot the repeats</Head><Head at={own + 0.35}>Yours follows your own rules</Head>
      <Note>Drawn examples, not tested</Note>
    </>
  );
};

export const S12: React.FC = () => {
  const s = ST(12), t = useT(), pub = s[1] - 0.25, back = s[2] - 0.25, end = s[3] - 0.3, card = t(end + 0.15, 0.6), out = 1 - t(end - 0.1, 0.25);
  const steps: [string, string, number][] = [['people', 'Register as a developer', 0.5], ['publish', 'Upload it as a zip', 3.1], ['shield', 'Google reviews it', 6.1]];
  return (
    <>
      {out > 0 ? <div style={{ position: 'absolute', inset: 0, opacity: out }}>
        <Layer until={pub}>
          <div style={{ ...SOFT, left: 250, top: 500, width: 200, height: 170, display: 'grid', placeItems: 'center', borderColor: C.green }}><PuzzleIcon size={80} color={C.green} /></div><div style={{ position: 'absolute', left: 220, width: 260, top: 694, textAlign: 'center', ...txt }}>Your tool</div>
          <svg style={{ position: 'absolute', inset: 0 }} width="1920" height="1080" fill="none" strokeWidth="3" strokeLinecap="round"><Draw d="M462 585H738" at={2.2} stroke={C.green} />{[400, 585, 770].map((y, i) => <Draw key={y} d={`M1102 585C1200 585 1200 ${y} 1298 ${y}`} at={3.6 + i * 0.15} stroke={C.green} />)}</svg>
          <Rise at={2.6} style={{ ...SOFT, left: 750, top: 490, width: 340, height: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, ...txt, fontWeight: 600 }}><Icon name="shield" size={62} draw={2.8} />Your IT team</Rise>
          {[0, 1, 2].map((i) => <Rise key={i} at={0.9 + i * 0.2} style={{ ...SOFT, left: 1310, top: 330 + i * 185, width: 330, height: 140, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', ...txt }}><Icon name="people" size={52} />{['Accounts', 'Tax', 'Audit'][i]}</Rise>)}
        </Layer>
        <Layer from={pub + 0.2} until={back}>{steps.map(([ic, x, d], i) => <Rise key={x} at={s[1] + d} style={{ ...SOFT, left: 230 + i * 505, top: 420, width: 450, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, ...txt, fontSize: 33 }}><Icon name={ic} size={86} draw={s[1] + d + 0.1} />{x}</Rise>)}
          {[0, 1].map((i) => <div key={i} style={{ position: 'absolute', left: 684 + i * 505, top: 570, height: 3, width: 48 * t(s[1] + steps[i + 1][2] - 0.4, 0.5, inOut), background: C.green }} />)}</Layer>
        <Layer from={back + 0.2}><div style={{ ...SOFT, left: 380, top: 270, width: 1160, height: 639, overflow: 'hidden' }}><Screens w={1160} list={[['bank', 0], ['pop', s[2] + 1.9], ['saved', s[2] + 2.75]]} /></div><Hand path={[[s[2] + 0.4, 1200, 780], [s[2] + 1.7, 380 + 2262 * 0.4531, 270 + 125 * 0.4531], [s[2] + 2.55, 380 + 2030 * 0.4531, 270 + 285 * 0.4531]]} press={[s[2] + 1.75, s[2] + 2.6]} until={s[2] + 3.3} /></Layer>
        <Head at={0.1} until={pub - 0.05}>For your team: ask IT</Head><Head at={pub + 0.35} until={back - 0.05}>For everyone: Chrome Web Store</Head><Head at={back + 0.35}>Start with one small job</Head><Layer until={back}>{Drawn}</Layer><Layer from={back + 0.2}><Note>Real screens, made-up data</Note></Layer>
      </div> : null}
      {card > 0 ? <div style={{ position: 'absolute', inset: 0, opacity: card, transform: `scale(${0.86 + 0.14 * card})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44, paddingBottom: 60, boxSizing: 'border-box' }}><Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 460 }} /><div style={{ fontFamily: serif, fontWeight: 500, fontSize: 56, color: C.ink }}>Follow GrowXQ for the next lesson</div><div style={{ display: 'flex', gap: 52 }}>{(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => <Rise key={n} at={end + 0.9 + i * 0.25}><Social name={n} color={C.ink} size={62} /></Rise>)}</div></div> : null}
    </>
  );
};
