import React from 'react';
import { AbsoluteFill, Audio, Composition, Easing, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, sans } from './ui';
import { at, PRE, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, VOT } from './scenes';
import { FOOT } from './screen';

const FPS = 30;
const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
const TAIL = [0.8, 0.8, 0.7, 0.8, 0.8, 0.8, 0.8, 1.0, 1.0, 0.8, 0.8, 4.0];
const BG = SCENES.map(() => C.paper);
const V = SCENES.map((_, i) => VOT[`s${i + 1}`]);
const LEN = V.map((s, i) => Math.round((PRE + s.total + TAIL[i]) * FPS));
const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = LEN.reduce((a, b) => a + b, 0);
const voAt = (i: number) => START[i] + Math.round(PRE * FPS);

// Cut-the-curve seam in the film's current (LEFT). HOLD: the recording window stays put between screen scenes.
const HOLD = [5, 6, 7, 8];
const OUT = 9, IN = 12, D = 900;
const Page: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const pushIn = i > 0 && !HOLD.includes(i);
  const pushOut = i < SCENES.length - 1 && !HOLD.includes(i + 1);
  const enter = pushIn ? D * (1 - interpolate(f, [0, IN], [0, 1], { ...clamp, easing: Easing.out(Easing.poly(4)) })) : 0;
  const exit = pushOut ? -D * interpolate(f, [LEN[i] - OUT, LEN[i]], [0, 1], { ...clamp, easing: Easing.in(Easing.poly(4)) }) : 0;
  const o = (pushOut ? interpolate(f, [LEN[i] - 4, LEN[i]], [1, 0], clamp) : 1) * (pushIn ? interpolate(f, [0, 3], [0.3, 1], clamp) : 1);
  const Scene = SCENES[i];
  return (
    <AbsoluteFill style={{ background: BG[i] }}>
      <AbsoluteFill style={{ transform: `translateX(${enter + exit}px)`, opacity: o, fontVariantNumeric: 'lining-nums' }}>
        <Scene />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const CHAPTERS = ['The pile', 'Meet it', 'Hand over', 'Result', 'Your call'];
const CH = [0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, -1];
const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.max(0, START.filter((s) => s <= f).length - 1);
  const end = at(12, 'More') - 0.4;
  const o = interpolate(f, [START[11] + (end - 0.3) * FPS, START[11] + end * FPS], [1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ opacity: o, fontFamily: sans, fontWeight: 600 }}>
      <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: 64, top: 46, width: 160 }} />
      <div style={{ position: 'absolute', right: 64, top: 40, display: 'flex', gap: 10, fontSize: 22 }}>
        {CHAPTERS.map((c, n) => {
          const on = n === CH[i];
          return <div key={c} style={{ padding: '9px 18px', borderRadius: 30, background: on ? C.ink : 'transparent', color: on ? C.paper : C.ink, border: `2px solid ${on ? 'transparent' : C.line2}` }}>{c}</div>;
        })}
      </div>
    </div>
  );
};

// captions: built from the spoken word times; up to 46 characters, broken at punctuation where possible
export type Cap = [number, number, string];
export const CAPS: Cap[] = [];
V.forEach((s, i) => {
  const off = voAt(i) / FPS;
  s.sentences.forEach((sen) => {
    let words = s.words.slice(sen.i, sen.j + 1);
    while (words.length) {
      const len = (n: number) => words.slice(0, n).map((w) => w[0]).join(' ').length;
      const all = len(words.length);
      let n = words.length;
      if (all > 46) {
        const target = all / Math.ceil(all / 46);
        let best = 1e9;
        for (let k = 1; k < words.length; k++) {
          if (len(k) > 46) break;
          const score = Math.abs(len(k) - target) - (/[,;:]$/.test(words[k - 1][0]) ? 14 : 0);
          if (score < best) { best = score; n = k; }
        }
      }
      CAPS.push([off + words[0][1], off + words[n - 1][2], words.slice(0, n).map((w) => w[0]).join(' ')]);
      words = words.slice(n);
    }
  });
});
const Captions: React.FC = () => {
  const sec = useCurrentFrame() / FPS;
  let k = -1;
  for (let i = 0; i < CAPS.length; i++) if (CAPS[i][0] - 0.05 <= sec) k = i;
  if (k < 0 || sec > CAPS[k][1] + 0.35) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 48, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40, color: C.paper, background: C.ink, borderRadius: 14, padding: '11px 28px', whiteSpace: 'nowrap', border: '2px solid rgba(239,238,231,0.22)' }}>{CAPS[k][2]}</div>
    </div>
  );
};

// sound effects: whoosh on seams, clicks on real clicks, ticks on landings, one success on the payoff
const SFX: [number, string, number][] = [];
const VOL = { 'whoosh-short': 0.12, click: 0.09, tick: 0.085, success: 0.1 } as const;
const push = (sec: number, name: keyof typeof VOL) => SFX.push([sec, name, VOL[name]]);
START.forEach((s, i) => { if (i && !HOLD.includes(i)) push(s / FPS - 0.3, 'whoosh-short'); });
Object.entries(FOOT).forEach(([id, f]) => f.clicks.forEach((c) => push(START[Number(id.slice(1)) - 1] / FPS + c, 'click')));
const on = (sc: number, w: string, nth = 0) => START[sc - 1] / FPS + at(sc, w, nth);
[on(1, 'final.') - 0.2, on(1, 'final,') - 0.2, on(1, 'photo') - 0.1, on(1, 'You', 1), on(2, 'give'), on(3, 'hand'), on(3, 'explain'), on(3, 'review'), on(3, 'signing'),
  on(4, 'paid'), on(6, 'Sort'), on(6, 'Rename'), on(6, 'Put'), on(6, 'Flag'), on(6, "don't"), on(10, 'match') + 0.1, on(10, 'match') + 0.8, on(10, 'match') + 1.5, on(12, 'finished'), on(12, 'not')].forEach((s) => push(s, 'tick'));
push(on(9, 'this') - 0.1, 'success');
push(on(12, 'you') + 0.3, 'success');

const Film: React.FC<{ only?: number }> = ({ only }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Sequence from={only === undefined ? 0 : -START[only]}>
      {SCENES.map((_, i) => (
        <Sequence key={i} from={START[i]} durationInFrames={LEN[i]}>
          <Page i={i} />
        </Sequence>
      ))}
      <Chrome />
      <Captions />
      {V.map((_, i) => (
        <Sequence key={`vo${i}`} from={voAt(i)}><Audio src={staticFile(`vo/s${i + 1}.wav`)} /></Sequence>
      ))}
      {SFX.map(([sec, name, volume], i) => (
        <Sequence key={`sfx${i}`} from={Math.max(0, Math.round(sec * FPS))} durationInFrames={name === 'success' ? 56 : 27}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
        </Sequence>
      ))}
    </Sequence>
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Composition id="Cowork" component={Film} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    {SCENES.map((_, i) => (
      <Composition key={i} id={`Part${i + 1}`} component={Film} defaultProps={{ only: i }} durationInFrames={LEN[i]} fps={FPS} width={1920} height={1080} />
    ))}
  </>
));
