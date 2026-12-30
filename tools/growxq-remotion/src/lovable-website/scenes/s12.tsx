import React from 'react';
import { ST } from '../kit';
import { Mark, Plate, Step, Win } from '../screens';

export const S12: React.FC = () => {
  const s = ST(12);
  return (
    <>
      <Win n={12}>
        <Mark n={12} at={s[1] + 2.43} until={5.3} r={[1404, 338, 464, 60]} />
      </Win>
      <Plate right={250} top={846} at={8.75} ring={9.4}>neemstone-riverton-tax-accounting.lovable.app</Plate>
      <Step n={4}>Make it live</Step>
    </>
  );
};
