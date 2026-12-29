import React from 'react';
import { ST, TOTAL } from '../kit';
import { Mark, Plate, Step, Win } from '../screens';

export const S10: React.FC = () => {
  const s = ST(10);
  return (
    <>
      <Win n={10}>
        <Mark n={10} at={s[1] + 0.8} until={5.95} r={[6, 936, 562, 138]} />
        <Mark n={10} at={s[4] + 0.15} until={17.6} r={[592, 296, 1290, 250]} fill={false} />
        <Mark n={10} at={17.7} until={18.7} r={[1000, 7, 50, 50]} />
      </Win>
      <Plate left={204} top={846} at={15.15} until={17.6}>Wait shortened</Plate>
      <Plate right={250} top={846} at={15.4} until={18.7}>It also asked which page. We chose Home.</Plate>
      <Step n={3} until={TOTAL(10) + 0.2}>Change and check</Step>
    </>
  );
};
