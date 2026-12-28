import React from 'react';
import { Easing, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import timing from '../public/vo/vo-timing.json';
import docs from './docs.json';
import { back, Box, C, card, Check, clamp, Cursor, Folder, inOut, mix, out4, sans, serif, useT } from './ui';
import { Screen } from './screen';

export const PRE = 0.4;
export const VOT = timing as unknown as Record<string, { total: number; words: [string, number, number][]; sentences: { a: number; b: number; i: number; j: number }[] }>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
/** second (inside the scene) at which a narration word is spoken */
export const at = (sc: number, word: string, nth = 0) => {
  const hit = VOT[`s${sc}`].words.filter((w) => norm(w[0]) === norm(word))[nth];
  if (!hit) throw new Error(`no word ${word} in s${sc}`);
  return PRE + hit[1];
};
export const AMBER = '#F2A93B';
const D = docs as { img: string; name: string }[];
const byName = (n: string) => D.find((d) => d.name === n)!;

/** A paper document: the real practice file, with its file name. */
const Doc: React.FC<{ d: { img: string; name: string }; w: number; tag?: boolean; glow?: number; style?: React.CSSProperties }> = ({ d, w, tag, glow = 0, style }) => (
  <div style={{ position: 'absolute', width: w, ...style }}>
    <div style={{ width: w, height: w * 1.28, borderRadius: w * 0.04, overflow: 'hidden', background: C.white, border: `2px solid ${C.line2}`, boxShadow: glow ? `0 0 0 ${8 * glow}px ${AMBER}, 0 30px 60px rgba(11,11,12,0.28)` : '0 18px 36px rgba(11,11,12,0.22)' }}>
      <Img src={staticFile(d.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: d.name === 'IMG_car.jpg' ? 'center' : 'top' }} />
    </div>
    {tag ? <div style={{ position: 'absolute', left: '50%', bottom: -w * 0.1, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontFamily: sans, fontWeight: 600, fontSize: Math.max(18, w * 0.11), background: C.ink, color: C.paper, borderRadius: 30, padding: '6px 16px' }}>{d.name}</div> : null}
  </div>
);
const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = C.ink, color = C.paper, size = 30 }) => (
  <span style={{ display: 'inline-block', padding: `${size * 0.4}px ${size * 0.85}px`, borderRadius: 60, background: bg, color, fontFamily: sans, fontWeight: 600, fontSize: size, whiteSpace: 'nowrap' }}>{children}</span>
);
const Title: React.FC<{ children: React.ReactNode; at: number; until?: number; y?: number; size?: number }> = ({ children, at: a, until, y = 150, size = 82 }) => {
  const t = useT();
  const p = t(a, 0.5);
  const g = until === undefined ? 0 : t(until, 0.25);
  return <div style={{ position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: serif, fontSize: size, color: C.ink, opacity: p * (1 - g), transform: `translateX(${(1 - p) * 140 - g * 100}px)`, fontVariantNumeric: 'lining-nums' }}>{children}</div>;
};
/** slow dolly: the whole stage pushes in with the narration */
const Stage: React.FC<{ keys: number[][]; children: React.ReactNode }> = ({ keys, children }) => {
  const t = useCurrentFrame() / 30;
  const ts = keys.map((k) => k[0]);
  const get = (i: number) => interpolate(t, ts, keys.map((k) => k[i]), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <div style={{ position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `scale(${get(3)}) translate(${960 - get(1)}px, ${540 - get(2)}px)` }}>{children}</div>;
};

// ---------------- 1. forty files arrive ----------------
export const S1: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const fin = at(1, 'final.') - 0.3, fin2 = at(1, 'final,') - 0.3, car = at(1, 'photo') - 0.3, pack = at(1, 'You', 1) - 0.15;
  const G = t(pack, 0.7, inOut);
  const hero = (i: number) => (i === 0 ? t(fin, 0.45, back) * (1 - t(car, 0.3)) : i === 1 ? t(fin2, 0.45, back) * (1 - t(car, 0.3)) : i === 39 ? t(car, 0.55, back) : 0);
  const heroPos = [[470, 260, 340], [1110, 260, 340], [710, 190, 500]];
  const count = Math.round(mix(1, 40, t(at(1, 'sent') - 0.1, 2.2, inOut)));
  return (
    <Stage keys={[[0, 960, 540, 1], [car, 960, 540, 1.06], [pack, 960, 540, 1.1], [pack + 0.8, 960, 540, 1]]}>
      {D.map((d, i) => {
        const col = i % 10, row = Math.floor(i / 10);
        const x = 190 + col * 160 + (random(`x${i}`) - 0.5) * 70, y = 190 + row * 178 + (random(`y${i}`) - 0.5) * 50;
        const r = (random(`r${i}`) - 0.5) * 24;
        const appear = at(1, 'sent') - 0.2 + i * 0.055;
        const p = t(appear, 0.55, out4);
        if (sec < appear) return null;
        const h = hero(i);
        const hp = heroPos[i === 0 ? 0 : i === 1 ? 1 : 2];
        const w = mix(mix(132, hp[2], h), 60, G);
        const px = mix(mix(x, hp[0], h), 930, G), py = mix(mix(y - (1 - p) * 900, hp[1], h), 600, G);
        return <Doc key={d.name} d={d} w={w} tag={h > 0.5} style={{ left: px, top: py, transform: `rotate(${mix(mix(r + (1 - p) * 90, 0, h), r / 3, G)}deg)`, zIndex: h > 0 ? 60 : i, filter: h === 0 && sec > fin && sec < pack ? `brightness(${1 - 0.35 * t(fin, 0.3)})` : undefined }} />;
      })}
      {G > 0 ? <div style={{ position: 'absolute', inset: 0, zIndex: 80, transform: `translateY(${(1 - G) * 700}px)` }}><Folder x={710} y={400} w={500} label="Client files" /></div> : null}
      <Box x={0} y={112} w={1920} style={{ textAlign: 'center', zIndex: 90, opacity: 1 - G }}>
        <Pill size={36}>Client sent {count} {count === 1 ? 'file' : 'files'}</Pill>
      </Box>
      <Title at={pack + 0.1} y={185}>You know this folder.</Title>
    </Stage>
  );
};

