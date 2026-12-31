import React from 'react';
import { AbsoluteFill, Audio, Composition, Easing, Freeze, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, clamp, sans } from './ui';
import { timeChunks } from './captions.js';
import { toDesign, toVoice } from './retime';

export const FPS = 30;
export type VoScene = { total: number; starts: number[]; lens: number[]; text: string[] };
export type SfxCue = [scene: number, seconds: number, name: string, volume: number];
export type Change = 'seamless' | 'push' | 'closer';
export type FilmConfig = {
  /** public/<dir>/vo/vo-timing.json */
  vo: Record<string, VoScene>;
  /** The timing the scenes and `sfx` were built on, when the voice was recorded again later: pictures and sounds then follow the new voice. */
  design?: Record<string, VoScene>;
  scenes: React.FC[];
  /** seconds of silence before the voice starts in each scene (breath after the push) */
  pre: number[];
  /** seconds held after the voice ends in each scene */
  tail: number[];
  chapters?: { names: string[]; map: number[] };
  /** 'dark' = ink ground, paper text (default). 'light' = paper ground, ink text. */
  theme?: 'dark' | 'light';
  /** optional ground colour, overrides the theme's ink or paper */
  ground?: string;
  /** extra sound-effect cues (scene index, seconds into the scene's voice timeline, file in public/sfx, volume) */
  /** swoosh level on a slide change (default 0.14) */
  whoosh?: number;
  sfx?: SfxCue[];
  /** How scenes change (owner, 2026-12-29: mix them, never the same one all the time). One value for the film, or a list: entry n is how scene n opens (entry 0 is ignored).
   *  'seamless' (default): ground, logo and pills stay; the old visuals leave, the new arrive in the same place.
   *  'push': the page slides, with a soft swoosh. For a new chapter.   'closer': the old picture moves towards the viewer and the new one follows. For a reveal; once or twice a film.
   *  List a scene in `cutInto` when its first frame continues the last frame of the scene before. */
  change?: Change | Change[];
  pushFrames?: number;
  /** scene indexes (from 0) that open with a straight match cut instead of a scene change */
  cutInto?: number[];
  captions?: Record<string, [number, number, string][]>; // word-timed caption lines per scene (vo/captions.json), instead of splitting by length
};

/**
 * Builds a full film plus one composition per scene (Part1..N). The entry file must call registerRoot(buildFilm(cfg).Root), so a single part can be rendered and reviewed.
 * Scene changes are a mix chosen per scene with `change` (no crossfades). Every scene starts `pre` seconds before its voice.
 * Captions are an overlay in their own band; the chapter tracker and logo hide before the end card.
 */
