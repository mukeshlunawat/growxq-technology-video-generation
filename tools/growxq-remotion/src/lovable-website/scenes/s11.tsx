// Scene 11, "Check by hand": the real page under review on a paper sheet, the test message found, the rule book.
import React from 'react';
import { Easing, Img, staticFile, useCurrentFrame } from 'remotion';
import { C, sans, serif } from '../../lib/ui';
import { G, ST } from '../kit';

const io = Easing.inOut(Easing.cubic);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const prog = (t: number, at: number, dur: number, e: (n: number) => number = io) => e(clamp01((t - at) / dur));
const pop = (t: number, at: number) => prog(t, at, 0.4, Easing.out(Easing.back(1.8)));

/** Monotone cubic through (time, value) keys: one continuous move that only rests where keys repeat. */
const spline = (t: number, k: [number, number][]) => {
  const n = k.length;
  if (t <= k[0][0]) return k[0][1];
  if (t >= k[n - 1][0]) return k[n - 1][1];
  const d = k.slice(1).map((p, i) => (p[1] - k[i][1]) / (p[0] - k[i][0]));
  const m = k.map((_, i) => (i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
  let i = 0;
  while (t > k[i + 1][0]) i++;
  const h = k[i + 1][0] - k[i][0];
  const u = (t - k[i][0]) / h;
  return k[i][1] * (2 * u ** 3 - 3 * u ** 2 + 1) + m[i] * h * (u ** 3 - 2 * u ** 2 + u) + k[i + 1][1] * (-2 * u ** 3 + 3 * u ** 2) + m[i + 1] * h * (u ** 3 - u ** 2);
};

const paper: React.CSSProperties = { background: C.paper, borderRadius: 18, boxShadow: '0 30px 70px rgba(4,42,35,0.55)' };

/** A window onto part of a real capture. */
const Crop: React.FC<{ src: string; natW: number; x: number; y: number; w: number; h: number; s: number }> = ({ src, natW, x, y, w, h, s }) => (
  <div style={{ position: 'relative', width: w * s, height: h * s, overflow: 'hidden', borderRadius: 8 }}>
    <Img src={staticFile(src)} style={{ position: 'absolute', left: -x * s, top: -y * s, width: natW * s, maxWidth: 'none' }} />
  </div>
);

const Tick: React.FC<{ p: number; x: number; y: number; size?: number }> = ({ p, x, y, size = 58 }) =>
  p <= 0 ? null : (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${p})` }}>
      <circle cx="12" cy="12" r="11" fill={C.green} stroke={C.paper} strokeWidth="1.4" />
      <path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

const Line: React.FC<{ x1: number; x2: number; y: number; p: number; color?: string; h?: number }> = ({ x1, x2, y, p, color = C.green, h = 7 }) =>
  p <= 0 ? null : <div style={{ position: 'absolute', left: x1, top: y - h / 2, width: (x2 - x1) * p, height: h, borderRadius: h, background: color }} />;

// Home page crop: source x 170-1150, y 0-850.
const K = 1.3;
const SW = 980 * K + 52;
const SH = 850 * K + 52;
const sx = (u: number) => 26 + (u - 170) * K;
const sy = (v: number) => 26 + v * K;

const Pen: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: 'absolute', left: x, top: y - 300, overflow: 'visible', filter: 'drop-shadow(10px 16px 10px rgba(11,11,12,0.45))' }}>
    <g transform="translate(0 300) rotate(-42)">
      <path d="M0 0 L46 -17 L46 17 Z" fill={C.paper} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 0 L17 -6.3 L17 6.3 Z" fill={C.ink} />
      <rect x="46" y="-19" width="30" height="38" fill={C.green} />
      <rect x="76" y="-19" width="190" height="38" rx="6" fill={C.ink} stroke={C.paper} strokeWidth="3" />
      <rect x="150" y="-27" width="100" height="9" rx="4" fill={C.paper} />
    </g>
  </svg>
);

const Review: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(11);
  const n = s[1] + 0.28; // "names"
  const sv = s[1] + 1.02; // "services"
  const ph = s[1] + 1.93; // "phone number"
  const q = s[2] + 0.5; // "testimonial"
  const fig = s[2] + 1.55; // "figure"
  const drop = s[2] + 2.75;
  const scale = spline(t, [[0, 0.64], [1.1, 0.7], [n, 0.8], [ph + 0.45, 0.8], [q, 1]]);
  const cy = spline(t, [[0, 578], [1.1, 560], [n, 548], [ph + 0.45, 566], [s[2], 800], [q, 1090], [drop + 0.6, 1100]]);
  const slipIn = prog(t, s[2] - 0.25, 0.6, Easing.out(Easing.cubic));
  const fall = prog(t, drop, 0.55, Easing.in(Easing.cubic));
  // pen tip, in sheet coordinates
  const keys: [number, number, number][] = [
    [0, SW + 260, 300], [0.5, sx(1090), sy(250)], [1.6, sx(930), sy(410)], [n - 0.05, sx(214), sy(78)],
    [n + 0.4, sx(370), sy(78)], [sv - 0.08, sx(693), sy(598)], [sv + 0.22, sx(908), sy(598)], [sv + 0.38, sx(214), sy(636)], [sv + 0.66, sx(483), sy(636)],
    [ph + 0.02, sx(362), sy(775)], [ph + 0.4, sx(503), sy(775)],
    [q - 0.05, 96, 1243], [q + 0.6, 748, 1243], [fig - 0.05, 858, 1243], [fig + 0.45, 1222, 1243], [drop + 0.5, SW + 120, 1120],
  ];
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [a, b] = [keys[i], keys[i + 1]];
  const u = io(clamp01((t - a[0]) / (b[0] - a[0])));
  const pen = { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u) };
  const read = prog(t, 0.15, 1.9, Easing.inOut(Easing.sin)); // "read every line"
  const tag = (at: number, x: number, y: number, label: string) => (
    <>
      <Tick p={pop(t, at)} x={x} y={y} />
      {pop(t, at) > 0 ? <div style={{ position: 'absolute', left: x + 40, top: y - 24, height: 48, lineHeight: '48px', padding: '0 18px', borderRadius: 26, background: C.paper, color: C.ink, fontFamily: sans, fontWeight: 600, fontSize: 34, whiteSpace: 'nowrap', transform: `scaleX(${pop(t, at)})`, transformOrigin: 'left' }}>{label}</div> : null}
    </>
  );
  return (
    <div style={{ position: 'absolute', left: 0, top: 122, width: 1920, height: 792, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 960 - (SW / 2) * scale, top: 398 - cy * scale, width: SW, height: SH, transformOrigin: '0 0', transform: `scale(${scale})` }}>
        <div style={{ position: 'absolute', inset: 0, padding: 26, ...paper }}>
          <Crop src="footage/site-home.png" natW={1920} x={170} y={0} w={980} h={850} s={K} />
        </div>
        {t < 2.3 ? <div style={{ position: 'absolute', left: 26, top: lerp(26, SH - 100, read), width: SW - 52, height: 74, background: 'rgba(0,166,130,0.24)', borderTop: `4px solid ${C.green}`, borderBottom: `4px solid ${C.green}` }} /> : null}
        <Line x1={sx(214)} x2={sx(370)} y={sy(78)} p={prog(t, n - 0.05, 0.45)} />
        <Line x1={sx(693)} x2={sx(908)} y={sy(598)} p={prog(t, sv - 0.08, 0.3)} />
        <Line x1={sx(214)} x2={sx(483)} y={sy(636)} p={prog(t, sv + 0.38, 0.28)} />
        <Line x1={sx(362)} x2={sx(503)} y={sy(775)} p={prog(t, ph + 0.02, 0.38)} />
        {tag(n + 0.4, sx(430), sy(54), 'Name')}
        {tag(sv + 0.66, sx(952), sy(618), 'Services')}
        {tag(ph + 0.4, sx(805), sy(757), 'Phone')}
        {slipIn > 0 && fall < 1 ? (
          <div style={{ position: 'absolute', left: 40 + (1 - slipIn) * 1500, top: 1160 + fall * 700, width: SW - 80, height: 220, ...paper, background: C.warm, border: `3px dashed ${C.mute}`, boxSizing: 'border-box', transform: `rotate(${-1.2 + fall * 9}deg)`, fontFamily: serif, color: C.ink }}>
            <div style={{ position: 'absolute', left: 56, top: 48, fontSize: 48, whiteSpace: 'nowrap', width: 652 }}>“The best accountants in town!”</div>
            <div style={{ position: 'absolute', left: 818, top: 48, fontSize: 48, whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums' }}>500+ clients</div>
            <div style={{ position: 'absolute', left: 782, top: 30, width: 2, height: 100, background: C.line2 }} />
            <div style={{ position: 'absolute', left: 56, top: 150, fontFamily: sans, fontSize: 30, fontWeight: 600, color: C.mute }}>Illustration, not on the real page</div>
          </div>
        ) : null}
        {fall < 1 ? (
          <div style={{ position: 'absolute', inset: 0, transform: `translateY(${fall * 700}px)` }}>
            <Line x1={96} x2={748} y={1243} p={prog(t, q - 0.05, 0.65)} color={C.ink} h={9} />
            <Line x1={858} x2={1222} y={1243} p={prog(t, fig - 0.05, 0.5)} color={C.ink} h={9} />
          </div>
        ) : null}
        <Pen x={pen.x} y={pen.y} />
      </div>
    </div>
  );
};

const Head: React.FC<{ children: React.ReactNode; y: number }> = ({ children, y }) => (
  <div style={{ position: 'absolute', left: 0, width: 1920, top: y, textAlign: 'center', fontFamily: serif, fontWeight: 500, fontSize: 62, color: C.paper }}>{children}</div>
);

// Contact form: source x 90-1890, y 245-1140, shown at 0.7. Saved row: source x 1336-2825, y 430-600, shown at 1.
const FORM = { x: 330 - 18, y: 232, s: 0.7 };
const ROW = { x: 215 - 24, y: 420 };

const Form: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(11);
  const field = prog(t, s[3] + 0.45, 0.5); // "test message"
  const press = prog(t, s[3] + 1.15, 0.14) - prog(t, s[3] + 1.32, 0.18);
  const ring: React.CSSProperties = { position: 'absolute', border: `6px solid ${C.green}`, borderRadius: 14, boxSizing: 'border-box' };
  return (
    <>
      <Head y={132}>The contact form on the site</Head>
      <div style={{ position: 'absolute', left: FORM.x, top: FORM.y, padding: 18, ...paper }}>
        <Crop src="footage/site-contact.png" natW={1970} x={90} y={245} w={1800} h={895} s={FORM.s} />
        {field > 0 ? <div style={{ ...ring, left: 18 + 14, top: 18 + 292, width: 1228, height: 232, clipPath: `inset(0 ${(1 - field) * 100}% 0 0)` }} /> : null}
        {t > s[3] + 1.1 ? <div style={{ ...ring, left: 18 + 8, top: 18 + 541, width: 244, height: 85, transform: `scale(${1 - 0.1 * press})` }} /> : null}
      </div>
    </>
  );
};

const Saved: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(11);
  const found = prog(t, s[3] + 2.75, 0.55); // "find it"
  const chip = pop(t, s[3] + 3.8);
  return (
    <>
      <Head y={150}>Saved enquiries, in Lovable</Head>
      <div style={{ position: 'absolute', left: 0, width: 1920, top: 272, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily: sans, fontWeight: 600, fontSize: 36, color: C.paper }}>
        {['More', 'Database', 'contact_submissions'].map((w, i) => <React.Fragment key={w}>{i ? <span>›</span> : null}<span style={{ background: G.raise, borderRadius: 40, padding: '14px 34px' }}>{w}</span></React.Fragment>)}
      </div>
      <div style={{ position: 'absolute', left: ROW.x, top: ROW.y, padding: 24, ...paper, background: C.white }}>
        <Crop src="footage/lovable-saved-enquiries.png" natW={2880} x={1336} y={430} w={1489} h={170} s={1} />
        {found > 0 ? <div style={{ position: 'absolute', left: 24 + 10, top: 24 + 80, width: 1462, height: 66, border: `6px solid ${C.green}`, borderRadius: 12, boxSizing: 'border-box', clipPath: `inset(0 ${(1 - found) * 100}% 0 0)`, background: 'rgba(0,166,130,0.14)' }} /> : null}
      </div>
      {chip > 0 ? (
        <div style={{ position: 'absolute', left: 760, top: 750, width: 400, height: 92, borderRadius: 50, background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, transform: `scale(${chip})` }}>
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
          Found it
        </div>
      ) : null}
    </>
  );
};

/** The test message itself: lifts off the form and drops into the saved row while the camera follows. */
const Message: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(11);
  const lift = pop(t, s[3] + 1.25);
  const fly = prog(t, s[3] + 1.6, 1.15);
  const sink = prog(t, s[3] + 2.7, 0.3);
  if (lift <= 0 || sink >= 1) return null;
  // world x: the form stands at 1920, the saved row at 3840
  const x = lerp(1920 + 640, 3840 + 1000, fly);
  const y = lerp(690, ROW.y + 24 + 113, fly) - Math.sin(Math.PI * fly) * 330;
  return (
    <div style={{ position: 'absolute', left: x - 290, top: y - 58, width: 580, height: 116, ...paper, border: `4px solid ${C.green}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', transform: `scale(${lift * (1 - 0.75 * sink)}) rotate(${-5 * Math.sin(Math.PI * fly)}deg)`, fontFamily: sans, color: C.ink, fontSize: 32, fontWeight: 600, whiteSpace: 'nowrap' }}>
      <svg width="54" height="42" viewBox="0 0 26 20" fill="none" stroke={C.green} strokeWidth="2.2" strokeLinejoin="round" style={{ flex: 'none' }}><rect x="1.5" y="1.5" width="23" height="17" rx="3" /><path d="M2.5 3.5L13 11.5 23.5 3.5" /></svg>
      Test message. Please ignore.
    </div>
  );
};

