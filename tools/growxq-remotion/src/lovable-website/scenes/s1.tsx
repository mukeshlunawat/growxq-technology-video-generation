// Five changes, each a different kind (rules.md section 5): slide with a swoosh (Google > trust path), reshape (circle > website),
// in place (the three cards change their words), a panel slides in beside it (the typed request), move closer (the site goes live).
// Scene 1, the hook: a Google search that misses your firm, why that costs trust, and how easy a site is now.
// google-home.png is Google's real home page. Google blocks automated result pages, so the results are redrawn in its layout with made-up firms (Illustration).
import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, inOut, mix, sans, useT } from '../../lib/ui';
import { ST } from '../kit';
import { Draw, Head, Icon, Layer, Note, Rise, SOFT, Tick, usePose } from '../../lib/soft';

const QUERY = 'neemstone tax riverton';
const G = { blue: '#1A0DAB', grey: '#4D5156', line: '#DADCE0' }; // Google's own link, text and line colours
const useSec = () => useCurrentFrame() / 30;

const RESULTS: [string, string, string, string, string][] = [
  ['M', 'Maple & Finch Accountants', 'mapleandfinch.example › tax', 'Maple & Finch | Tax and Accounting in Riverton', 'Tax returns, bookkeeping and payroll for small businesses. Meet the team and book a first call.'],
  ['O', 'Oakline Tax', 'oaklinetax.example', 'Oakline Tax: Accountants in Riverton', 'Friendly help with tax returns and accounts. See our services, opening hours and contact details.'],
  ['R', 'Riverton Business Guide', 'rivertonguide.example › accountants', 'Accountants and Tax Advisers in Riverton', 'Compare local accountants, read about their services and visit their websites.'],
];

const GO = 2.75; // Enter
const CHANGE = (s: number[]) => [s[2] - 0.45, s[3] - 0.4, s[4] - 0.4, s[5] - 0.15, s[6] - 0.35];

const Google: React.FC = () => {
  const s = ST(1), sec = useSec(), t = useT(), go = GO;
  const typed = QUERY.slice(0, Math.round(interpolate(sec, [0.35, 2.3], [0, QUERY.length], clamp)));
  const zoom = mix(1.72, 1.9, t(0, 3.2, inOut)), hit = t(s[1] + 2.05, 0.6);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1240, height: 752 }}>
        <div style={{ position: 'relative', zIndex: 2, height: 50, boxSizing: 'border-box', borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: C.warm }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: C.line2 }} />)}
          <span style={{ marginLeft: 16, fontSize: 21, color: C.mute }}>google.com</span>
        </div>
        {sec < go ? (
          <div style={{ position: 'absolute', left: 0, top: 50, width: 1240, height: 700, transform: `scale(${zoom})`, transformOrigin: '620px 262px' }}>
            <Img src={staticFile('footage/google-home.png')} style={{ width: 1240, display: 'block' }} />
            <div style={{ position: 'absolute', left: 430, top: 301, height: 20, display: 'flex', alignItems: 'center', fontFamily: 'Arial, sans-serif', fontSize: 15, color: '#1F1F1F', whiteSpace: 'pre' }}>{typed}<span style={{ width: 1.2, height: 17, marginLeft: 1, background: '#1F1F1F' }} /></div>
          </div>
        ) : (
          <div style={{ position: 'absolute', left: 0, top: 50, width: 1240, height: 702, background: C.white, fontFamily: 'Arial, sans-serif' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 34, padding: '24px 46px 0' }}>
              <Img src={staticFile('footage/google-logo.png')} style={{ width: 128 }} />
              <div style={{ width: 720, height: 58, borderRadius: 29, border: `1.5px solid ${G.line}`, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', boxSizing: 'border-box', fontSize: 24, color: '#1F1F1F' }}>{QUERY}<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L20.5 20.5" /></svg></div>
            </div>
            <div style={{ display: 'flex', gap: 34, margin: '20px 0 0', padding: '0 46px 0 210px', borderBottom: `1.5px solid ${G.line}`, fontSize: 20, color: '#5F6368' }}>
              {['All', 'Images', 'Maps', 'News', 'Videos'].map((x, i) => <span key={x} style={{ paddingBottom: 12, color: i ? undefined : '#1F1F1F', borderBottom: i ? 'none' : '3px solid #1F1F1F' }}>{x}</span>)}
            </div>
            {RESULTS.map(([l, site, url, title, text], i) => {
              const p = t(go + 0.12 + i * 0.14, 0.5);
              return (
                <div key={site} style={{ position: 'relative', margin: `${i ? 14 : 18}px 0 0 188px`, width: 860, padding: '10px 22px 12px', borderRadius: 16, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, boxShadow: i ? 'none' : `0 0 0 ${3 * hit}px ${C.green}`, background: i ? 'none' : `rgba(0,166,130,${0.05 * hit})` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ width: 36, height: 36, borderRadius: 18, border: `1.5px solid ${G.line}`, background: '#F1F3F4', display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 700, color: '#5F6368' }}>{l}</span>
                    <span style={{ fontSize: 18, lineHeight: 1.25, color: '#202124' }}>{site}<br /><span style={{ fontSize: 16, color: G.grey }}>{url}</span></span>
                  </div>
                  <div style={{ fontSize: 28, color: G.blue, marginTop: 8 }}>{title}</div>
                  <div style={{ fontSize: 19, lineHeight: 1.4, color: G.grey, marginTop: 6 }}>{text}</div>
                  <div style={{ fontSize: 17, color: '#70757A', marginTop: 5 }}>Missing: <s>neemstone</s></div>
                </div>
              );
            })}
          </div>
        )}
    </div>
  );
};

