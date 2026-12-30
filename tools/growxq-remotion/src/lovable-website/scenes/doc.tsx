// The one sheet that parts 4 and 5 share, so the join between them can't be seen.
import React from 'react';
import { C, inOut, useT } from '../../lib/ui';
import { Head, Layer, SOFT, Under } from '../../lib/soft';
import { Row, title } from './shared';

export const DOC = { left: 300, top: 290, width: 620, height: 580 }, SIDE = { left: 1000, top: 290, width: 620, height: 580 };
export const rowY = (i: number) => 128 + i * 148;
export const Sheet: React.FC<{ left: number; labels: number[]; bars?: number[]; line?: number; fill?: number[]; draft?: number }> = ({ left, labels, bars = labels, line, fill, draft = 999 }) => {
  const t = useT();
  const name = [['What you do', 'Services page'], ['Who you help', 'Home page'], ['How you work', 'About page']];
  const text = ['Tax returns, bookkeeping, payroll', 'Small businesses, salaried people', 'Plain words, clear next steps'];
  return (
    <div style={{ ...SOFT, ...DOC, left }}>
      <Layer until={draft} style={{ padding: '38px 44px' }}><div style={title}>{line === undefined ? 'About your company' : <Under at={line}>About your company</Under>}</div></Layer>
      <Layer from={draft + 0.25} style={{ padding: '38px 44px' }}><div style={title}>Your website, drafted</div></Layer>
      {name.map(([a, b], i) => (
        <div key={a} style={{ position: 'absolute', left: 44, right: 44, top: rowY(i), height: 130 }}>
          <Layer from={labels[i]} until={draft + i * 0.2} style={{ fontSize: 31, fontWeight: 600 }}>{a}</Layer>
          <Layer from={draft + 0.25 + i * 0.2} style={{ fontSize: 31, fontWeight: 600, color: C.green }}>{b}</Layer>
          {[0, 1].map((k) => <div key={k} style={{ position: 'absolute', left: 0, top: 62 + k * 30, height: 10, borderRadius: 5, background: '#E9E9E2', width: (k ? 300 : 460) * t(bars[i] + 0.15 + k * 0.15, 0.5, inOut), opacity: fill ? 1 - t(fill[i], 0.25) : 1 }} />)}
          {fill ? <div style={{ position: 'absolute', left: 0, top: 52, fontSize: 30, color: C.text2, whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - 100 * t(fill[i] + 0.2, 0.8, inOut)}% 0 0)` }}>{text[i]}</div> : null}
        </div>
      ))}
    </div>
  );
};
/** The day's work that comes first. */
export const Today: React.FC<{ at: number }> = ({ at }) => (
  <div style={{ padding: '38px 44px' }}>
    <div style={title}>Today</div>
    {([['work', 'Tax return'], ['people', 'Client call'], ['calendar', 'Payroll'], ['search', 'Audit file']] as const).map(([icon, l], i) => <Row key={l} icon={icon} at={at + i * 0.4} style={{ marginTop: i ? 30 : 38 }}>{l}</Row>)}
    <Row icon="pen" at={at + 2.2} style={{ marginTop: 34, paddingTop: 28, borderTop: `1.5px solid ${C.line}`, color: C.mute }} end={<span style={{ fontSize: 26 }}>Later</span>}>Website notes</Row>
  </div>
);
export const Busy: React.FC<{ at: number; until?: number }> = (p) => <Head {...p}>But writing it takes time</Head>;
