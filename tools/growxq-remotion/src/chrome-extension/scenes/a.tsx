// Scenes 1 to 7: the hook, what an extension is, building it, using it, changing it.
import React from 'react';
import { Img } from 'remotion';
import { C, inOut, sans, useT } from '../../lib/ui';
import { Draw, Head, Icon, Layer, Rise, SOFT, Under } from '../../lib/soft';
import { AMBER, ST } from '../kit';
import { Mark, Win } from '../screens';
import { Box, Cut, DotMenu, FILES, Finder, Hand, Lines, NoIcon, Note, Page, Panel, PuzzleMenu, Screens, Sheet, Side, img, txt, useSec } from './art';

/** Bottom-left label. During `drawn` spans it says that part of the picture is drawn. */
const Mixed: React.FC<{ drawn: [number, number][] }> = ({ drawn }) => { const sec = useSec(); return <Note>{drawn.some(([a, b]) => sec >= a && sec < b) ? 'Real recording, menus recreated' : 'Real recording, notes added'}</Note>; };

const ICON: [number, number] = [2262, 125], SAVE1: [number, number] = [2030, 285];
/** picture pixels to screen pixels for a window at x, y that is w wide */
const at2 = (x: number, y: number, w: number) => ([a, b]: [number, number]): [number, number] => [x + a * w / 2560, y + b * w / 2560];
export const S1: React.FC = () => {
  const s = ST(1), t = useT(), sec = useSec(), copy = s[1] + 0.1, paste = s[1] + 1.55, tool = s[2] - 0.2, W = 1180, p = at2(370, 262, W);
  const back = t(paste, 0.35) * (1 - t(tool + 0.4, 0.4)), xl = t(paste + 0.15, 0.7, inOut), near = t(s[1] + 2.75, 0.9, inOut), res = t(s[2] + 4.75, 0.9, inOut), q = W / 2544 * (1 + 0.4 * near), gone = t(tool - 0.05, 0.4, inOut);
  return (
    <>
      <div style={{ ...SOFT, left: 370, top: 262, width: W, height: W * 1410 / 2560, overflow: 'hidden', opacity: 1 - back, transform: `scale(${1 + 0.015 * t(0, 4.2, inOut) * (1 - t(copy - 0.4, 0.5, inOut))})` }}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + 0.3 * res})`, transformOrigin: '84% 4%' }}><Screens w={W} list={[['bank', 0], ['pop', s[2] + 2.6], ['saved', s[2] + 4.35]]}>
          {sec < tool ? <div style={{ position: 'absolute', left: 162, top: 545, width: 2236, height: 717 * t(copy, 1.0, inOut), background: 'rgba(26,115,232,0.26)' }} /> : null}
          <Box r={[1646, 360, 370, 148]} at={s[2] + 4.7} />
        </Screens></div></div>
      {xl > 0 && gone < 1 ? <div style={{ ...SOFT, left: 370, top: 262, width: W, height: W * 1410 / 2560, overflow: 'hidden', opacity: Math.min(1, xl * 2) * (1 - gone), transform: `translateX(${(1 - xl) * 500 + gone * 300}px)` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 2544, height: 1446, transform: `translate(0px, ${-296 * q * near}px) scale(${q})`, transformOrigin: '0 0' }}><Img src={img('paste')} style={{ width: 2544, height: 1446 }} /><Box r={[884, 480, 292, 518]} at={s[1] + 3.35} color="#e0a100" fill="rgba(253,230,138,0.22)" dur={0.8} /></div></div> : null}
      <Rise at={s[1] + 3.8} until={tool - 0.1} style={{ position: 'absolute', left: 870, top: 790, zIndex: 4 }}><span style={{ ...txt, fontWeight: 600, fontSize: 28, background: AMBER.bg, color: AMBER.ink, borderRadius: 26, padding: '12px 26px' }}>Fix these by hand, again</span></Rise>
      <Side at={s[2] + 5.2} left={1575} top={360} width={270}>Page 1 of 5: its ten rows, saved</Side>
      <Hand path={[[0.5, 1180, 860], [copy, ...p([200, 560])], [copy + 1.0, ...p([2360, 1240])]]} until={paste} />
      <Hand path={[[tool + 0.9, 1260, 760], [s[2] + 2.45, ...p(ICON)], [s[2] + 4.1, ...p(SAVE1)], [s[2] + 4.2, ...p(SAVE1)]]} press={[s[2] + 2.5, s[2] + 4.2]} until={s[2] + 4.8} />
      <Head at={0.1} until={copy - 0.05}>The same job, every visit</Head><Head at={copy + 0.3} until={tool - 0.05}>Copy. Paste. Fix the numbers.</Head><Head at={tool + 0.4} until={s[3] - 0.1}>One button does it for you</Head><Head at={s[3] + 0.25}><Under at={s[3] + 0.8}>Your own small assistant</Under></Head>
      <Note>Real screens, made-up data</Note>
    </>
  );
};

export const S2: React.FC = () => {
  const s = ST(2), t = useT(), ours = s[3] - 0.2, none = s[4] - 0.15, W = 1240, k = W / 2560, win = t(ours, 0.8, inOut), lift = t(s[3] + 1.3, 1.5, inOut), back = t(none, 0.5, inOut), left = 340 - 170 * win, close = 1 + 0.5 * (t(s[2] + 0.2, 0.9, inOut) - t(ours - 0.6, 0.55, inOut));
  return (
    <>
      <div style={{ ...SOFT, left, top: 256, width: W, height: 683, overflow: 'hidden' }}><div style={{ position: 'absolute', inset: 0, transform: `scale(${close})`, transformOrigin: '96% 0%' }}><Page src="bank" w={W}><Box r={[162, 545, 2236, 717]} at={4.6} until={s[2] - 0.2} dur={0.9} /></Page>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1420, height: 782, transform: `scale(${W / 1420})`, transformOrigin: '0 0' }}><NoIcon until={ours} />
          <div style={{ position: 'absolute', left: 1274, top: 47, width: 44, height: 44, borderRadius: 22, border: `3.5px solid ${C.green}`, opacity: t(s[2] + 1.3, 0.4) * (1 - t(ours - 0.6, 0.2)) }} /><PuzzleMenu at={s[2] + 2.3} names={['Page notes', 'Tab tidy']} until={ours - 0.6} /><Hand path={[[s[2] + 0.2, 1150, 420], [s[2] + 1.9, 1294, 68], [s[2] + 3.2, 1345, 300]]} press={[s[2] + 2.1]} until={ours - 0.6} size={34} /></div></div></div>
      <Side at={2.2} until={s[2] - 0.2} left={1612} top={470} width={250}>Your own shortcut</Side>
      {lift > 0 && lift < 1 ? <Cut src="bank" r={[162, 545, 2236, 717]} k={k * (1 - 0.8 * lift)} style={{ left: left + 162 * k + (1530 - left - 162 * k) * lift, top: 256 + 545 * k + (560 - 256 - 545 * k) * lift, borderRadius: 8, boxShadow: '0 16px 40px rgba(11,11,12,0.2)' }} /> : null}
      <Rise at={s[3] + 2.6} style={{ ...SOFT, left: 1470, top: 470, width: 330, height: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, ...txt, fontSize: 28, fontWeight: 600, borderColor: C.green }}><Sheet s={96} />Table_to_Excel.csv<span style={{ fontSize: 24, fontWeight: 500, color: C.text2, marginTop: -10 }}>Opens in Excel</span></Rise>
      <Rise at={none + 0.7} style={{ position: 'absolute', left: left + 1890 * k, top: 256 + 306 * k, zIndex: 3, opacity: back }}><span style={{ ...txt, fontSize: 25, fontWeight: 600, background: AMBER.bg, color: AMBER.ink, borderRadius: 22, padding: '8px 20px', whiteSpace: 'nowrap' }}>No download button</span></Rise>
      <Head at={0.1} until={1.9}>A Chrome extension</Head><Head at={2.2} until={s[2] - 0.15}>A shortcut for a job you repeat</Head><Head at={s[2] + 0.1} until={ours - 0.05}>By the address bar</Head><Head at={ours + 0.35} until={none - 0.05}>From web page to clean file</Head><Head at={none + 0.3}>When there’s no download button</Head>
      <Note>Real page, menu recreated</Note>
    </>
  );
};

/** Small label on the window's top edge. */
const Tag: React.FC<{ at: number; until?: number; top?: number; dx?: number; children: React.ReactNode }> = ({ at, until, top = 846, dx = 0, children }) => <Rise at={at} until={until} style={{ position: 'absolute', left: dx, width: 1920, top, textAlign: 'center', zIndex: 5 }}><span style={{ display: 'inline-block', background: C.white, border: `1.5px solid ${C.green}`, borderRadius: 30, padding: '10px 28px', ...txt, fontSize: 28, boxShadow: '0 10px 26px rgba(11,11,12,0.12)' }}>{children}</span></Rise>;
export const S3: React.FC = () => {
  const s = ST(3);
  return (<><Win n={3}><Mark n={3} at={s[1] + 0.5} until={9.29} r={[543, 457, 850, 90]} /><Mark n={3} at={13.0} until={15.54} r={[436, 424, 252, 34]} fill={false} /><Mark n={3} at={15.8} until={18.49} r={[543, 510, 850, 92]} /><Mark n={3} at={s[4] + 2.2} until={25.14} r={[543, 465, 362, 31]} /><Mark n={3} at={s[4] + 4.4} until={25.14} r={[543, 496, 600, 31]} /><Mark n={3} at={s[5] + 0.4} until={28.99} r={[543, 409, 720, 120]} /></Win>
    <Tag at={s[1]} until={s[2] - 0.35}>1. Which table, and a clean Excel file</Tag><Tag at={9.35} until={11.9}>Typed in full, ending in 78</Tag><Tag at={12.9} until={15.45}>Excel keeps 15 digits: now it ends in 70</Tag><Tag at={15.65} until={s[4] - 0.2}>2. Keep long numbers whole</Tag><Tag at={s[4] + 2.0} until={s[5] - 0.2}>3. Only on click, sends nothing</Tag><Tag at={s[5]} until={s[6] - 0.2}>4. Made-up rows only</Tag><Tag at={s[6]} top={760} dx={-420}><Under at={s[6] + 0.8}>Full wording in the description</Under></Tag><Note>Real recording, notes added</Note></>);
};

const JOB = ['The ID card', 'The little window', 'Its button', 'Saves the table'];
export const S4: React.FC = () => {
  const s = ST(4), t = useT(), cards = s[1] - 0.2, save = s[3] + 0.8;
  return (
    <>
      <Win n={4} gone={[[cards, 99]]} />
      <Layer from={cards + 0.3} until={save}>
        {FILES.map((f, i) => { const at = i ? s[2] + 0.7 + (i - 1) * 0.95 : s[1] + 0.9, p = t(cards + 0.3 + i * 0.1, 0.6), on = t(at, 0.5); return (
          <div key={f} style={{ ...SOFT, left: 210 + i * 385, top: 390, width: 345, height: 350, padding: '40px 34px', opacity: p, transform: `translateY(${(1 - p) * 20}px)`, borderColor: on > 0.5 ? C.green : C.line }}>
            {i === 3 ? <Icon name="search" size={72} draw={at} /> : i ? <svg width="76" height="72" viewBox="0 0 24 24" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><Draw d={i === 1 ? 'M3 5h18v14H3z' : 'M3 7h18v8H3z'} at={at} stroke={C.ink} /><Draw d={i === 1 ? 'M3 9h18M7 14h10' : 'M13 11l2.4 8.5 1.9-3.4 3.6-1.6z'} at={at + 0.4} stroke={C.green} /></svg> : <svg width="80" height="72" viewBox="0 0 26 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><Draw d="M2 4h22v16H2z" at={at} stroke={C.ink} /><Draw d="M8 11.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 16c0-3 6-3 6 0M14.5 9h6M14.5 13h6" at={at + 0.4} stroke={C.green} /></svg>}
            <div style={{ ...txt, fontSize: 34, fontWeight: 600, marginTop: 40, opacity: 0.45 + 0.55 * on }}>{f}</div><Rise at={at + 0.3} style={{ ...txt, fontSize: 27, color: C.text2, marginTop: 16 }}>{i ? JOB[i] : <Under at={s[1] + 2.7}>{JOB[i]}</Under>}</Rise>{i ? null : <Rise at={s[1] + 3.9} style={{ ...txt, fontSize: 25, color: C.text2, marginTop: 18 }}>What the tool may do</Rise>}
          </div>); })}
      </Layer>
      <Layer from={save + 0.25}>
        <Finder name="table-to-excel" style={{ left: 460, top: 300, width: 1000, height: 500 }} rows={[...FILES].sort().map((n, i) => ({ n, at: s[3] + 1.1 + i * 0.25 }))} />
        <div style={{ position: 'absolute', left: 750, top: 306, width: 182 * t(s[3] + 6.1, 0.7), height: 50, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.green}`, opacity: t(s[3] + 6.1, 0.2) }} />
        <Rise at={s[3] + 1.3} style={{ position: 'absolute', left: 0, width: 1920, top: 822, textAlign: 'center', ...txt, fontSize: 28, color: C.text2 }}>Download each file, or paste it into a plain text file with that name</Rise>
        <Rise at={s[3] + 2.5} style={{ position: 'absolute', left: 460, width: 480, top: 880, textAlign: 'center', ...txt }}><Under at={s[3] + 2.9}>Keep the names exactly</Under></Rise><Rise at={s[3] + 4.7} style={{ position: 'absolute', left: 980, width: 480, top: 880, textAlign: 'center', ...txt }}><Under at={s[3] + 5.1}>Don’t move the folder</Under></Rise>
      </Layer>
      <Head at={cards + 0.4} until={save - 0.05}>Four files, one tool</Head><Head at={save + 0.4}>One new folder</Head>
      <Layer until={cards}><Note>Real recording</Note></Layer><Layer from={cards + 0.2} until={save}><Note>Illustration</Note></Layer><Layer from={save + 0.2}><Note>Recreated screen</Note></Layer>
    </>
  );
};

