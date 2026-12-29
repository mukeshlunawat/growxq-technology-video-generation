import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, inOut, sans, useT } from '../../lib/ui';
import { ST } from '../kit';
import { Mark, Plate, Step, Win } from '../screens';

export const S9: React.FC = () => {
  const t = useT(), s = ST(9);
  const at = s[3] - 0.45, p = t(at, 0.8, inOut);
  const side = (from: number, x: number, src: string, label: string) => (
    <div style={{ position: 'absolute', left: x + (1 - p) * from, top: 250, width: 850 }}>
      <div style={{ height: 531, borderRadius: 24, overflow: 'hidden', border: `6px solid ${C.paper}`, boxShadow: '0 40px 90px rgba(0,0,0,0.45)' }}>
        <Img src={staticFile(`footage/${src}.png`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top', display: 'block' }} />
      </div>
      <div style={{ marginTop: 24, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 36, color: C.paper }}>{label}</div>
    </div>
  );
  return (
    <>
      <Win n={9} out={at}>
        <Mark n={9} at={9.2} until={at + 0.7} r={[592, 176, 1284, 536]} fill={false} />
        <Mark n={9} at={s[2] + 3.0} until={at + 0.7} r={[1632, 74, 232, 66]} />
      </Win>
      <Plate left={720} top={33} at={0.6} until={s[1] - 0.05}>Wait shortened</Plate>
      {p > 0 ? <>{side(-1000, 90, 'reference-website', 'The style we asked for')}{side(1000, 980, 'site-home', 'What Lovable built')}</> : null}
      <Step n={2}>Give it to Lovable</Step>
    </>
  );
};