const Verdicts: React.FC = () => {
  const s = ST(1), t = useT(), hit = t(s[1] + 2.05, 0.6);
  const verdict = (y: number, at: number, letter: string, name: string, ok: boolean) => {
    const p = t(at, 0.7);
    return (
      <div style={{ ...SOFT, left: 1420 + (1 - p) * 60, top: y, width: 400, height: 210, opacity: p, padding: '34px 36px', borderColor: ok && hit > 0.4 ? C.green : C.line }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 32, fontWeight: 600 }}>
          <span style={{ width: 52, height: 52, borderRadius: 26, background: ok ? C.mint : C.paper, color: ok ? C.green : C.mute, display: 'grid', placeItems: 'center', fontSize: 26 }}>{letter}</span>{name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 30, fontSize: 32, fontWeight: 500, color: ok ? C.green : C.mute }}>
          {ok ? <Tick at={at + 0.45} size={36} /> : <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={C.mute} strokeWidth="1.8" strokeLinecap="round"><Draw d="M12 1.5a10.5 10.5 0 1 0 0 21a10.5 10.5 0 0 0 0-21" at={at + 0.3} /><Draw d="M8.3 8.3l7.4 7.4" at={at + 0.7} dur={0.25} /><Draw d="M15.7 8.3l-7.4 7.4" at={at + 0.9} dur={0.25} /></svg>}
          {ok ? 'Found' : 'Not found'}
        </div>
      </div>
    );
  };
  return <>{verdict(262, s[1] + 0.5, 'N', 'Your firm', false)}{verdict(510, s[1] + 2.05, 'M', 'Another firm', true)}</>;
};