export const S5: React.FC = () => {
  const s = ST(5), pick = 13.8, chosen = s[4] + 0.9;
  return (
    <>
      <Win n={5}>
        <NoIcon until={5.3} puzzle />
        <DotMenu at={1.6} ext={2.9} manage={4.2} until={5.3} />
        <Hand path={[[0.2, 900, 420], [1.4, 1392, 66], [2.8, 1180, 349], [4.3, 860, 360]]} press={[1.5, 4.7]} until={5.3} />
        {<Layer from={pick} until={chosen + 0.4}><div style={{ position: 'absolute', inset: 0, background: 'rgba(11,11,12,0.14)' }} />
          <Finder name="Documents" style={{ left: 330, top: 120, width: 800, height: 440 }} rows={[{ n: 'table-to-excel', at: pick, dir: true, on: useSec() > s[4] - 0.1 }]} foot={<div style={{ position: 'absolute', right: 24, bottom: 20, display: 'flex', gap: 14, fontSize: 21 }}><span style={{ padding: '9px 24px', borderRadius: 9, border: '1px solid #d0d0d0' }}>Cancel</span><span style={{ padding: '9px 24px', borderRadius: 9, background: '#0a63e0', color: C.white }}>Select</span></div>} /></Layer>}
        <Mark n={5} at={9.1} until={12.3} r={[2236, 266, 310, 64]} />
        <Hand path={[[12.4, 1392, 128], [13.45, 98, 190], [16.0, 700, 246], [chosen, 1062, 522]]} press={[13.6, s[4] - 0.1, chosen]} until={chosen + 0.4} />
      </Win>
      <Tag at={9.4} until={12.2}>Off = your tool stops</Tag>
      <Tag at={s[4] + 1.45}>Your tool is in</Tag>
      <Mixed drawn={[[-1, 5.3], [12.4, chosen + 0.4]]} />
    </>
  );
};

