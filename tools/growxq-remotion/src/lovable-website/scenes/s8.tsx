import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, inOut, mix, sans, useT } from '../../lib/ui';
import { ST } from '../kit';
import { Plate, Step, Win } from '../screens';

export const S8: React.FC = () => {
  const t = useT(), s = ST(8);
  const inn = t(s[4] - 0.05, 0.6), fly = t(s[5] + 0.55, 0.8, inOut);
  const aside = t(s[4] - 0.35, 0.7, inOut) * (1 - fly); // the window makes room, so the picture never covers the box
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-140 * aside}px)` }}><Win n={8} /></div>
      <Plate left={204} top={846} at={0.35} until={s[3] - 0.02}>lovable.dev</Plate>
      {inn > 0 && fly < 1 ? (
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 935, overflow: 'hidden' }}><div style={{ position: 'absolute', left: mix(1335, 500, fly) + (1 - inn) * 500, top: mix(330, 194, fly), opacity: inn, width: mix(530, 80, fly), borderRadius: mix(24, 14, fly), overflow: 'hidden', border: `1.5px solid ${C.line}`, background: C.white, boxShadow: '0 18px 46px rgba(11,11,12,0.16)' }}>
          <Img src={staticFile('footage/reference-website.png')} style={{ width: '100%', display: 'block' }} />
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.ink, boxSizing: 'border-box', padding: '16px 20px', height: 72, marginBottom: -72 * fly, whiteSpace: 'nowrap', opacity: 1 - fly }}>A site we like: growxq.com</div>
        </div></div>
      ) : null}
      <Step n={2} at={0.75}>Give it to Lovable</Step>
    </>
  );
};
