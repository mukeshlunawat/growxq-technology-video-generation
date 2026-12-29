import React from 'react';
import { Easing } from 'remotion';
import { C, Cursor, back, inOut, mix, out4, sans, serif, useT } from '../../lib/ui';
import { G } from '../kit';

// Scene 3: a general toolbox (ChatGPT, Claude), one camera move, then a workbench made for one job (Lovable).
// All times are voice seconds; word positions were read off the pauses in vo/s3.wav.

type Ease = (n: number) => number;
const inCubic = Easing.in(Easing.cubic);

const At: React.FC<{ x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', fontFamily: sans, color: C.ink, ...style }}>{children}</div>
);
const lift = '0 18px 36px rgba(0,0,0,0.28)';
const bar = (x: number, y: number, w: number, color: string = C.line2, h = 12) => <At x={x} y={y} w={w} h={h} style={{ background: color, borderRadius: h }} />;

/* ---------- the general toolbox ---------- */

const Tool: React.FC<{ x: number; y: number; w: number; h: number; rot: number; at: number; children: React.ReactNode }> = ({ x, y, w, h, rot, at, children }) => {
  const t = useT();
  const p = t(at, 0.75, back);
  // every tool climbs out of the box from behind its front wall
  return (
    <At x={x} y={mix(640, y, p)} w={w} h={h} style={{ transform: `rotate(${rot * p}deg)`, filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.3))' }}>{children}</At>
  );
};

const sheet: React.CSSProperties = { background: C.paper, borderRadius: 14 };

