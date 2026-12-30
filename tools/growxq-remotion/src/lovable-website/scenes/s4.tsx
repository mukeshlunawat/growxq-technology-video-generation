// The hard part: Lovable needs to know the firm, and nobody has time to write it down.
import React from 'react';
import { Head, Note, usePose } from '../../lib/soft';
import { ST } from '../kit';
import { Panel } from './shared';
import { Busy, DOC, SIDE, Sheet, Today } from './doc';

export const S4: React.FC = () => {
  const s = ST(4), pose = usePose([[0, 650, 0, 0, 0, 0], [s[3] - 0.3, DOC.left, 0, 0, 0, 0, 0.8]]);
  return (
    <>
      <Sheet line={s[1] + 1.9} left={pose.left as number} bars={[-0.1, 1.0, 2.1]} labels={[s[2] + 0.1, s[2] + 1.2, s[2] + 2.3]} />
      <Panel at={s[3] + 0.1} style={SIDE}><Today at={s[3] + 0.5} /></Panel>
      <Head at={0.1} until={s[1] - 0.1}>There’s one hard part</Head>
      <Head at={s[1] + 0.2} until={s[3] - 0.2}>It needs to know your company</Head>
      <Busy at={s[3] + 0.25} />
      <Note>Illustration</Note>
    </>
  );
};
