// Workflow automation, Part 3 (v4): build invoice reminders in n8n from an empty canvas, one step at a time. Light theme (paper ground).
import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import vo from '../../public-workflow-part3v4/vo/vo-timing.json';
import config from './config.json';
import { C, back, clamp, inOut, mix, out4, sans, serif, useT } from '../lib/ui';
import { Social } from '../lib/blocks';
import { Screen } from './screens';

type V = Record<string, { starts: number[]; lens: number[]; total: number }>;
const ST = (n: number): number[] => (vo as unknown as V)[`s${n}`].starts;
const END = (n: number) => (vo as unknown as V)[`s${n}`].total + config.tail[n - 1];
const ENDV = (n: number, k: number) => { const v = (vo as unknown as V)[`s${n}`]; return v.starts[k] + v.lens[k]; };

/* ---------- small drawing kit ---------- */
const ICONS: Record<string, string> = {
  mail: 'M3 6h18v12H3z M3 6l9 7 9-7',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0',
  clock: 'M12 3a9 9 0 1 0 0.01 0 M12 7v5l3 2',
  table: 'M3 5h18v14H3z M3 10h18 M3 15h18 M9 5v14',
  team: 'M8 11a3 3 0 1 0 0.01 0 M16 11a3 3 0 1 0 0.01 0 M3 20c0-3 2.5-5 5-5s5 2 5 5 M11 20c0-3 2.5-5 5-5s5 2 5 5',
  doc: 'M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7',
  rule: 'M12 3l9 9-9 9-9-9z',
  send: 'M3 12l18-8-7 18-3-7z',
  check: 'M5 12l5 5 9-10',
  phone: 'M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2',
  x: 'M6 6l12 12 M18 6L6 18',
};
const Icon: React.FC<{ n: string; size?: number; color?: string; w?: number }> = ({ n, size = 44, color = C.ink, w = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
    {ICONS[n].split(' M').map((d, i) => <path key={i} d={(i ? 'M' : '') + d} />)}
  </svg>
);

const Title: React.FC<{ children: React.ReactNode; at?: number; until?: number; y?: number; size?: number }> = ({ children, at = 0, until, y = 128, size = 72 }) => {
  const t = useT();
  const p = t(at, 0.6);
  const g = until === undefined ? 0 : t(until, 0.35, inOut);
  return <div style={{ position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: serif, fontWeight: 500, fontSize: size, color: C.ink, opacity: p * (1 - g), transform: `translateX(${(1 - p) * 110 - g * 110}px)`, fontVariantNumeric: 'lining-nums' }}>{children}</div>;
};

/** Green callout pill that sits on the lower right of the screen window. */
const Callout: React.FC<{ at: number; until?: number; children: React.ReactNode; x?: number; y?: number; tone?: 'green' | 'ink' }> = ({ at, until, children, x = 1690, y = 880, tone = 'green' }) => {
  const t = useT();
  const p = t(at, 0.45, back);
  const g = until === undefined ? 0 : t(until, 0.3, inOut);
  if (p <= 0 || g >= 1) return null;
  return (
    <div style={{ position: 'absolute', right: 1920 - x, top: y, transform: `scale(${0.75 + 0.25 * p})`, transformOrigin: 'right center', opacity: Math.min(1, p * 2) * (1 - g), zIndex: 30 }}>
      <div style={{ background: tone === 'green' ? C.green : C.ink, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 34, padding: '14px 30px', borderRadius: 40, boxShadow: '0 14px 34px rgba(11,11,12,0.25)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 14 }}>{children}</div>
    </div>
  );
};

const rs = (n: number) => 'Rs ' + n.toLocaleString('en-IN');

/* ---------- S1 hook: one invoice, three moments ---------- */
const TRACK_X = 260, TRACK_W = 1400, TRACK_Y = 640;
const dayX = (d: number) => TRACK_X + ((d + 6) / 16) * TRACK_W; // days -6..+10
const Moment: React.FC<{ d: number; label: string; sub: string; at: number; done?: number; icon: string }> = ({ d, label, sub, at, done = 0, icon }) => {
  const t = useT();
  const p = t(at, 0.5, back);
  const ok = done > 0 ? t(done, 0.45, back) : 0;
  return (
    <div style={{ position: 'absolute', left: dayX(d) - 110, top: TRACK_Y - 250, width: 220, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)` }}>
      <div style={{ background: C.white, border: `2px solid ${ok > 0.5 ? C.green : C.line}`, borderRadius: 22, padding: '20px 0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 18px 40px rgba(11,11,12,0.10)', fontFamily: sans }}>
        <div style={{ position: 'relative' }}>
          <Icon n={icon} size={50} color={ok > 0.5 ? C.green : C.ink} />
          {ok > 0 ? <div style={{ position: 'absolute', right: -24, top: -18, width: 38, height: 38, borderRadius: 19, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})` }}><Icon n="check" size={26} color={C.white} w={3} /></div> : null}
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, color: C.ink }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 500, color: C.mute }}>{sub}</div>
      </div>
      <div style={{ position: 'absolute', left: 108, top: 168, width: 4, height: 82, background: ok > 0.5 ? C.green : C.line2 }} />
    </div>
  );
};