// ---------------- 2. upload and download, or hand over the folder ----------------
export const S2: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const swing = at(2, 'Or') - 0.25;
  const pan = t(swing, 0.8, inOut);
  const up = at(2, 'upload') - 0.2, dn = at(2, 'download') - 0.2, away = at(2, 'put') - 0.1;
  const give = at(2, 'give') - 0.2, work = at(2, 'work') - 0.5;
  return (
    <div style={{ position: 'absolute', left: -1920 * pan, top: 0, width: 3840, height: 1080 }}>
      {/* the long way */}
      <Box x={660} y={250} w={600} h={520} style={{ ...card }}>
        <div style={{ textAlign: 'center', fontFamily: serif, fontSize: 56, marginTop: 24 }}>Upload box</div>
        {[0, 1, 2].map((b) => {
          const p = t(up + 0.5 + b * 1.1, 1.1, Easing.linear);
          return (
            <div key={b} style={{ position: 'absolute', left: 50, right: 50, top: 150 + b * 110 }}>
              <div style={{ fontSize: 28, fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}><span>Batch {b + 1}</span><span>{Math.round(p * 100)}%</span></div>
              <div style={{ height: 22, borderRadius: 12, background: C.line, marginTop: 12, overflow: 'hidden' }}><div style={{ width: `${p * 100}%`, height: '100%', background: C.ink }} /></div>
            </div>
          );
        })}
      </Box>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = t(up + i * 0.45, 0.9, inOut);
        if (sec < up + i * 0.45 || p >= 1) return null;
        return <Doc key={i} d={D[i]} w={130} style={{ left: mix(150, 700, p), top: mix(330 + (i % 3) * 60, 380, p) - Math.sin(p * Math.PI) * 160, transform: `rotate(${mix(-12, 6, p)}deg) scale(${1 - 0.4 * p})` }} />;
      })}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const s = dn + i * 0.22;
        const p = t(s, 0.7, inOut);
        const q = t(away + i * 0.12, 0.5, inOut);
        if (sec < s) return null;
        return <Doc key={`b${i}`} d={D[i + 6]} w={130} style={{ left: mix(mix(960, 1440 + (i % 2) * 70, p), 1650, q), top: mix(mix(500, 300 + i * 70, p), 240 + i * 8, q), transform: `rotate(${mix(0, (i % 2 ? 9 : -9), p) * (1 - q)}deg)` }} />;
      })}
      {sec > dn ? <Box x={1380} y={200} w={420} style={{ textAlign: 'center', opacity: t(dn, 0.3) }}><Pill bg={C.white} color={C.ink}>Downloads, to file by hand</Pill></Box> : null}
      {/* the short way */}
      <Box x={1920} y={0} w={1920} h={1080}>
        <Title at={swing + 0.5} y={160}>Give Claude the folder</Title>
        <Folder x={660} y={330} w={600} open={t(give, 0.6, back)} />
        {D.slice(12, 24).map((d, i) => {
          const p = t(work + i * 0.09, 0.6, back);
          const bin = i % 3;
          if (sec < work + i * 0.09) return null;
          return <Doc key={i} d={d} w={mix(90, 120, p)} style={{ left: mix(910, 450 + bin * 450, p) + (i % 4) * 8, top: mix(500, 660 - Math.floor(i / 3) * 22, p) - Math.sin(Math.min(1, p) * Math.PI) * 220, transform: `rotate(${mix((i - 6) * 4, 0, p)}deg)` }} />;
        })}
        {['Invoices', 'Receipts', 'Statements'].map((n, i) => (
          <Box key={n} x={380 + i * 450} y={850} w={300} style={{ textAlign: 'center', transform: `scale(${t(work + 0.5 + i * 0.15, 0.35, back)})` }}><Pill bg={C.green} color={C.white}>{n}</Pill></Box>
        ))}
      </Box>
    </div>
  );
};