export function buildFilm(cfg: FilmConfig) {
  const { scenes: SCENES, pre: PRE, tail: TAIL, theme = 'dark' } = cfg;
  const PUSH = cfg.pushFrames ?? 18;
  const SWAP = 8; // frames for the old visuals to leave, and again for the new to arrive
  /** how scene n opens; undefined = a straight cut */
  const opens = (n: number): Change | undefined => {
    if (n <= 0 || n >= SCENES.length || PUSH === 0 || cfg.cutInto?.includes(n)) return undefined;
    return (Array.isArray(cfg.change) ? cfg.change[n] : cfg.change) ?? 'seamless';
  };
  const V = Object.values(cfg.vo), D = cfg.design ? Object.values(cfg.design) : undefined;
  const Follow: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
    const f = useCurrentFrame();
    if (!D) return <>{children}</>;
    // Remotion stops a clock at the end of the composition, and the design time can run past it: so hold the clock near 0 and shift the scene instead.
    const g = Math.max(0, toDesign(V[i], D[i], f / FPS) * FPS), whole = Math.floor(g);
    return <Freeze frame={g - whole}><Sequence from={-whole} layout="none">{children}</Sequence></Freeze>;
  };
  const ground = cfg.ground ?? (theme === 'dark' ? C.ink : C.paper);
  const fg = theme === 'dark' ? C.paper : C.ink;
  const logo = theme === 'dark' ? 'growxq-logo-on-dark.svg' : 'growxq-logo-on-light.svg';
  const LEN = V.map((s, i) => Math.round((s.total + TAIL[i] + PRE[i]) * FPS));
  const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0));
  const TOTAL = LEN.reduce((a, b) => a + b, 0);
  const voAt = (i: number) => START[i] + Math.round(PRE[i] * FPS);

  const Page: React.FC<{ i: number }> = ({ i }) => {
    const f = useCurrentFrame();
    const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
    const inn = opens(i), out = opens(i + 1);
    const inP = inn === 'push' ? interpolate(f, [0, PUSH], [0, 1], ease) : 1;
    const outP = out === 'push' ? interpolate(f, [LEN[i], LEN[i] + PUSH], [0, 1], ease) : 0;
    const a = inn && inn !== 'push' ? interpolate(f, [0, SWAP], [0, 1], clamp) : 1; // arriving
    const b = out && out !== 'push' ? interpolate(f, [LEN[i] - SWAP - 1, LEN[i] - 1], [0, 1], clamp) : 0; // leaving
    const size = (inn === 'closer' ? 0.94 + 0.06 * interpolate(f, [0, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1) + (out === 'closer' ? 0.08 * interpolate(f, [LEN[i] - 14, LEN[i] - 1], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) : 0);
    const Scene = SCENES[i];
    const pre = Math.round(PRE[i] * FPS);
    return (
      <AbsoluteFill style={{ opacity: a * (1 - b), transform: `translateX(${1920 * (1 - inP - outP)}px) scale(${size})` }}>
        <Sequence from={pre}><Follow i={i}><Scene /></Follow></Sequence>
        {pre && f < pre ? <Freeze frame={0}><Scene /></Freeze> : null}
      </AbsoluteFill>
    );
  };

  const Chrome: React.FC = () => {
    const f = useCurrentFrame();
    const i = Math.max(0, START.filter((s) => s <= f).length - 1);
    const last = V[V.length - 1];
    const endStart = last.starts[last.starts.length - 1];
    const endP = interpolate(f, [voAt(V.length - 1) + (endStart - 0.5) * FPS, voAt(V.length - 1) + (endStart + 0.1) * FPS], [0, 1], clamp);
    if (endP >= 1) return null;
    const ch = cfg.chapters;
    return (
      <div style={{ opacity: 1 - endP }}>
        <Img src={staticFile(logo)} style={{ position: 'absolute', left: 80, top: 36, width: 170 }} />
        {ch ? (
          <div style={{ position: 'absolute', right: 80, top: 36, display: 'flex', gap: 14, fontFamily: sans, fontSize: 24, fontWeight: 600 }}>
            {ch.names.map((c, n) => {
              const on = n === ch.map[i];
              return <div key={c} style={{ padding: '10px 22px', borderRadius: 30, background: on ? C.green : 'transparent', color: on ? C.white : theme === 'dark' ? 'rgba(239,238,231,0.6)' : 'rgba(11,11,12,0.55)', border: `2px solid ${on ? C.green : theme === 'dark' ? 'rgba(239,238,231,0.28)' : 'rgba(11,11,12,0.25)'}` }}>{c}</div>;
            })}
          </div>
        ) : null}
      </div>
    );
  };

  type Cap = [number, number, string];
  const caps: Cap[][] = V.map((s, i) => cfg.captions?.[`s${i + 1}`] ?? s.text.flatMap((txt, k) => timeChunks(txt, s.starts[k], s.lens[k]) as Cap[]));

  const Captions: React.FC = () => {
    const sec = useCurrentFrame() / FPS;
    for (let i = 0; i < V.length; i++) {
      const rel = sec - voAt(i) / FPS;
      const cap = caps[i].find(([a, b]) => rel >= a - 0.02 && rel < b + 0.06);
      if (cap) {
        return (
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 52, display: 'flex', justifyContent: 'center' }}>
            <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40, color: theme === 'dark' ? C.ink : C.paper, background: theme === 'dark' ? C.paper : C.ink, borderRadius: 14, padding: '12px 28px', whiteSpace: 'nowrap' }}>{cap[2]}</div>
          </div>
        );
      }
    }
    return null;
  };

  const SFX: SfxCue[] = [];
  SCENES.forEach((_, i) => { if (opens(i) === 'push') SFX.push([i, 0.12 - PRE[i], 'whoosh', cfg.whoosh ?? 0.14]); });
  SFX.push(...(cfg.sfx ?? []).map(([i, t, name, v]): SfxCue => [i, D ? toVoice(V[i], D[i], t) : t, name, v]));

  const Film: React.FC<{ only?: number }> = ({ only }) => (
    <AbsoluteFill style={{ background: ground, color: fg }}>
      <Sequence from={only === undefined ? 0 : -START[only]}>
        {SCENES.map((_, i) => (
          <Sequence key={i} from={START[i]} durationInFrames={LEN[i] + (opens(i + 1) === 'push' ? PUSH : 0)}><Page i={i} /></Sequence>
        ))}
        <Chrome />
        <Captions />
        {V.map((_, i) => (<Sequence key={`vo${i}`} from={voAt(i)}><Audio src={staticFile(`vo/s${i + 1}.wav`)} /></Sequence>))}
        {SFX.map(([scene, sec, name, volume], i) => (
          <Sequence key={`sfx${i}`} from={voAt(scene) + Math.round(sec * FPS)} durationInFrames={FPS}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
        ))}
      </Sequence>
    </AbsoluteFill>
  );

  const Root: React.FC = () => (
    <>
      <Composition id="Film" component={Film} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
      {SCENES.map((_, i) => (
        <Composition key={i} id={`Part${i + 1}`} component={Film} defaultProps={{ only: i }} durationInFrames={LEN[i]} fps={FPS} width={1920} height={1080} />
      ))}
    </>
  );
  return { Root, START, LEN, TOTAL, voAt };
}