const Track: React.FC<{ at: number; due?: string }> = ({ at, due = 'Due date' }) => {
  const t = useT();
  const p = t(at, 0.9, inOut);
  return (
    <>
      <div style={{ position: 'absolute', left: TRACK_X, top: TRACK_Y, width: TRACK_W * p, height: 6, borderRadius: 3, background: C.ink }} />
      {Array.from({ length: 17 }, (_, i) => i - 6).map((d) => {
        const q = t(at + 0.2 + (d + 6) * 0.03, 0.3);
        return <div key={d} style={{ position: 'absolute', left: dayX(d) - 2, top: TRACK_Y + 14, width: 4, height: d === 0 ? 30 : 14, borderRadius: 2, background: d === 0 ? C.ink : C.line2, opacity: q }} />;
      })}
      <div style={{ position: 'absolute', left: dayX(0) - 150, top: TRACK_Y + 56, width: 300, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 30, color: C.ink, opacity: t(at + 0.5, 0.4) }}>{due}</div>
    </>
  );
};

/* ---------- S3 rules ---------- */
const Lane: React.FC<{ at: number; y: number; children: React.ReactNode }> = ({ at, y, children }) => {
  const t = useT();
  const p = t(at, 0.5, out4);
  return <div style={{ position: 'absolute', left: 0, top: y, width: 1920, opacity: p, transform: `translateX(${(1 - p) * 140}px)` }}>{children}</div>;
};
const Chip: React.FC<{ icon: string; text: string; tone?: 'green' | 'ink' | 'white'; strike?: number }> = ({ icon, text, tone = 'white', strike = 0 }) => (
  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 16, padding: '16px 28px', borderRadius: 20, fontFamily: sans, fontWeight: 600, fontSize: 32, background: tone === 'green' ? C.green : tone === 'ink' ? C.ink : C.white, color: tone === 'white' ? C.ink : C.white, border: tone === 'white' ? `2px solid ${C.line}` : 'none', boxShadow: '0 14px 34px rgba(11,11,12,0.10)', opacity: 1 - 0.45 * strike }}>
    <Icon n={icon} size={38} color={tone === 'white' ? C.ink : C.white} /> {text}
    {strike > 0 ? <div style={{ position: 'absolute', left: 12, right: 12, top: '50%', height: 5, borderRadius: 3, background: '#C8462F', transformOrigin: 'left', transform: `scaleX(${strike})` }} /> : null}
  </div>
);