// ---------------- 3. a new joiner ----------------
export const S3: React.FC = () => {
  const t = useT();
  const slide = t(0.2, 0.9, inOut);
  const steps: [string, string, number][] = [['1', 'Hand over', at(3, 'hand') - 0.15], ['2', 'Explain', at(3, 'explain') - 0.15], ['3', 'Review', at(3, 'review') - 0.15]];
  const stamp = t(at(3, 'signing') - 0.1, 0.3, Easing.in(Easing.cubic));
  return (
    <Stage keys={[[0, 960, 540, 1.04], [at(3, "You're") - 0.3, 960, 540, 1.0], [at(3, "You're") + 0.5, 960, 570, 1.05]]}>
      <Title at={at(3, 'sharp') - 0.2} y={185} size={72}>A new joiner who likes the boring work</Title>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - slide) * -900}px)` }}>
        <Folder x={240} y={350} w={420} label="Client files" />
      </div>
      {steps.map(([n, label, s], i) => {
        const p = t(s, 0.45, back);
        return (
          <Box key={n} x={760 + i * 330} y={390} w={300} h={250} style={{ ...card, textAlign: 'center', transform: `translateY(${(1 - p) * 220}px) scale(${mix(0.8, 1, p)})`, opacity: Math.min(1, p) }}>
            <div style={{ fontFamily: serif, fontSize: 90, color: C.green, marginTop: 24 }}>{n}</div>
            <div style={{ fontWeight: 600, fontSize: 38 }}>{label}</div>
          </Box>
        );
      })}
      <Box x={760} y={700} w={960} h={150} style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 46px', opacity: t(at(3, "You're") - 0.3, 0.3) }}>
        <span style={{ fontFamily: serif, fontSize: 52 }}>Signed off by you</span>
        <span style={{ width: 230, height: 96, borderRadius: 18, border: `6px solid ${C.green}`, color: C.green, fontWeight: 600, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: stamp, transform: `rotate(-8deg) scale(${mix(2.4, 1, stamp)})` }}>CHECKED</span>
      </Box>
    </Stage>
  );
};

// ---------------- 4. one chat box ----------------
export const S4: React.FC = () => {
  const t = useT();
  const hunt = at(4, 'hunting') - 0.2, merge = at(4, 'lives') - 0.3, still = at(4, 'If') - 0.2;
  const m = t(merge, 0.7, inOut);
  return (
    <Stage keys={[[0, 960, 540, 1], [merge, 960, 540, 1.03], [merge + 0.8, 960, 560, 1.12], [still, 960, 560, 1.12], [still + 0.6, 960, 540, 1]]}>
      <Title at={0.1} until={merge}>A new button to find?</Title>
      <Title at={merge + 0.3}>It's in the normal chat</Title>
      {['Chat', 'Cowork'].map((n, i) => (
        <Box key={n} x={mix(560 + i * 440, 780, m)} y={mix(330, 520, m)} w={360} h={130} style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 48, transform: `scale(${mix(1, 0.4, m)}) rotate(${(i ? 1 : -1) * 3 * (1 - m) * t(hunt, 0.4)}deg)`, opacity: 1 - t(merge + 0.55, 0.15) }}>{n}</Box>
      ))}
      <Box x={460} y={500} w={1000} h={200} style={{ ...card, padding: '40px 50px', transform: `scale(${mix(0.6, 1, t(merge + 0.4, 0.45, back))})`, opacity: t(merge + 0.4, 0.2) }}>
        <div style={{ fontSize: 36, color: C.mute }}>Describe your task{''}</div>
        <div style={{ position: 'absolute', right: 30, bottom: 26, width: 66, height: 66, borderRadius: 18, background: C.green, color: C.white, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>↑</div>
      </Box>
      <Box x={0} y={750} w={1920} style={{ textAlign: 'center', transform: `scale(${t(at(4, 'paid') - 0.1, 0.35, back)})` }}><Pill bg={C.green} color={C.white}>On most paid plans</Pill></Box>
      <Box x={0} y={840} w={1920} style={{ textAlign: 'center', opacity: t(still, 0.35), transform: `translateX(${(1 - t(still, 0.35)) * 120}px)` }}><Pill bg={C.white} color={C.ink}>Still see a Cowork option? Pick it.</Pill></Box>
    </Stage>
  );
};

// ---------------- 5 to 9: the real run ----------------
const Callout: React.FC<{ at: number; until?: number; x: number; y: number; bg?: string; color?: string; children: React.ReactNode; size?: number }> = ({ at: a, until, x, y, bg = C.white, color = C.ink, children, size = 32 }) => {
  const t = useT();
  const p = t(a, 0.4, back);
  const g = until === undefined ? 0 : t(until, 0.2);
  if (p <= 0 || g >= 1) return null;
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translateX(${(1 - p) * 90}px) scale(${mix(0.8, 1, p)})`, opacity: Math.min(1, p) * (1 - g), background: bg, color, borderRadius: 22, padding: '18px 30px', fontFamily: sans, fontWeight: 600, fontSize: size, boxShadow: '0 24px 50px rgba(11,11,12,0.34)', zIndex: 30, whiteSpace: 'nowrap' }}>{children}</div>;
};

