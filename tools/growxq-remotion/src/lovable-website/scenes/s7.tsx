import React from 'react';
import { ST } from '../kit';
import { Mark, Step, Win } from '../screens';

export const S7: React.FC = () => {
  const s = ST(7);
  return (
    <>
      <Win n={7}>
        <Mark n={7} at={s[0] + 3.0} until={s[1] - 0.15} r={[470, 527, 1010, 46]} />
      </Win>
      <Step n={1}>Ask ChatGPT</Step>
    </>
  );
};