/** Client, search, trust: blank circles that fill in as the voice names them; the middle one is the staying card. */
const Label: React.FC<{ at: number; x: number; children: string }> = ({ at, x, children }) => <Rise at={at} style={{ position: 'absolute', left: x - 220, top: 650, width: 440, textAlign: 'center', fontFamily: sans, fontSize: 32, fontWeight: 500, color: C.ink }}>{children}</Rise>;
const Path: React.FC = () => {
  const all = ST(1), s = all[2], t = useT();
  const lines = [t(s + 1.1, 0.9, inOut), t(s + 2.5, 0.9, inOut)], good = t(s + 4.1, 0.5) > 0.4;
  const side = (x: number, at: number, icon: string, draw: number, on: boolean) => {
    const p = t(at, 0.6);
    return <div style={{ ...SOFT, left: x - 100, top: 420, width: 200, height: 200, borderRadius: 100, opacity: p, transform: `scale(${0.92 + 0.08 * p})`, display: 'grid', placeItems: 'center', borderColor: on ? C.green : C.line, background: on ? '#F3FBF8' : C.white }}><Icon name={icon} size={88} draw={draw} /></div>;
  };
  return (
    <Layer until={CHANGE(all)[1] - 0.1}>
      {lines.map((l, i) => <React.Fragment key={i}><div style={{ position: 'absolute', left: 620 + i * 440, top: 519, width: 240 * l, height: 3, borderRadius: 2, background: C.green }} />{l > 0 && l < 1 ? <div style={{ position: 'absolute', left: 612 + i * 440 + 240 * l, top: 512, width: 16, height: 16, borderRadius: 8, background: C.green }} /> : null}</React.Fragment>)}
      {side(520, s - 2, 'people', s + 0.45, false)}
      {side(1400, s - 2, 'shield', s + 3.35, good)}
      <Label at={s + 0.45} x={520}>A new client</Label><Label at={s + 1.9} x={960}>Looks you up online</Label><Label at={s + 3.3} x={1400}>Decides to trust you</Label>
    </Layer>
  );
};

/** The website window: it opens once and then stays for the rest of the scene. */
const Bar: React.FC<{ live: number }> = ({ live }) => {
  const t = useT(), pulse = t(live + 0.1, 1.1);
  return (
    <div style={{ height: 50, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', background: C.warm, whiteSpace: 'nowrap' }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: C.line2 }} />)}
      <span style={{ marginLeft: 14, fontSize: 22, color: C.mute }}>Your website</span>
      <Rise at={live} style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 600, color: C.green }}><span style={{ position: 'relative', width: 12, height: 12, borderRadius: 6, background: C.green }}><span style={{ position: 'absolute', left: 6 - 18 * pulse, top: 6 - 18 * pulse, width: 36 * pulse, height: 36 * pulse, borderRadius: 18, border: `2px solid ${C.green}`, boxSizing: 'border-box', opacity: 1 - pulse }} /></span>Live</Rise>
    </div>
  );
};
/** The real website built in this video. */
const Shot: React.FC<{ from: number }> = ({ from }) => {
  const z = 1 + 0.05 * useT()(from, 5, inOut);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 50, bottom: 0, overflow: 'hidden', background: '#0B0F0E' }}><Img src={staticFile('footage/site-home.png')} style={{ width: '100%', display: 'block', transform: `scale(${z})`, transformOrigin: '30% 60%' }} /></div>;
};
/** The same page before it exists: empty lines that draw in and wait. */
const Blank: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const bar = (left: number, top: number, w: number, h: number, i: number) => <div key={i} style={{ position: 'absolute', left, top, width: w * t(at + i * 0.1, 0.6, inOut), height: h, borderRadius: 8, background: '#E9E9E2' }} />;
  return <>{[[100, 190, 400, 34], [100, 244, 300, 34], [100, 316, 360, 12], [100, 342, 330, 12], [100, 400, 170, 46], [580, 170, 280, 300]].map(([a, b, c, d], i) => bar(a, b, c, d, i))}</>;
};

const TELLS: [string, string][] = [['work', 'What you do'], ['people', 'Who you help'], ['phone', 'How to reach you']];
const HARD: [string, string][] = [['pen', 'A designer'], ['code', 'Code'], ['calendar', 'Weeks of work']];
const ASK = 'Build a website for my tax practice.';