export const S5: React.FC = () => (
  <>
    <Screen id="s5" views={[[0, 0, 0, 1920], [0.6, 440, 300, 960], [1.4, 440, 300, 960], [2.0, 0, 0, 1150], [5.3, 0, 0, 1150], [5.9, 480, 270, 960], [7.4, 480, 270, 960], [8.2, 520, 450, 900]]} />
    <Callout at={at(5, 'folders') - 0.1} until={at(5, 'rest') - 0.1} x={1190} y={180} bg={C.green} color={C.white}>Only what you connect</Callout>
    <Callout at={at(5, 'rest')} x={1130} y={180}>Everything else stays closed</Callout>
  </>
);

export const S6: React.FC = () => {
  const t = useT();
  const items: [string, number][] = [['Sort by type', at(6, 'Sort')], ['Rename', at(6, 'Rename')], ['One Excel sheet', at(6, 'Put')], ['Flag the odd', at(6, 'Flag')], ["Delete nothing", at(6, "don't")]];
  return (
    <>
      <Screen id="s6" views={[[0, 320, 180, 1280], [3.0, 650, 430, 930], [15, 660, 430, 920]]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 850, display: 'flex', justifyContent: 'center', gap: 16, zIndex: 30 }}>
        {items.map(([n, s]) => {
          const p = t(s - 0.1, 0.4, back);
          return <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.white, borderRadius: 50, padding: '14px 24px', fontFamily: sans, fontWeight: 600, fontSize: 28, color: C.ink, boxShadow: '0 18px 36px rgba(11,11,12,0.32)', transform: `translateY(${(1 - p) * 70}px)`, opacity: Math.min(1, p) }}><Check p={t(s + 0.15, 0.3, back)} size={30} />{n}</div>;
        })}
      </div>
    </>
  );
};

export const S7: React.FC = () => (
  <>
    <Screen id="s7" views={[[0, 640, 380, 1100], [1.0, 760, 420, 1000], [6.6, 760, 420, 1000], [7.4, 480, 270, 960], [9.4, 480, 270, 960], [10.2, 440, 240, 1040], [14.5, 470, 260, 980]]} />
    <Callout at={at(7, 'Manual,') - 0.1} until={at(7, 'Once') - 0.1} x={270} y={170} bg={C.green} color={C.white}>Manual: checks with you first</Callout>
    <Callout at={at(7, 'Auto') - 0.1} x={270} y={170}>Auto: runs on, pauses if unsafe</Callout>
  </>
);