/* ---------- S1: this is Part 3 ---------- */
const PartTile: React.FC<{ n: number; label: string; at: number; on?: boolean }> = ({ n, label, at, on }) => {
  const t = useT();
  const p = t(at, 0.5, back);
  return (
    <div style={{ width: 380, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 40}px) scale(${on ? 1.06 : 1})`, background: on ? C.ink : C.white, border: `2px solid ${on ? C.ink : C.line}`, borderRadius: 26, padding: '34px 34px 30px', boxShadow: '0 18px 40px rgba(11,11,12,0.10)', fontFamily: sans }}>
      <div style={{ fontSize: 26, fontWeight: 600, color: on ? C.green : C.mute, letterSpacing: 1 }}>PART {n}</div>
      <div style={{ fontFamily: serif, fontSize: 46, fontWeight: 500, color: on ? C.paper : C.ink, marginTop: 10, lineHeight: 1.1 }}>{label}</div>
    </div>
  );
};
export const S1: React.FC = () => {
  const s = ST(1);
  const t = useT();
  const watch = t(s[1] + 0.2, 0.5, back);
  const nx = t(s[2], 0.4, inOut);
  return (
    <>
      <Title at={0} y={150}>Workflow automation</Title>
      <div style={{ position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.green, opacity: t(0.4, 0.5) }}>in n8n</div>
      <div style={{ position: 'absolute', top: 420 - 60 * nx, width: '100%', display: 'flex', justifyContent: 'center', gap: 40, transform: `scale(${1 - 0.2 * nx})` }}>
        <PartTile n={1} label="Workflow basics" at={0.7} />
        <PartTile n={2} label="Building in n8n" at={1.0} />
        <PartTile n={3} label="Invoice reminders" at={1.3} on />
      </div>
      <div style={{ position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, watch * 2) * (1 - nx), transform: `scale(${0.8 + 0.2 * watch})` }}>
        <div style={{ background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 32, padding: '14px 32px', borderRadius: 40, display: 'flex', alignItems: 'center', gap: 14 }}>New here? Watch Parts 1 and 2 first</div>
      </div>
      <NodeChain at={s[2] + 0.2} y={700} />
    </>
  );
};

/* ---------- S2: the problem, by hand ---------- */
const STEPS = [
  { icon: 'table', text: 'Open the tracker' },
  { icon: 'clock', text: 'Work out the dates' },
  { icon: 'mail', text: 'Write each email' },
  { icon: 'doc', text: 'Note it down' },
];
export const S2: React.FC = () => {
  const s = ST(2);
  const t = useT();
  const up = t(s[2] - 0.3, 0.7, inOut);
  const nums = t(s[3] - 0.2, 0.6, inOut);
  const f = useCurrentFrame() / 30;
  const mins = Math.round(interpolate(f, [s[3] + 0.6, s[3] + 2.0], [0, 30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const hrs = Math.round(interpolate(f, [s[3] + 2.6, s[3] + 3.6], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const miss = t(s[4], 0.45, back);
  return (
    <>
      <Title at={0}>The problem</Title>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - up, transform: `translateY(${-up * 80}px)` }}>
        <Track at={s[1]} />
        <Moment d={-3} label="3 days before" sub="Heads-up" icon="bell" at={s[1] + 1.4} />
        <Moment d={0} label="On the day" sub="Reminder" icon="mail" at={s[1] + 2.6} />
        <Moment d={7} label="7 days after" sub="Firmer note" icon="send" at={s[1] + 3.6} />
      </div>
      <div style={{ position: 'absolute', top: 300, width: '100%', display: 'flex', justifyContent: 'center', gap: 26, opacity: up * (1 - 0.65 * nums), transform: `translateY(${(1 - up) * 80 - nums * 70}px) scale(${1 - 0.12 * nums})` }}>
        <div style={{ position: 'absolute', top: -70, fontFamily: sans, fontWeight: 600, fontSize: 30, color: C.mute }}>Every morning, by hand</div>
        {STEPS.map((p, i) => {
          const q = t(s[2] + 0.9 + i * 1.1, 0.45, back);
          return (
            <div key={p.text} style={{ width: 300, opacity: Math.min(1, q * 2), transform: `scale(${0.7 + 0.3 * q})`, background: C.white, border: `2px solid ${C.line}`, borderRadius: 22, padding: '26px 0 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, boxShadow: '0 18px 40px rgba(11,11,12,0.10)', fontFamily: sans }}>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.mute }}>{i + 1}</div>
              <Icon n={p.icon} size={50} color={C.ink} />
              <div style={{ fontSize: 30, fontWeight: 600, color: C.ink }}>{p.text}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', top: 600, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, fontFamily: sans, opacity: nums, transform: `translateY(${(1 - nums) * 40}px)` }}>
        <Stat big="40" small="open invoices" />
        <div style={{ fontSize: 50, color: C.mute }}>×</div>
        <Stat big={`${mins} min`} small="a day" />
        <div style={{ fontSize: 50, color: C.mute }}>=</div>
        <Stat big={`${hrs} hours`} small="a month" green />
      </div>
      <div style={{ position: 'absolute', top: 900, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, miss * 2), transform: `scale(${0.8 + 0.2 * miss})` }}>
        <div style={{ background: '#C8462F', color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 32, padding: '12px 30px', borderRadius: 40 }}>One missed morning = a late payment</div>
      </div>
    </>
  );
};
const Stat: React.FC<{ big: string; small: string; green?: boolean }> = ({ big, small, green }) => (
  <div style={{ background: green ? C.green : C.white, border: green ? 'none' : `2px solid ${C.line}`, borderRadius: 24, padding: '22px 40px', minWidth: 250, textAlign: 'center', boxShadow: '0 18px 40px rgba(11,11,12,0.10)' }}>
    <div style={{ fontFamily: serif, fontSize: 76, fontWeight: 500, color: green ? C.white : C.ink, lineHeight: 1, fontVariantNumeric: 'lining-nums tabular-nums' }}>{big}</div>
    <div style={{ fontSize: 26, fontWeight: 600, color: green ? 'rgba(255,255,255,0.85)' : C.mute, marginTop: 8 }}>{small}</div>
  </div>
);


/** Three small steps joined left to right: what n8n is. */
const NODE_STEPS = [{ icon: 'clock', text: 'When' }, { icon: 'table', text: 'Get data' }, { icon: 'mail', text: 'Do something' }];
const NodeChain: React.FC<{ at: number; y: number }> = ({ at, y }) => {
  const t = useT();
  const cap = t(at + 1.8, 0.5);
  return (
    <div style={{ position: 'absolute', top: y, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {NODE_STEPS.map((n, i) => {
          const q = t(at + i * 0.45, 0.45, back);
          const l = t(at + i * 0.45 + 0.3, 0.35, inOut);
          return (
            <React.Fragment key={n.text}>
              <div style={{ width: 230, padding: '20px 0 16px', background: C.white, border: `2px solid ${C.line}`, borderRadius: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontFamily: sans, boxShadow: '0 18px 40px rgba(11,11,12,0.10)', opacity: Math.min(1, q * 2), transform: `scale(${0.7 + 0.3 * q})` }}>
                <Icon n={n.icon} size={46} color={C.green} />
                <div style={{ fontSize: 28, fontWeight: 600, color: C.ink }}>{n.text}</div>
              </div>
              {i < NODE_STEPS.length - 1 ? <div style={{ width: 70, height: 5, borderRadius: 3, background: C.green, transformOrigin: 'left', transform: `scaleX(${l})` }} /> : null}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 32, color: C.mute, opacity: cap }}>Each step is a <span style={{ color: C.green }}>node</span></div>
    </div>
  );
};

/** Ink pill on the top left of the screen window naming the step being built. */
const Step: React.FC<{ at?: number; until?: number; children: React.ReactNode }> = ({ at = 0.2, until, children }) => {
  const t = useT();
  const p = t(at, 0.45, back);
  const g = until === undefined ? 0 : t(until, 0.3, inOut);
  return (
    <div style={{ position: 'absolute', left: 205, top: 868, zIndex: 31, opacity: Math.min(1, p * 2) * (1 - g), transform: `translateY(${(1 - p) * 20}px)` }}>
      <div style={{ background: C.ink, color: C.paper, fontFamily: sans, fontWeight: 600, fontSize: 30, padding: '10px 26px', borderRadius: 30, boxShadow: '0 12px 30px rgba(11,11,12,0.22)' }}>{children}</div>
    </div>
  );
};

/* ---------- screen scenes ---------- */
export const S3: React.FC = () => {
  const s = ST(3);
  return (
    <>
      <Screen noEnter id="s3" from={0} to={END(3)} />
      <Step>The tracker</Step>
      <Callout at={s[0] + 0.8} until={s[1] - 0.1}>Test data in an n8n data table</Callout>
      <Callout at={s[1] + 0.6} until={s[2] - 0.1} tone="ink">Excel or Google Sheets work too</Callout>
      <Callout at={s[3] + 0.4}>Empty until a reminder goes out</Callout>
    </>
  );
};

/* ---------- S4: the plan, then create the workflow ---------- */
const PLAN = [{ icon: 'clock', text: 'Every morning' }, { icon: 'table', text: 'Read the tracker' }, { icon: 'bell', text: 'Days to due' }, { icon: 'rule', text: 'Check the rules' }, { icon: 'mail', text: 'Email, then mark' }];
export const S4: React.FC = () => {
  const s = ST(4);
  const t = useT();
  const go = t(s[3] - 0.5, 0.5, inOut);
  const one = t(s[2] + 0.2, 0.5, back);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - go, transform: `translateY(${-go * 60}px)` }}>
        <Title at={0}>The plan</Title>
        <div style={{ position: 'absolute', top: 400, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {PLAN.map((p, i) => {
            const q = t(s[1] + 0.3 + i * 1.3, 0.45, back);
            return (
              <React.Fragment key={p.text}>
                <div style={{ width: 250, padding: '24px 0 20px', background: C.white, border: `2px solid ${C.line}`, borderRadius: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, fontFamily: sans, boxShadow: '0 18px 40px rgba(11,11,12,0.10)', opacity: Math.min(1, q * 2), transform: `scale(${0.7 + 0.3 * q})` }}>
                  <div style={{ fontSize: 22, fontWeight: 600, color: C.mute }}>{i + 1}</div>
                  <Icon n={p.icon} size={48} color={C.ink} />
                  <div style={{ fontSize: 28, fontWeight: 600, color: C.ink }}>{p.text}</div>
                </div>
                {i < PLAN.length - 1 ? <div style={{ width: 44, height: 5, borderRadius: 3, background: C.green, opacity: q }} /> : null}
              </React.Fragment>
            );
          })}
        </div>
        <div style={{ position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, one * 2), transform: `scale(${0.8 + 0.2 * one})` }}>
          <div style={{ background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 32, padding: '14px 32px', borderRadius: 40 }}>One step at a time, testing each step</div>
        </div>
      </div>
      <Screen noEnter id="s4" from={s[3] - 0.4} to={END(4)} />
      <Step at={s[3]}>Create the workflow</Step>
    </>
  );
};
export const S5: React.FC = () => {
  const s = ST(5);
  return (
    <>
      <Screen noEnter id="s5" from={0} to={END(5)} />
      <Step>Step 1 · The trigger</Step>
      <Callout at={s[3] + 0.4}><Icon n="clock" size={34} color={C.white} w={2.2} />Every day at 9 AM</Callout>
    </>
  );
};
export const S6: React.FC = () => {
  const s = ST(6);
  return (
    <>
      <Screen noEnter id="s6" from={0} to={END(6)} />
      <Step>Step 1 · Test it</Step>
    </>
  );
};
export const S7: React.FC = () => {
  const s = ST(7);
  return (
    <>
      <Screen noEnter id="s7" from={0} to={END(7)} />
      <Step>Step 2 · Read the invoices</Step>
      <Callout at={s[2] + 0.8} until={s[3] - 0.1} tone="ink">Output of the last step = input here</Callout>
      <Callout at={s[3] + 0.6}>Return All: every row</Callout>
    </>
  );
};
export const S8: React.FC = () => {
  const s = ST(8);
  return (
    <>
      <Screen noEnter id="s8" from={0} to={END(8)} />
      <Step>Step 2 · Test it</Step>
      <Callout at={s[1] + 0.3}><Icon n="table" size={34} color={C.white} w={2.2} />5 invoices</Callout>
    </>
  );
};
export const S9: React.FC = () => {
  const s = ST(9);
  return (
    <>
      <Screen noEnter id="s9" from={0} to={END(9)} />
      <Step>Step 3 · Days to due</Step>
      <Callout at={s[2] + 0.3} tone="ink">Input: 5 invoices from Read invoices</Callout>
    </>
  );
};
export const S10: React.FC = () => {
  const s = ST(10);
  return (
    <>
      <Screen noEnter id="s10" from={0} to={END(10)} />
      <Step>Step 3 · Days to due</Step>
      <Callout at={s[0] + 0.6} until={s[1] - 0.1} tone="ink">Drag fields from the left</Callout>
      <Callout at={s[4] + 0.4}>Keep the invoice details</Callout>
    </>
  );
};
export const S11: React.FC = () => {
  const s = ST(11);
  return (
    <>
      <Screen noEnter id="s11" from={0} to={END(11)} />
      <Step>Step 3 · Test it</Step>
      <Callout at={s[2] + 0.2}>3 = in 3 days · 0 = today · −7 = a week late</Callout>
    </>
  );
};
export const S12: React.FC = () => {
  const s = ST(12);
  return (
    <>
      <Screen noEnter id="s12" from={0} to={END(12)} />
      <Step>Step 4 · Rules for reminder 1</Step>
      <Callout at={s[1] + 0.5} until={s[2] - 0.1} tone="ink">If: true or false</Callout>
      <Callout at={s[5] + 0.2}><Icon n="check" size={34} color={C.white} w={3} />Never the same reminder twice</Callout>
    </>
  );
};
export const S13: React.FC = () => {
  const s = ST(13);
  const t = useT();
  const rules = ['status = unpaid', 'days = 3', 'reminder_1 is empty'];
  const andP = t(s[1] + 0.1, 0.5, back), orP = t(s[2] + 0.1, 0.5, back), keep = t(s[3] + 0.2, 0.45, back);
  const card = (label: string, p: number, sub: string, ticks: boolean[], pass: boolean, on: number) => (
    <div style={{ width: 640, background: C.white, border: `3px solid ${on > 0.5 ? C.green : C.line}`, borderRadius: 28, padding: '30px 40px', opacity: Math.min(1, p * 2), transform: `scale(${0.85 + 0.15 * p})`, boxShadow: '0 20px 44px rgba(11,11,12,0.10)', fontFamily: sans }}>
      <div style={{ fontFamily: serif, fontSize: 64, color: C.ink }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 600, color: C.mute, marginBottom: 22 }}>{sub}</div>
      {rules.map((r, i) => (
        <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 600, color: C.ink, margin: '12px 0' }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: ticks[i] ? C.green : '#E7E4DA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{ticks[i] ? <Icon n="check" size={26} color={C.white} w={3} /> : <Icon n="x" size={22} color={C.mute} w={3} />}</div>{r}
        </div>
      ))}
      <div style={{ marginTop: 22, display: 'inline-block', background: pass ? C.green : '#C8462F', color: C.white, fontSize: 28, fontWeight: 600, padding: '8px 24px', borderRadius: 30 }}>{pass ? 'Passes' : 'Stops'}</div>
    </div>
  );
  return (
    <>
      <Title at={0}>AND and OR</Title>
      <div style={{ position: 'absolute', top: 290, width: '100%', display: 'flex', justifyContent: 'center', gap: 60 }}>
        {card('AND', andP, 'Every rule must be true', [true, true, false], false, keep)}
        {card('OR', orP, 'Any one rule is enough', [true, false, false], true, 0)}
      </div>
      <div style={{ position: 'absolute', top: 800, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, keep * 2), transform: `scale(${0.8 + 0.2 * keep})` }}>
        <div style={{ background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 32, padding: '14px 32px', borderRadius: 40 }}>Reminder 1 uses AND: all three must be true</div>
      </div>
    </>
  );
};
export const S14: React.FC = () => {
  const s = ST(14);
  return (
    <>
      <Screen noEnter id="s14" from={0} to={END(14)} />
      <Step>Step 4 · Test it</Step>
      <Callout at={s[1] + 0.3}><Icon n="check" size={34} color={C.white} w={3} />1 invoice passes</Callout>
    </>
  );
};
export const S15: React.FC = () => {
  const s = ST(15);
  return (
    <>
      <Screen noEnter id="s15" from={0} to={END(15)} />
      <Step>Step 5 · Send the email</Step>
      <Callout at={s[0] + 3.0} until={s[1] - 0.1} tone="ink">Input: the invoice that passed</Callout>
      <Callout at={s[4] + 0.4}>Fills in for every client</Callout>
    </>
  );
};
export const S16: React.FC = () => {
  const s = ST(16);
  return (
    <>
      <Screen noEnter id="s16" from={0} to={END(16)} />
      <Step>Step 5 · Test it</Step>
      <Callout at={s[1] + 0.3}><Icon n="mail" size={34} color={C.white} w={2.2} />In the test inbox</Callout>
    </>
  );
};
export const S17: React.FC = () => {
  const s = ST(17);
  return (
    <>
      <Screen noEnter id="s17" from={0} to={END(17)} />
      <Step>Step 6 · Mark the tracker</Step>
      <Callout at={s[3] + 0.4} until={s[4] - 0.1} tone="ink">Email output: just a receipt</Callout>
      <Callout at={s[4] + 0.4} until={s[5] - 0.1}>Invoice from Reminder 1</Callout>
      <Callout at={s[7] + 0.3}>reminder_1 = sent</Callout>
    </>
  );
};
export const S18: React.FC = () => {
  const s = ST(18);
  return (
    <>
      <Screen noEnter id="s18" from={0} to={END(18)} />
      <Step>Reminder 2</Step>
      <Callout at={s[1] + 0.3} tone="ink">Copy, paste, connect</Callout>
    </>
  );
};
export const S19: React.FC = () => {
  const s = ST(19);
  return (
    <>
      <Screen noEnter id="s19" from={0} to={END(19)} />
      <Step>Reminder 2 · Due today</Step>
      <Callout at={s[0] + 0.4} until={s[1] - 0.1}>Days = 0 · reminder_2</Callout>
    </>
  );
};
export const S20: React.FC = () => {
  const s = ST(20);
  return (
    <>
      <Screen noEnter id="s20" from={0} to={END(20)} />
      <Step>Reminder 3 · A week late</Step>
      <Callout at={s[0] + 2.0}>Same steps: days = −7 · reminder_3</Callout>
    </>
  );
};
export const S21: React.FC = () => {
  const s = ST(21);
  return (
    <>
      <Screen noEnter id="s21" from={0} to={END(21)} />
      <Step>Run the whole workflow</Step>
      <Callout at={s[3] + 0.3}><Icon n="send" size={34} color={C.white} w={2.2} />3 emails, one per reminder</Callout>
    </>
  );
};
export const S22: React.FC = () => {
  const s = ST(22);
  return (
    <>
      <Screen noEnter id="s22" from={0} to={END(22)} />
      <Step>Run it again</Step>
      <Callout at={0.8}><Icon n="x" size={34} color={C.white} w={2.6} />Nothing sent twice</Callout>
    </>
  );
};
export const S23: React.FC = () => {
  const s = ST(23);
  return (
    <>
      <Screen noEnter id="s23" from={0} to={END(23)} />
      <Step>Switch it on</Step>
      <Callout at={1.5}><Icon n="clock" size={34} color={C.white} w={2.2} />Runs every morning at 9</Callout>
    </>
  );
};

/* ---------- S23: a first draft from any AI ---------- */
const JSON_LINES = ['{', '  "name": "Invoice reminders",', '  "nodes": [', '    { "name": "Every day", ... },', '    { "name": "Read invoices", ... },', '    { "name": "Days to due", ... },', '    ...', '  ]', '}'];
export const S24: React.FC = () => {
  const s = ST(24);
  const t = useT();
  const ask = t(0.6, 0.5, out4);
  const f = useCurrentFrame() / 30;
  const shown = Math.floor(interpolate(f, [2.2, 4.4], [0, JSON_LINES.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const soon = t(s[1] + 0.2, 0.5, back);
  const paste = 0;
  return (
    <>
      <Title at={0}>Let AI draft it</Title>
      <div style={{ position: 'absolute', left: 160, top: 300, width: 640, opacity: ask, transform: `translateY(${(1 - ask) * 40}px)` }}>
        <div style={{ background: C.ink, color: C.paper, borderRadius: '26px 26px 6px 26px', padding: '28px 34px', fontFamily: sans, fontSize: 32, fontWeight: 500, lineHeight: 1.35 }}>
          Build an n8n workflow that emails three invoice reminders from my tracker. Give me the JSON file.
        </div>
        <div style={{ fontFamily: sans, fontSize: 24, fontWeight: 600, color: C.mute, marginTop: 14, textAlign: 'right' }}>You, to any AI</div>
      </div>
      <div style={{ position: 'absolute', left: 900, top: 270, width: 860, opacity: t(1.8, 0.4), transform: `translateX(${-paste * 0}px)` }}>
        <div style={{ background: '#1a1a1a', borderRadius: 22, padding: '26px 32px', fontFamily: 'monospace', fontSize: 28, lineHeight: 1.45, color: '#E8E6DF', boxShadow: '0 30px 60px rgba(11,11,12,0.25)', minHeight: 420 }}>
          {JSON_LINES.slice(0, shown).map((l, i) => <div key={i} style={{ whiteSpace: 'pre', color: /"name"/.test(l) ? '#7FD8BE' : '#E8E6DF' }}>{l}</div>)}
        </div>
        <div style={{ position: 'absolute', right: 26, top: -24, background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 26, padding: '8px 22px', borderRadius: 30, opacity: t(4.4, 0.4) }}>invoice-reminders.json</div>
      </div>
      <div style={{ position: 'absolute', top: 800, width: '100%', display: 'flex', justifyContent: 'center', fontFamily: sans, fontWeight: 600, fontSize: 34 }}>
        <div style={{ background: C.green, color: C.white, padding: '16px 36px', borderRadius: 40, opacity: Math.min(1, soon * 2), transform: `scale(${0.8 + 0.2 * soon})` }}>Full video on this coming soon</div>
      </div>
    </>
  );
};

/* ---------- S24: JSON in the description, end card ---------- */
export const S25: React.FC = () => {
  const s = ST(25);
  const t = useT();
  const end = t(s[1] - 0.25, 0.7, inOut);
  const p = t(0.2, 0.5, back);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - end, transform: `scale(${1 - 0.08 * end})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
        <div style={{ opacity: Math.min(1, p * 2), transform: `scale(${0.8 + 0.2 * p})`, background: C.white, border: `2px solid ${C.green}`, borderRadius: 30, padding: '40px 60px', display: 'flex', alignItems: 'center', gap: 30, boxShadow: '0 24px 50px rgba(11,11,12,0.12)' }}>
          <Icon n="doc" size={90} color={C.green} />
          <div>
            <div style={{ fontFamily: serif, fontSize: 64, fontWeight: 500, color: C.ink }}>The workflow JSON</div>
            <div style={{ fontFamily: sans, fontSize: 32, fontWeight: 600, color: C.mute, marginTop: 6 }}>is in the description</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, opacity: end, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 38 }}>
        <Img src={staticFile('growxq-logo-on-light.svg')} style={{ width: 520, transform: `scale(${0.9 + 0.1 * end})` }} />
        <div style={{ fontFamily: serif, fontSize: 60, color: C.ink }}>Follow GrowXQ for the next lesson</div>
        <div style={{ background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 32, padding: '12px 32px', borderRadius: 30, opacity: t(s[1] + 0.2, 0.4) }}>growxq.com</div>
        <div style={{ display: 'flex', gap: 56 }}>
          {(['instagram', 'linkedin', 'youtube'] as const).map((n, i) => {
            const q = t(s[1] + 0.5 + i * 0.2, 0.4);
            return <div key={n} style={{ opacity: q, transform: `translateY(${(1 - q) * 18}px)` }}><Social name={n} color={C.ink} /></div>;
          })}
        </div>
      </div>
    </>
  );
};
