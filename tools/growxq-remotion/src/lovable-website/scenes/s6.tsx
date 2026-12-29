import React from 'react';
import { C, inOut, sans, serif, useT } from '../../lib/ui';
import { ST, TOTAL } from '../kit';
import { Step, Win } from '../screens';
import { Layer, Note, SOFT, Under } from '../../lib/soft';
import { Panel, title } from './shared';

/** Marker pen that wipes along the text, over as many lines as it takes. */
const Hi: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 0.9, children }) => {
  const p = useT()(at, dur, inOut);
  return <span style={{ backgroundImage: 'linear-gradient(rgba(0,166,130,0.22),rgba(0,166,130,0.22))', backgroundRepeat: 'no-repeat', backgroundSize: `${p * 100}% 100%`, borderRadius: 6 }}>{children}</span>;
};
const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ marginTop: 26 }}>{children}</div>;
const QS = ["What is the firm's name, and what do you do, in one sentence?", 'Which services should the website show?', 'Who are your clients, and what do they usually need help with?', 'What should a visitor do first: call, email, or fill in a form?', 'Who works at the firm, and what should we say about them?', 'Where are you, and how can people reach you?', 'Which pages do you want? (For example: Home, Services, About, Contact.)', 'Which colours and style suit you? Is there a website whose style you like?', 'What do new clients always ask before they start?', 'Which professional body do you belong to, if any, and what must the website not say?'];

export const S6: React.FC = () => {
  const t = useT(), s = ST(6);
  const enter = t(s[1] + 0.02, 0.6), scroll = t(s[3] - 0.75, 1.1, inOut), grow = TOTAL(6) + 0.04, g = t(grow, 0.42, inOut);
  const place = (at: number, y: number, small: string, big: string) => (
    <Panel at={at} style={{ left: 1270, top: y, width: 470, height: 190 }}><div style={{ padding: '36px 40px' }}><div style={{ fontSize: 26, color: C.mute }}>{small}</div><div style={{ ...title, marginTop: 12 }}><Under at={at + 0.6}>{big}</Under></div></div></Panel>
  );
  return (
    <>
      <Win n={6} out={s[1] - 0.25} />
      {enter > 0 ? (
        <div style={{ position: 'absolute', ...SOFT, left: 180, top: 140 + (1 - enter) * 16, width: 1040 + 520 * g, height: 788, overflow: 'hidden', opacity: enter }}>
          <div style={{ width: 1040, boxSizing: 'border-box', opacity: 1 - t(grow + 0.08, 0.16), padding: '54px 60px', fontFamily: sans, fontSize: 27, lineHeight: 1.42, transform: `translateY(${-scroll * 1094}px)` }}>
            <div style={{ fontFamily: serif, fontSize: 54, lineHeight: 1 }}>Website prompt</div>
            <P>I want to build a new website for my firm using Lovable, a tool that builds websites from a written description. Help me write the prompt I will paste into Lovable.</P>
            <P><b><Hi at={s[2] + 1.0}>Step 1. Use what you already know.</Hi></b> From this chat, our past chats, and any files I attach, list what you know about my firm. Mark each point "sure" or "please check". Don't guess. Leave out anything about my clients: no names, matters or figures.</P>
            <P><b><Hi at={s[2] + 2.9}>Step 2. Ask me about the rest.</Hi></b> In one short list, ask only what is still missing from these:</P>
            {QS.map((q, i) => <div key={i} style={{ paddingLeft: 44, textIndent: -44 }}>{i + 1}. {q}</div>)}
            <P><b>Step 3. Write the prompt for Lovable.</b> After I answer, write one complete prompt in plain English that covers: what the firm does and who it helps, the pages and what goes on each, the actual wording for each section, the colours and style, a contact form with name, email and message, and a layout that is easy to read on a phone.</P>
            <P><b>Put these rules in the prompt:</b></P>
            <div style={{ marginTop: 10 }}>
              <div>- <Hi at={s[3] + 0.7} dur={1.4}>Don't invent testimonials, client names, </Hi><Hi at={s[3] + 2.6} dur={1.1}>numbers, awards or qualifications.</Hi></div>
              <div>- Don't call us "the best", "leading" or "number one".</div>
              <div>- Don't mention fees.</div>
              <div>- Don't include any client's name, details or figures.</div>
              <div>- Put a short privacy line under the contact form, and collect only name, email and message.</div>
              <div>- If my professional body limits what a website can say, stay within those limits. Tell me what you left out, and remind me to check the current rules myself.</div>
              <div>- If something is missing, leave it out and tell me.</div>
            </div>
            <P>Give me the finished prompt on its own, so I can copy it in one go.</P>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 36, background: C.white }} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 110, background: 'linear-gradient(rgba(255,255,255,0),#fff 75%)', opacity: 1 - scroll }} />
        </div>
      ) : null}
      <Layer until={grow}>{place(s[1] + 0.75, 310, 'Find it in the', 'Description')}
      {place(s[1] + 2.5, 520, 'And on the templates page', 'growxq.com')}</Layer>
      {enter > 0 ? <Note>Illustration</Note> : null}
      <Step n={1}>Ask ChatGPT</Step>
    </>
  );
};