export const S8: React.FC = () => {
  const bins: [string, number][] = [['Invoices', 22], ['Cash receipts', 12], ['Bank statements', 3], ['Letters', 2], ['Duplicate', 1]];
  const s = at(8, 'puts') - 0.3;
  const t = useT();
  return (
    <>
      <Screen id="s8" cursor={false} views={[[0, 240, 130, 1300], [1.4, 340, 300, 940], [4.8, 340, 300, 940], [5.1, 360, 330, 1100], [7.0, 360, 310, 1100], [12, 370, 320, 1080]]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 835, display: 'flex', justifyContent: 'center', gap: 16, zIndex: 30 }}>
        {bins.map(([n, c], i) => {
          const p = t(s + i * 0.22, 0.45, back);
          return <div key={n} style={{ background: i === 4 ? AMBER : C.white, borderRadius: 20, padding: '10px 24px', fontFamily: sans, fontWeight: 600, textAlign: 'center', color: C.ink, boxShadow: '0 18px 36px rgba(11,11,12,0.32)', transform: `translateY(${(1 - p) * 90}px)`, opacity: Math.min(1, p) }}><div style={{ fontFamily: serif, fontSize: 52, lineHeight: 1, fontVariantNumeric: 'lining-nums' }}>{Math.round(c * Math.min(1, t(s + i * 0.22, 0.6)))}</div><div style={{ fontSize: 22 }}>{n}</div></div>;
        })}
      </div>
    </>
  );
};

export const S9: React.FC = () => (
  <>
    <Screen id="s9" cursor views={[[0, 0, 190, 1280], [1.2, 0, 250, 780], [5.0, 0, 270, 760], [6.0, 0, 200, 1400], [7.2, 0, 255, 900], [11.9, 0, 255, 860]]} />
    <Callout at={at(9, 'amount.') - 0.4} until={at(9, 'Plus')} x={1240} y={850} bg={C.green} color={C.white} size={38}>Total Rs. 1,78,800</Callout>
    <Callout at={at(9, 'this') - 0.1} x={900} y={750} bg={AMBER} size={36}>Same bill twice: Rs. 5,050, counted once</Callout>
    <Callout at={at(9, "That's") + 0.3} x={1020} y={858} size={30}>It also flagged the rent, billed twice</Callout>
  </>
);