const Toolbox: React.FC = () => {
  const t = useT();
  const glow = t(1.85, 0.45, back);
  return (
    <>
      {/* open lid and the dark inside of the box */}
      <At x={470} y={470} w={980} h={130} style={{ background: C.line2, clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 0 100%)' }} />
      <At x={490} y={560} w={940} h={70} style={{ background: G.deep, borderRadius: 16 }} />

      {/* tools are clipped at the box, so none shows below it while still inside */}
      <At x={0} y={0} w={1920} h={640} style={{ overflow: 'hidden' }}>
      {/* pencil */}
      <Tool x={520} y={300} w={70} h={330} rot={-16} at={-0.45}>
        <svg width="70" height="330" viewBox="0 0 70 330">
          <path d="M8 62 L35 6 L62 62 Z" fill={C.paper} /><path d="M26 25 L35 6 L44 25 Z" fill={C.ink} />
          <rect x="8" y="62" width="54" height="260" fill={C.green} /><rect x="26" y="62" width="18" height="260" fill="rgba(255,255,255,0.28)" />
        </svg>
      </Tool>
      {/* calculator */}
      <Tool x={620} y={300} w={170} h={300} rot={-7} at={-0.1}>
        <At x={0} y={0} w={170} h={300} style={sheet} />
        <At x={18} y={18} w={134} h={58} style={{ background: C.ink, borderRadius: 8, color: C.paper, fontWeight: 600, fontSize: 34, textAlign: 'right', padding: '8px 14px' }}>1,250</At>
        {Array.from({ length: 12 }).map((_, i) => <At key={i} x={18 + (i % 3) * 48} y={94 + Math.floor(i / 3) * 46} w={38} h={34} style={{ background: i === 11 ? C.green : C.line2, borderRadius: 8 }} />)}
      </Tool>
      {/* chart */}
      <Tool x={800} y={340} w={190} h={250} rot={-4} at={0.3}>
        <At x={0} y={0} w={190} h={250} style={sheet} />
        {[60, 100, 80, 140].map((h, i) => <At key={i} x={24 + i * 38} y={190 - h} w={28} h={h} style={{ background: i === 3 ? C.green : C.line2 }} />)}
        {bar(20, 196, 150, C.ink, 6)}
      </Tool>
      {/* magnifier */}
      <Tool x={1245} y={300} w={180} h={320} rot={12} at={0.65}>
        <svg width="180" height="320" viewBox="0 0 180 320">
          <rect x="74" y="150" width="32" height="170" rx="16" fill={C.line2} />
          <circle cx="90" cy="88" r="74" fill="rgba(217,240,233,0.9)" stroke={C.paper} strokeWidth="22" />
          <path d="M56 70 Q66 46 92 42" fill="none" stroke={C.white} strokeWidth="9" strokeLinecap="round" />
        </svg>
      </Tool>
      {/* speech bubble */}
      <Tool x={1330} y={215} w={210} h={160} rot={8} at={0.95}>
        <At x={0} y={0} w={210} h={130} style={{ background: C.green, borderRadius: 40 }} />
        <At x={40} y={112} w={44} h={44} style={{ background: C.green, clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
        {bar(36, 42, 138, C.white)}{bar(36, 76, 96, C.white)}
      </Tool>
      {/* a small web page: they build these too */}
      <Tool x={955} y={200} w={300} h={300} rot={2} at={1.4}>
        <At x={0} y={0} w={300} h={290} style={{ background: C.white, borderRadius: 16, overflow: 'hidden', border: `${5 * glow}px solid ${C.green}` }}>
          <At x={0} y={0} w={300} h={38} style={{ background: C.line }} />
          {[0, 1, 2].map((i) => <At key={i} x={14 + i * 22} y={13} w={12} h={12} style={{ borderRadius: 12, background: C.mute }} />)}
          <At x={18} y={54} w={254} h={72} style={{ background: C.green, borderRadius: 8 }} />
          {bar(34, 74, 150, C.white)}{bar(34, 98, 100, C.mint)}
          {[0, 1, 2].map((i) => <At key={i} x={18 + i * 88} y={142} w={78} h={70} style={{ background: C.mint, borderRadius: 8 }} />)}
        </At>
      </Tool>
      <At x={955 + 40} y={mix(215, 150, glow)} w={220} h={58} style={{ background: C.paper, borderRadius: 30, textAlign: 'center', lineHeight: '58px', fontSize: 32, fontWeight: 600, transform: `scale(${glow})`, boxShadow: lift }}>Web pages</At>

      </At>

      {/* front wall of the box carries the names */}
      <At x={460} y={592} w={1000} h={270} style={{ background: C.paper, borderRadius: '14px 14px 34px 34px', boxShadow: lift }} />
      <At x={460} y={592} w={1000} h={34} style={{ background: C.green, borderRadius: '14px 14px 0 0' }} />
      {[540, 1320].map((x) => <At key={x} x={x} y={626} w={60} h={46} style={{ background: C.line2, borderRadius: '0 0 12px 12px' }} />)}
      <At x={460} y={668} w={1000} style={{ textAlign: 'center', fontFamily: serif, fontWeight: 500, fontSize: 104, lineHeight: 1 }}>ChatGPT, Claude</At>
      <At x={460} y={794} w={1000} style={{ textAlign: 'center', fontSize: 34, fontWeight: 500, color: C.mute }}>General toolbox, many kinds of work</At>
    </>
  );
};

/* ---------- the workbench ---------- */

const SLOT = [420, 780, 1160, 1520];
const SNUG = [462, 800, 1148, 1482];
const OUTLINE = [
  { w: 196, h: 372 }, { w: 320, h: 372 }, { w: 270, h: 330 }, { w: 300, h: 210 },
];
const FLOOR = 716; // parts stand on this line

/** A part slides in from the right along the bench and lands exactly on `land`. */
const Part: React.FC<{ i: number; land: number; label: string; children: React.ReactNode }> = ({ i, land, label, children }) => {
  const t = useT();
  const { w, h } = OUTLINE[i];
  const go = t(land - 0.55, 0.55, out4);
  const thud = t(land - 0.04, 0.09, out4) * (1 - t(land + 0.05, 0.3, back));
  const cx = mix(SLOT[i], SNUG[i], t(18.65, 0.95, inOut));
  const x = mix(2180, cx, go);
  return (
    <>
      <At x={x - w / 2} y={FLOOR - h} w={w} h={h} style={{ transformOrigin: '50% 100%', transform: `skewX(${-9 * (1 - go)}deg) scale(${1 + 0.05 * thud}, ${1 - 0.06 * thud})` }}>{children}</At>
      {/* the label comes up on the bench front */}
      <At x={cx - 190} y={767} w={380} h={66} style={{ overflow: 'hidden' }}>
        <At x={0} y={mix(70, 8, t(land - 0.05, 0.35, out4))} w={380} style={{ textAlign: 'center', fontSize: 36, fontWeight: 600, lineHeight: '50px' }}>{label}</At>
      </At>
    </>
  );
};

const Slot: React.FC<{ i: number; at: number; land: number }> = ({ i, at, land }) => {
  const t = useT();
  const { w, h } = OUTLINE[i];
  const p = t(at, 0.55, back);
  if (t(land, 0.01) >= 1) return null;
  return (
    <svg width={w + 20} height={h + 20} style={{ position: 'absolute', left: SLOT[i] - w / 2 - 10, top: FLOOR - h - 10, transform: `scale(${p})`, transformOrigin: '50% 100%' }}>
      <rect x="10" y="10" width={w} height={h} rx="26" fill="rgba(4,42,35,0.55)" stroke={C.paper} strokeOpacity="0.75" strokeWidth="4" strokeDasharray="18 14" />
    </svg>
  );
};

const Phone: React.FC = () => {
  const t = useT();
  const scroll = t(11.25, 1.0, inOut);
  return (
    <At x={0} y={0} w={196} h={372} style={{ background: C.ink, borderRadius: 34, border: `3px solid ${C.paper}`, boxShadow: lift }}>
      <At x={10} y={12} w={170} h={342} style={{ background: C.white, borderRadius: 24, overflow: 'hidden' }}>
        <At x={0} y={-140 * scroll} w={170} h={560}>
          {[0, 1, 2, 3, 4].map((i) => (
            <At key={i} x={14} y={144 + i * 92} w={142} h={78} style={{ background: C.mint, borderRadius: 12 }}>{bar(14, 20, 90, C.green)}{bar(14, 46, 112, C.line2, 9)}</At>
          ))}
        </At>
        {/* the header stays put while the page scrolls under it */}
        <At x={0} y={0} w={170} h={130} style={{ background: C.green }} />
        <At x={14} y={50} style={{ fontFamily: serif, fontSize: 34, color: C.white }}>Neemstone</At>
        {bar(16, 100, 96, C.mint, 10)}
        <At x={50} y={8} w={70} h={18} style={{ background: C.ink, borderRadius: 12 }} />
      </At>
    </At>
  );
};

const Enquiries: React.FC = () => {
  const t = useT();
  const press = t(13.3, 0.1) * (1 - t(13.42, 0.2));
  const drop = t(13.45, 0.45, inCubic);
  const saved = t(13.88, 0.35, back);
  const field: React.CSSProperties = { border: `2px solid ${C.line2}`, borderRadius: 10, fontSize: 26, color: C.mute, padding: '4px 12px' };
  return (
    <>
      <At x={0} y={0} w={320} h={246} style={{ background: C.white, borderRadius: 24, boxShadow: lift }}>
        <At x={24} y={20} w={272} h={46} style={field}>Name</At>
        <At x={24} y={76} w={272} h={82} style={field}>Message</At>
        <At x={24} y={172} w={272} h={54} style={{ background: C.green, color: C.white, borderRadius: 12, textAlign: 'center', fontSize: 28, fontWeight: 600, lineHeight: '54px', transform: `scale(${1 - 0.08 * press})` }}>Send</At>
      </At>
      {/* the tray that keeps what was sent */}
      <At x={0} y={256} w={320} h={116} style={{ background: C.warm, borderRadius: 20, boxShadow: lift }}>
        <At x={22} y={12} style={{ fontSize: 26, fontWeight: 600, color: C.mute }}>Saved</At>
        {bar(24, 96, 272, C.line, 10)}
      </At>
      <At x={mix(60, 20, drop)} y={mix(176, 302, drop)} w={mix(200, 280, drop)} h={54} style={{ background: C.mint, border: `3px solid ${C.green}`, borderRadius: 12, opacity: drop > 0 ? 1 : 0, transform: `scale(${1 + 0.04 * saved * (1 - t(14.2, 0.3))})` }}>
        <At x={16} y={9} style={{ fontSize: 26, fontWeight: 600 }}>New enquiry</At>
        <svg width="34" height="34" viewBox="0 0 24 24" style={{ position: 'absolute', right: 12, top: 7, transform: `scale(${saved})` }}>
          <circle cx="12" cy="12" r="12" fill={C.green} /><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </At>
    </>
  );
};

const Shield: React.FC = () => {
  const t = useT();
  const sweep = t(15.6, 0.7, inOut);
  const tick = t(16.25, 0.4, out4);
  const d = 'M135 8 L258 54 V158 C258 240 204 298 135 322 C66 298 12 240 12 158 V54 Z';
  return (
    <svg width="270" height="330" viewBox="0 0 270 330" style={{ overflow: 'visible', filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.28))' }}>
      <defs><clipPath id="s3shield"><path d={d} /></clipPath></defs>
      <path d={d} fill={C.paper} />
      <g clipPath="url(#s3shield)">
        <rect x="0" y="0" width="270" height={330 * sweep} fill={C.mint} />
        {sweep > 0 && sweep < 1 ? <rect x="0" y={330 * sweep - 7} width="270" height="14" fill={C.green} /> : null}
      </g>
      <path d={d} fill="none" stroke={C.green} strokeWidth="12" strokeLinejoin="round" />
      <path d="M76 160 L118 204 L198 112" fill="none" stroke={C.green} strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="190" strokeDashoffset={190 * (1 - tick)} opacity={tick > 0 ? 1 : 0} />
    </svg>
  );
};

const Publish: React.FC = () => {
  const t = useT();
  const press = t(17.42, 0.09) * (1 - t(17.56, 0.3, back));
  const ring = t(17.5, 0.55, out4);
  const come = t(17.0, 0.42, inOut);
  const leave = t(17.9, 0.6, inCubic);
  return (
    <>
      <At x={14} y={112} w={272} h={98} style={{ background: C.paper, borderRadius: 24, boxShadow: lift }} />
      {ring > 0 && ring < 1 ? <At x={-40 * ring} y={16 - 30 * ring} w={300 + 80 * ring} h={130 + 60 * ring} style={{ border: `${7 * (1 - ring)}px solid ${C.mint}`, borderRadius: 90 }} /> : null}
      <At x={0} y={16 + 24 * press} w={300} h={130} style={{ background: C.green, borderRadius: 66, color: C.white, fontSize: 54, fontWeight: 600, textAlign: 'center', lineHeight: '130px', boxShadow: `0 ${24 - 20 * press}px 0 #00765D` }}>Publish</At>
      {come > 0 && leave < 1 ? <Cursor x={mix(420, 214, come) + 620 * leave} y={mix(-150, 92, come) - 40 * leave} press={t(17.36, 0.08) * (1 - t(17.54, 0.15))} /> : null}
    </>
  );
};

const Bench: React.FC = () => {
  const t = useT();
  const sign = t(3.45, 0.55, back);
  const chip1 = t(5.2, 0.45, back);
  const chip2 = t(5.95, 0.45, back);
  const rail = t(9.3, 0.85, inOut);
  const frame = t(18.75, 1.1, inOut);
  const badge = t(19.95, 0.45, back);
  const chip: React.CSSProperties = { background: C.green, color: C.white, borderRadius: 30, fontSize: 34, fontWeight: 600, textAlign: 'center', lineHeight: '56px' };
  return (
    <>
      {/* back board */}
      <At x={190} y={300} w={1540} h={432} style={{ background: G.raise, borderRadius: '28px 28px 0 0' }} />
      {/* name sign, dropped onto the board */}
      <At x={610} y={mix(-260, 122, sign)} w={700} h={190} style={{ background: C.paper, borderRadius: 26, boxShadow: lift }}>
        <At x={0} y={mix(40, 8, t(5.05, 0.4, inOut))} w={700} style={{ textAlign: 'center', fontFamily: serif, fontWeight: 500, fontSize: 98, lineHeight: 1.05 }}>Lovable</At>
        <At x={104} y={119} w={232} h={56} style={{ ...chip, transform: `scale(${chip1})` }}>websites</At>
        <At x={350} y={119} w={66} style={{ textAlign: 'center', fontSize: 34, lineHeight: '56px', color: C.mute, transform: `scale(${chip2})` }}>and</At>
        <At x={430} y={119} w={166} h={56} style={{ ...chip, transform: `scale(${chip2})` }}>apps</At>
      </At>

      <Slot i={0} at={7.05} land={11.05} />
      <Slot i={1} at={7.6} land={12.55} />
      <Slot i={2} at={8.15} land={15.55} />
      <Slot i={3} at={8.7} land={17.15} />

      {/* bench: top, front and legs */}
      {[300, 1570].map((x) => <At key={x} x={x} y={836} w={50} h={66} style={{ background: C.line2 }} />)}
      <At x={180} y={716} w={1560} h={38} style={{ background: C.paper, borderRadius: 10, boxShadow: lift }} />
      <At x={200} y={754} w={1520} h={86} style={{ background: C.warm, borderRadius: '0 0 16px 16px' }} />
      <At x={200} y={754} w={1520 * rail} h={11} style={{ background: C.green }} />

      <Part i={0} land={11.05} label="Phone preview"><Phone /></Part>
      <Part i={1} land={12.55} label="Saved enquiries"><Enquiries /></Part>
      <Part i={2} land={15.55} label="Security check"><Shield /></Part>
      <Part i={3} land={17.15} label="Publish"><Publish /></Part>

      {/* one line closes around the four: a single kit */}
      {frame > 0 ? (
        <svg width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d="M960 716 H266 Q246 716 246 696 V346 Q246 326 266 326 H1654 Q1674 326 1674 346 V696 Q1674 716 1654 716 H960" fill="none" stroke={C.green} strokeWidth="9" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - frame} />
        </svg>
      ) : null}
      <svg width="92" height="92" viewBox="0 0 24 24" style={{ position: 'absolute', left: 1628, top: 280, transform: `scale(${badge})` }}>
        <circle cx="12" cy="12" r="11" fill={C.green} stroke={C.paper} strokeWidth="1.6" /><path d="M7 12.4l3.4 3.4 6.8-7.2" fill="none" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
};

export const S3: React.FC = () => {
  const t = useT();
  const cam = t(3.05, 1.35, inOut); // the one camera move
  const lean: Ease = (n) => n;
  const push = 1 + 0.035 * t(0, 3.05, lean) * (1 - cam);
  return (
    <>
      <At x={0} y={0} w={1920} h={1080} style={{ overflow: 'hidden' }}>
        <At x={-1920 * cam} y={0} w={3840} h={1080}>
          <At x={0} y={900} w={3840} h={6} style={{ background: G.deep }} />
          <At x={0} y={0} w={1920} h={1080} style={{ transform: `scale(${push})`, transformOrigin: '960px 620px' }}><Toolbox /></At>
          <At x={1920} y={0} w={1920} h={1080}><Bench /></At>
        </At>
      </At>
      <At x={80} y={865} style={{ fontSize: 26, fontWeight: 500, color: 'rgba(239,238,231,0.7)', border: '2px solid rgba(239,238,231,0.35)', borderRadius: 30, padding: '5px 20px' }}>Illustration</At>
    </>
  );
};
