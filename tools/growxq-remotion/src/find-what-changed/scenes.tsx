// Scene components. Calm channel look (rules.md section 5): use lib/soft.tsx, small neat text, one idea at a time,
// and always a small move that follows the voice.
// Rules that apply here: no crossfades, no idle wobble, narrated objects stay fully in frame, hold text 2.5-3 s after it settles.
import React from 'react';
import { Img, staticFile } from 'remotion';
import vo from '../../public-find-what-changed/vo/vo-timing.json';
import { C, inOut, serif, useT } from '../lib/ui';
import { Social } from '../lib/blocks';
import { Head, Icon, Note, Rise, SOFT } from '../lib/soft';

const ST = (n: number): number[] => (vo as unknown as Record<string, { starts: number[] }>)[`s${n}`].starts;

/** Scene 1: a strong hook on a picture the viewer recognises. Replace the placeholders. */
export const S1: React.FC = () => {
  const s = ST(1);
  const line = useT()(s[1] - 0.3, 0.9, inOut);
  return (
    <>
      <Head at={0.1}>The familiar problem</Head>
      <Rise at={s[0] + 0.3} style={{ ...SOFT, left: 380, top: 420, width: 460, height: 260, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 500 }}><Icon name="search" size={84} draw={s[0] + 0.5} />Before</Rise>
      <div style={{ position: 'absolute', left: 840, top: 549, width: 240 * line, height: 3, background: C.green }} />
      <Rise at={s[1] + 0.3} style={{ ...SOFT, left: 1080, top: 420, width: 460, height: 260, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 500 }}><Icon name="shield" size={84} draw={s[1] + 0.5} />After</Rise>
      <Note>Illustration, sample data</Note>
    </>
  );
};
export const S2: React.FC = () => <Head at={0.1}>What it is</Head>;
export const S3: React.FC = () => <Head at={0.1}>How to start</Head>;

/** End card: logo, follow line, social glyphs. Music keeps playing under it. */
export const S4: React.FC = () => {
  const t = useT();
  const s = ST(4);
  const end = t(s[2] - 0.2, 0.7, inOut);
  return (
    <>
      <div style={{ opacity: 1 - end, position: 'absolute', inset: 0 }}><Head at={0.1}>The honest part</Head></div>
      <div style={{ position: 'absolute', inset: 0, opacity: end, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
        <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 560, transform: `scale(${0.9 + 0.1 * end})` }} />
        <div style={{ fontFamily: serif, fontSize: 64, color: C.ink }}>Follow GrowXQ for the next lesson</div>
        <div style={{ display: 'flex', gap: 56 }}>
          {(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => {
            const p = t(s[2] + 0.3 + i * 0.2, 0.4);
            return <div key={n} style={{ opacity: p, transform: `translateY(${(1 - p) * 18}px)` }}><Social name={n} /></div>;
          })}
        </div>
      </div>
    </>
  );
};