// ---------------- 10. check the originals ----------------
export const S10: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const open = at(10, 'open') - 0.3, match = at(10, 'match') - 0.2, faded = at(10, 'faded') - 0.2, name = at(10, 'name') - 0.3;
  const rows: [string, string, string][] = [['Metro Fuel Point', '21 Dec', '2,180.00'], ['Paperline Stationers', '22 Dec', '5,050.00'], ['Green Leaf Cafe', '15 Dec', '780.00']];
  const names = ['IMG_car.jpg', 'scan0008.pdf', 'IMG_4471.jpg'];
  const step = [match, match + 0.7, match + 1.4];
  const cur = step.filter((s) => sec >= s).length - 1;
  const fade = t(faded, 0.6) * (1 - t(name, 0.4));
  return (
    <Stage keys={[[0, 960, 540, 1], [faded, 960, 540, 1.04], [faded + 0.5, 930, 550, 1.06], [name, 930, 550, 1.06], [name + 0.6, 960, 540, 1]]}>
      <Title at={0.2} y={180} size={74}>Match the originals</Title>
      {names.map((n, i) => {
        const p = t(open + i * 0.2, 0.55, back);
        const front = i === Math.max(0, cur) || (sec > faded && i === 0);
        const isFront = sec > faded ? i === 0 : front;
        return <Doc key={n} d={byName(n)} w={360} style={{ left: 280 + i * 46, top: mix(1100, 300 + i * 34, p), transform: `rotate(${(i - 1) * 5}deg) scale(${isFront ? 1.06 : 0.96})`, zIndex: isFront ? 10 : 3 - i, filter: i === 0 ? `blur(${2.6 * fade}px) contrast(${1 - 0.35 * fade})` : undefined }} />;
      })}
      <Box x={880} y={310} w={820} h={420} style={{ ...card, overflow: 'hidden' }}>
        <div style={{ display: 'flex', padding: '22px 34px', background: C.ink, color: C.paper, fontWeight: 600, fontSize: 28 }}><span style={{ width: 380 }}>Vendor</span><span style={{ width: 140 }}>Date</span><span style={{ flex: 1, textAlign: 'right' }}>Rs.</span></div>
        {rows.map(([v, d, a], i) => (
          <div key={v} style={{ display: 'flex', alignItems: 'center', padding: '0 34px', height: 108, borderBottom: `2px solid ${C.line}`, fontSize: 32, background: i === cur ? C.mint : C.white }}>
            <span style={{ width: 380, display: 'flex', gap: 14, alignItems: 'center' }}><Check p={t(step[i] + 0.3, 0.3, back)} size={34} />{v}</span><span style={{ width: 140 }}>{d}</span><span style={{ flex: 1, textAlign: 'right', fontWeight: 600 }}>{a}{i === 0 && fade > 0.3 ? <span style={{ color: '#B45309' }}> ?</span> : null}</span>
          </div>
        ))}
      </Box>
      <Box x={880} y={760} w={820} style={{ textAlign: 'center', transform: `scale(${t(faded + 0.2, 0.35, back)})`, opacity: 1 - t(name, 0.25) }}><Pill bg={AMBER} color={C.ink}>Faded? Read it yourself.</Pill></Box>
      <Box x={880} y={770} w={820} style={{ textAlign: 'center', opacity: t(name, 0.3) }}><span style={{ fontFamily: serif, fontSize: 60, borderBottom: `4px solid ${C.ink}`, padding: '0 40px', display: 'inline-block', clipPath: `inset(0 ${100 - 100 * t(name + 0.1, 0.9, inOut)}% -20% 0)` }}>Your name is on it</span></Box>
    </Stage>
  );
};

// ---------------- 11. where the files go ----------------
export const S11: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const fly = at(11, 'processed') - 0.4, ask = at(11, 'ask') - 0.2, big = at(11, 'Big') - 0.3;
  const n = t(fly + 0.3, 0.45);
  const env = t(ask, 0.5, back);
  return (
    <Stage keys={[[0, 960, 540, 1.03], [ask, 960, 540, 1.0], [big, 960, 540, 1.0], [big + 0.6, 960, 560, 1.06]]}>
      <Title at={0.1} y={140} size={72}>Your files are processed online</Title>
      <Box x={180} y={280} w={1000} h={520} style={{ transform: `translateY(${(1 - n) * 120}px)`, opacity: n }}>
        <Img src={staticFile('cloud-notice.png')} style={{ width: 920, borderRadius: 18, boxShadow: '0 40px 80px rgba(11,11,12,0.3)' }} />
        <div style={{ position: 'absolute', left: 90, top: 338, height: 30, width: 600 * t(fly + 1.0, 0.8, inOut), background: 'rgba(242,169,59,0.45)', borderRadius: 6 }} />
        <div style={{ marginTop: 14, fontSize: 24, color: C.mute }}>The notice the app showed during this recording</div>
      </Box>
      <Box x={1240} y={300} w={500} h={330} style={{ ...card, transform: `translateX(${(1 - env) * 500}px) rotate(${3 * (1 - env)}deg)`, opacity: sec > ask ? 1 : 0, overflow: 'hidden' }}>
        <svg width="500" height="190" viewBox="0 0 500 190"><path d="M0 0 L250 170 L500 0" fill="none" stroke={C.ink} strokeWidth="5" /></svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center' }}><Pill bg={AMBER} color={C.ink}>Confidential</Pill><div style={{ fontFamily: serif, fontSize: 50, marginTop: 14 }}>Ask your firm first</div></div>
      </Box>
      <Box x={1240} y={680} w={500} h={150} style={{ ...card, padding: '24px 34px', opacity: t(big, 0.3), transform: `translateY(${(1 - t(big, 0.4, back)) * 100}px)` }}>
        <div style={{ fontWeight: 600, fontSize: 30 }}>Plan usage left</div>
        <div style={{ marginTop: 22, height: 30, borderRadius: 16, background: C.line, overflow: 'hidden' }}><div style={{ height: '100%', width: `${mix(100, 38, t(at(11, 'use') - 0.2, 1.4, inOut))}%`, background: C.green }} /></div>
      </Box>
    </Stage>
  );
};