const PW = 424;
const PH = 610;

const Rules: React.FC<{ t: number }> = ({ t }) => {
  const s = ST(11);
  const open = prog(t, s[4] + 1.0, 0.85);
  const strict = prog(t, s[4] + 2.9, 0.6); // "advocates ... strict"
  const flag = prog(t, s[4] + 4.7, 0.45, Easing.out(Easing.back(1.7))); // "check yours first"
  const small = 700 / 980;
  const mx = (u: number) => 16 + (u - 170) * small;
  const my = (v: number) => 16 + v * small;
  const title = (dark: boolean) => (
    <div style={{ position: 'absolute', left: 44, right: 30, top: 120, fontFamily: serif, fontWeight: 500, fontSize: 58, lineHeight: 1.08, color: dark ? C.paper : C.ink }}>
      Your professional body’s website rules
      <div style={{ width: 110, height: 8, background: C.green, marginTop: 30 }} />
    </div>
  );
  const bar = (y: number, w: number) => <div style={{ position: 'absolute', left: 44, top: y, width: w, height: 16, borderRadius: 8, background: C.line2 }} />;
  const angle = 180 * open;
  return (
    <>
      <div style={{ position: 'absolute', left: 130, top: 195, padding: 16, ...paper }}>
        <Crop src="footage/site-home.png" natW={1920} x={170} y={0} w={980} h={850} s={small} />
        <Tick p={1} x={mx(430)} y={my(54)} size={46} />
        <Tick p={1} x={mx(952)} y={my(618)} size={46} />
        <Tick p={1} x={mx(805)} y={my(757)} size={46} />
      </div>
      {/* right-hand page, under the cover */}
      <div style={{ position: 'absolute', left: 1350, top: 205, width: PW, height: PH, ...paper, background: C.warm, borderRadius: '4px 22px 22px 4px' }}>
        {bar(70, 300)}{bar(112, 336)}{bar(154, 250)}
        <div style={{ position: 'absolute', left: 44, top: 222, fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.ink, whiteSpace: 'nowrap', opacity: strict > 0 ? 1 : 0 }}>
          Advocates: strict
          <div style={{ height: 8, borderRadius: 4, background: C.green, width: `${strict * 100}%`, marginTop: 8 }} />
        </div>
        {bar(316, 336)}{bar(358, 290)}{bar(400, 320)}
        {flag > 0 ? (
          <div style={{ position: 'absolute', left: 44, top: 468, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 28px', borderRadius: 16, border: `5px solid ${G.amber}`, background: C.white, fontFamily: sans, fontWeight: 600, fontSize: 36, color: C.ink, whiteSpace: 'nowrap', transform: `scale(${lerp(1.7, 1, flag)}) rotate(-3deg)` }}>
            <svg width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={G.amber} /><path d="M12 6v7.5M12 17.4v.2" stroke={C.ink} strokeWidth="3" strokeLinecap="round" /></svg>
            Check first
          </div>
        ) : null}
      </div>
      {/* the cover turns about the spine */}
      <div style={{ position: 'absolute', left: 1350, top: 205, width: PW, height: PH, perspective: 2200 }}>
        {angle <= 90 ? (
          <div style={{ position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-angle}deg)`, background: G.deep, border: `5px solid ${C.green}`, boxSizing: 'border-box', borderRadius: '4px 22px 22px 4px', boxShadow: '0 30px 70px rgba(4,42,35,0.55)' }}>{title(true)}</div>
        ) : null}
      </div>
      {angle > 90 ? (
        <div style={{ position: 'absolute', left: 1350 - PW, top: 205, width: PW, height: PH, perspective: 2200 }}>
          <div style={{ position: 'absolute', inset: 0, transformOrigin: 'right center', transform: `rotateY(${180 - angle}deg)`, ...paper, borderRadius: '22px 4px 4px 22px', borderRight: `3px solid ${C.line2}` }}>{title(false)}</div>
        </div>
      ) : null}
    </>
  );
};

export const S11: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const s = ST(11);
  const pan = Easing.inOut(Easing.poly(4));
  // one camera, always travelling the same way: page, form, saved row, rule book
  const cam = 1920 * (prog(t, s[3] - 0.4, 0.75, pan) + prog(t, s[3] + 1.6, 1.15) + prog(t, s[4] - 0.3, 0.75, pan));
  const station = (i: number, node: React.ReactNode) =>
    Math.abs(cam - 1920 * i) < 1920 ? <div style={{ position: 'absolute', left: 1920 * i, top: 0, width: 1920, height: 1080 }}>{node}</div> : null;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -cam, top: 0 }}>
        {station(0, <Review t={t} />)}
        {station(1, <Form t={t} />)}
        {station(2, <Saved t={t} />)}
        {station(3, <Rules t={t} />)}
        <Message t={t} />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 865, height: 44, lineHeight: '42px', padding: '0 20px', borderRadius: 24, border: '2px solid rgba(239,238,231,0.45)', color: 'rgba(239,238,231,0.7)', background: G.ground, fontFamily: sans, fontSize: 26 }}>Illustration</div>
    </div>
  );
};