export const S6: React.FC = () => {
  const s = ST(6), sec = useSec();
  return (
    <>
      <Win n={6}>
        <NoIcon until={2.1} /><PuzzleMenu at={0.9} pin={2.0} until={2.75} />
        <Hand path={[[-0.3, 1050, 420], [0.75, 1294, 68], [1.9, 1262, 202], [4.6, 1255, 69], [6.5, 1127, 158]]} press={[0.8, 2.0, 4.7, 6.79]} until={7.7} />
        <Mark n={6} at={10.9} until={12.08} r={[893, 604, 342, 510]} fill={false} /><Mark n={6} at={12.35} until={14.45} r={[1690, 1462, 212, 44]} fill={false} />
      </Win>
      <Tag at={0.7} until={2.75}>Already on your toolbar? It’s pinned</Tag>
      <Tag at={8.1} until={10.6}>The same ten rows, now in Excel</Tag><Tag at={11.0} until={14.35} dx={410} top={640}>Digits whole, this page adds up</Tag><div style={{ position: 'absolute', left: 250, top: 184, width: 50, height: 35, background: '#fdfdfd', opacity: sec >= 12.1 && sec < 14.45 ? 1 : 0 }} /><Tag at={16.95}>Saved as an Excel workbook</Tag>
      <Mixed drawn={[[-1, 7.7]]} />
    </>
  );
};