/** Three cards stay exactly where they are; only their words and icons change. */
const Cards: React.FC = () => {
  const s = ST(1), t = useT(), [, , hard, easy] = CHANGE(s);
  const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', whiteSpace: 'nowrap' };
  return (
    <Layer until={easy - 0.1}>
      {TELLS.map(([icon, label], i) => {
        const at = s[3] + 0.9 + i * 0.7, p = t(at + 0.3, 0.6), swap = hard + 0.1 + i * 0.3;
        return (
          <React.Fragment key={label}>
            <div style={{ position: 'absolute', left: 1181, top: 413 + i * 150, width: 70 * t(at, 0.5, inOut), height: 2.5, background: C.green }} />
            <div style={{ ...SOFT, left: 1250, top: 360 + i * 150, width: 440, height: 108, opacity: p, transform: `translateX(${(1 - p) * 24}px)`, fontSize: 32, fontWeight: 500 }}>
              <Layer until={swap} style={row}><Icon name={icon} size={46} draw={at + 0.35} />{label}</Layer>
              <Layer from={swap + 0.25} style={row}><Icon name={HARD[i][0]} size={46} draw={swap + 0.3} />{HARD[i][1]}</Layer>
            </div>
          </React.Fragment>
        );
      })}
    </Layer>
  );
};

/** The typed request arrives from the right, next to the empty page. */
const Ask: React.FC = () => {
  const s = ST(1), sec = useSec(), t = useT(), [, , , easy, live] = CHANGE(s);
  const p = t(easy + 0.1, 0.7), n = Math.round(interpolate(sec, [s[5] + 0.45, s[6] - 0.5], [0, ASK.length], clamp)), sent = t(live - 0.1, 0.2);
  return p > 0 ? (
    <Layer until={live + 0.1}>
      <div style={{ ...SOFT, left: 1250 + (1 - p) * 700, top: 420, width: 500, height: 290, borderColor: C.green, padding: '40px 40px 0', fontSize: 36, lineHeight: 1.4, fontWeight: 500 }}>
        {ASK.slice(0, n)}<span style={{ borderLeft: `2.5px solid ${C.green}`, marginRight: -2.5 }} /><span style={{ opacity: 0 }}>{ASK.slice(n)}</span>
        <span style={{ position: 'absolute', right: 32, bottom: 30, width: 62, height: 62, borderRadius: 31, background: C.green, display: 'grid', placeItems: 'center', transform: `scale(${1 - 0.12 * sent})` }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></span>
      </div>
    </Layer>
  ) : null;
};

export const S1: React.FC = () => {
  const s = ST(1), t = useT(), [path, site, hard, easy, live] = CHANGE(s), out = 0.05;
  const x = 1920 * t(path, 0.8, inOut), left = mix(340, 110, t(s[1] + 0.1, 0.9, inOut));
  const card = usePose([[0, 860, 420, 200, 200, 100], [site, 220, 290, 960, 590, 20], [live, 440, 270, 1040, 635, 20, 1.1]]);
  return (
    <>
      {x < 1920 ? <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-x}px)` }}><div style={{ ...SOFT, left, top: 150, width: 1240, height: 752, overflow: 'hidden' }}><Google /></div><Verdicts /></div> : null}
      {x > 0 ? (
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${1920 - x}px)` }}>
          <Path />
          <Cards />
          <Ask />
          <div style={{ ...SOFT, ...card, overflow: 'hidden' }}>
            <Layer from={s[2] + 1.8} until={site + 0.14} style={{ display: 'grid', placeItems: 'center' }}><Icon name="search" size={88} draw={s[2] + 1.9} /></Layer>
            <Layer from={site + 0.3} until={hard}><Shot from={s[3]} /></Layer>
            <Layer from={hard + 0.2} until={live + 0.1}><Blank at={hard + 0.2} /></Layer>
            <Layer from={live + 0.3}><Shot from={s[6]} /></Layer>
            <Layer from={site + 0.3} style={{ bottom: 'auto' }}><Bar live={s[6] + 1.75} /></Layer>
          </div>
        </div>
      ) : null}
      <Head at={path + 0.55} until={site - out}>They check you online first</Head>
      <Head at={site + 0.4} until={hard - out}>Your website earns the trust</Head>
      <Head at={hard + 0.3} until={easy - out}>It used to be hard</Head>
      <Head at={easy + 0.3} until={live - out}>Now you just describe it</Head>
      <Head at={live + 0.4}>Let’s build yours</Head>
      <Note>Illustration, made-up firms</Note>
    </>
  );
};
