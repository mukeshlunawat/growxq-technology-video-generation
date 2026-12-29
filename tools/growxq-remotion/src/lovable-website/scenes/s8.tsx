import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, inOut, mix, sans, useT } from '../../lib/ui';
import { ST } from '../kit';
import { Plate, Step, Win } from '../screens';

export const S8: React.FC = () => {
  const t = useT(), s = ST(8);
  const inn = t(s[4] - 0.05, 0.6), fly = t(s[5] + 1.75, 0.8, inOut);
  return (
    <>
      <Win n={8} />
      <Plate at={0.35} until={s[3] - 0.02}>lovable.dev</Plate>
      {inn > 0 && fly < 1 ? (
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 935, overflow: 'hidden' }}><div style={{ position: 'absolute', left: mix(1010, 500, fly), top: mix(300, 194, fly) + (1 - inn) * 760, width: mix(760, 80, fly), borderRadius: mix(24, 14, fly), overflow: 'hidden', border: `${mix(8, 2, fly)}px solid ${C.paper}`, background: C.paper, boxShadow: '0 30px 70px rgba(0,0,0,0.4)' }}>
          <Img src={staticFile('footage/reference-website.png')} style={{ width: '100%', display: 'block' }} />
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 30, color: C.ink, padding: '12px 18px 8px', height: 48, marginBottom: -68 * fly, whiteSpace: 'nowrap', opacity: 1 - fly }}>A site we like: growxq.com</div>
        </div></div>
      ) : null}
      <Step n={2}>Give it to Lovable</Step>
    </>
  );
};