export const S7: React.FC = () => {
  const s = ST(7), save = s[2] + 0.2, sec = useSec();
  return (
    <>
      <Win n={7} gone={[[save, 9.4], [s[4] - 0.3, 99]]}>
        <Mark n={7} at={9.7} until={12.6} r={[1304, 981, 70, 70]} />
        <Hand path={[[12.7, 743, 526], [13.35, 105, 68], [14.75, 1216, 69], [16.4, 1064, 160]]} press={[13.45, 14.85, 16.6]} until={17.05} />
        <Mark n={7} at={17.45} until={99} r={[1640, 422, 236, 48]} fill={false} /><Mark n={7} at={18.35} until={99} r={[1640, 474, 356, 100]} fill={false} />
      </Win>
      <Layer from={save + 0.36} until={9.05}>
        <Finder name="table-to-excel" style={{ left: 460, top: 300, width: 1000, height: 500 }} rows={[...FILES].sort().map((n, i) => ({ n, at: -1, on: sec >= s[2] + 0.75 + i * 0.35 && sec < s[2] + 1.1 + i * 0.35, end: sec >= s[2] + 0.95 + i * 0.35 ? <span style={{ color: sec < s[2] + 1.1 + i * 0.35 ? C.white : C.green, fontWeight: 600 }}>Replaced</span> : null }))} />
        <Head at={save + 0.4}>Same names, new files</Head>
      </Layer>
      <Side at={17.3} until={s[4] - 0.3} left={1684} top={300} width={156}>For this page’s ten rows</Side>
      <Panel at={s[4] + 0.08} from={300} style={{ left: 610, top: 330, width: 700, height: 380, borderColor: C.green }}><Lines head="Three quick steps" at={s[4]} num items={[['Tell the AI what you saw', s[4] + 0.4], ['Save its new files', s[4] + 1.7], ['Reload the tool', s[4] + 2.8]]} /></Panel>
      <Head at={s[4] + 0.1}>If it breaks</Head>
      {sec >= s[4] - 0.1 ? <Note>Illustration</Note> : sec >= save && sec < 9.4 ? <Note>Recreated screen</Note> : <Mixed drawn={[[12.7, 17.05]]} />}
    </>
  );
};