// ---------------- 12. brief it, then the callback and end card ----------------
export const S12: React.FC = () => {
  const t = useT();
  const sec = useCurrentFrame() / 30;
  const copy = at(12, 'copy') - 0.2, fin = at(12, 'finished') - 0.3, not = at(12, 'not') - 0.3;
  const next = at(12, 'So') - 0.15, sends = at(12, 'sends') - 0.2, won = at(12, 'you') - 0.2, end = at(12, 'More') - 0.2;
  const c = t(copy, 0.6, back);
  const lines: [string, string, number][] = [['Finished looks like', 'sorted, renamed, one sheet', fin], ['Do not touch', 'delete nothing', not]];
  const A = t(next, 0.5, inOut), E = t(end, 0.6, inOut);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-1920 * A}px)` }}>
        <Title at={0.1} y={140}>Start with a copy</Title>
        <Folder x={260} y={420} w={340} label="Client files" />
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${mix(-300, 0, c)}px, ${mix(0, 0, c)}px)`, opacity: sec > copy ? 1 : 0 }}><Folder x={560} y={470} w={340} color="#0B7A63" label="Copy" /></div>
        <Box x={1000} y={320} w={680} h={500} style={{ ...card, padding: '40px 50px', transform: `translateY(${(1 - t(fin - 0.6, 0.5, back)) * 800}px) rotate(1.5deg)` }}>
          <div style={{ fontFamily: serif, fontSize: 56 }}>The brief</div>
          {lines.map(([head, text, s]) => (
            <div key={head} style={{ marginTop: 46 }}>
              <div style={{ fontWeight: 600, fontSize: 32, color: C.green }}>{head}</div>
              <div style={{ fontSize: 40, marginTop: 10, borderBottom: `3px solid ${C.line2}`, paddingBottom: 12 }}><span style={{ display: 'inline-block', clipPath: `inset(0 ${100 - 100 * t(s + 0.15, 0.9, inOut)}% -20% 0)` }}>{text}</span></div>
            </div>
          ))}
        </Box>
      </div>
      {sec > next && E < 1 ? (
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${1920 * (1 - A)}px) scale(${mix(1, 0.2, E)})`, opacity: 1 - E }}>
          <Box x={0} y={130} w={1920} style={{ textAlign: 'center', transform: `scale(${t(sends, 0.4, back)})` }}><Pill size={36}>Client sent 40 files</Pill></Box>
          {D.map((d, i) => {
            const fall = t(sends + 0.1 + i * 0.02, 0.45);
            const tidy = t(won + i * 0.012, 0.6, inOut);
            const bin = i < 14 ? 0 : i < 28 ? 1 : 2, k = i % 14;
            const x = mix(190 + (i % 10) * 160 + (random(`x${i}`) - 0.5) * 70, 430 + bin * 450 + (k % 2) * 6, tidy);
            const y = mix(mix(-500, 250 + Math.floor(i / 10) * 140, fall), 560 - k * 14, tidy);
            return <Doc key={d.name} d={d} w={mix(120, 170, tidy)} style={{ left: x, top: y, transform: `rotate(${mix((random(`r${i}`) - 0.5) * 30, 0, tidy)}deg)`, zIndex: i }} />;
          })}
          {['Invoices', 'Receipts', 'The rest'].map((n, i) => (
            <Box key={n} x={430 + i * 450} y={830} w={170} style={{ textAlign: 'center', zIndex: 50, transform: `scale(${t(won + 0.5 + i * 0.1, 0.35, back)})` }}><Pill bg={C.green} color={C.white}>{n}</Pill></Box>
          ))}
          <Title at={at(12, 'Much.') - 0.15} y={222} size={70}>No sigh.</Title>
        </div>
      ) : null}
      {E > 0 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: E, transform: `scale(${mix(1.25, 1, E)})`, textAlign: 'center' }}>
          <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: 610, top: 360, width: 700 }} />
          <div style={{ position: 'absolute', top: 640, width: '100%', fontFamily: serif, fontSize: 62, color: C.ink, opacity: t(end + 0.4, 0.4) }}>More at growxq.com</div>
          <div style={{ position: 'absolute', top: 750, width: 200, left: 860, height: 8, borderRadius: 4, background: C.green, transform: `scaleX(${t(end + 0.7, 0.5)})` }} />
        </div>
      ) : null}
    </>
  );
};

export { Cursor };
