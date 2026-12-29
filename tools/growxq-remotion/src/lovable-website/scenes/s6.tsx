import React from 'react';
import { C, inOut, mix, sans, serif, useT } from '../../lib/ui';
import { ST } from '../kit';
import { Step, Win } from '../screens';

/** Marker pen that wipes along the text, over as many lines as it takes. */
const Hi: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 0.9, children }) => {
  const p = useT()(at, dur, inOut);
  return <span style={{ backgroundImage: 'linear-gradient(rgba(0,166,130,0.32),rgba(0,166,130,0.32))', backgroundRepeat: 'no-repeat', backgroundSize: `${p * 100}% 100%`, borderRadius: 6 }}>{children}</span>;
};
const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ marginTop: 26 }}>{children}</div>;
const QS = ["What is the firm's name, and what do you do, in one sentence?", 'Which services should the website show?', 'Who are your clients, and what do they usually need help with?', 'What should a visitor do first: call, email, or fill in a form?', 'Who works at the firm, and what should we say about them?', 'Where are you, and how can people reach you?', 'Which pages do you want? (For example: Home, Services, About, Contact.)', 'Which colours and style suit you? Is there a website whose style you like?', 'What do new clients always ask before they start?', 'Which professional body do you belong to, if any, and what must the website not say?'];

export const S6: React.FC = () => {
  const t = useT(), s = ST(6);
  const enter = t(s[1] - 0.25, 0.75, inOut), scroll = t(s[3] - 0.75, 1.1, inOut);
  const place = (at: number, y: number, small: string, big: string) => {
    const p = t(at, 0.55);
    return (
      <div style={{ position: 'absolute', left: 1330, top: y, width: 480, boxSizing: 'border-box', background: C.green, borderRadius: 26, padding: '28px 36px 32px', color: C.white, transform: `translateX(${(1 - p) * 640}px)` }}>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 30 }}>{small}</div>
        <div style={{ fontFamily: serif, fontSize: 62, lineHeight: 1.05, marginTop: 6 }}>{big}</div>
      </div>
    );
  };
  return (
    <>
      <Win n={6} out={s[1] - 0.25} />
      {enter > 0 ? (
        <div style={{ position: 'absolute', left: mix(2000, 110, enter), top: 140, width: 1140, height: 780, background: C.warm, borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.45)', color: C.ink }}>
          <div style={{ padding: '58px 64px', fontFamily: sans, fontSize: 30, lineHeight: 1.42, transform: `translateY(${-scroll * 1215}px)` }}>
            <div style={{ fontFamily: serif, fontSize: 68, lineHeight: 1 }}>Website prompt</div>
            <P>I want to build a new website for my firm using Lovable, a tool that builds websites from a written description. Help me write the prompt I will paste into Lovable.</P>
            <P><b><Hi at={s[2] + 1.0}>Step 1. Use what you already know.</Hi></b> From this chat, our past chats, and any files I attach, list what you know about my firm. Mark each point "sure" or "please check". Don't guess. Leave out anything about my clients: no names, matters or figures.</P>
            <P><b><Hi at={s[2] + 2.9}>Step 2. Ask me about the rest.</Hi></b> In one short list, ask only what is still missing from these:</P>
            {QS.map((q, i) => <div key={i} style={{ paddingLeft: 44, textIndent: -44 }}>{i + 1}. {q}</div>)}
            <P><b>Step 3. Write the prompt for Lovable.</b> After I answer, write one complete prompt in plain English that covers: what the firm does and who it helps, the pages and what goes on each, the actual wording for each section, the colours and style, a contact form with name, email and message, and a layout that is easy to read on a phone.</P>
            <P><b>Put these rules in the prompt:</b></P>
            <div style={{ marginTop: 10 }}>
              <div>- <Hi at={s[3] + 0.7} dur={2.6}>Don't invent testimonials, client names, numbers, awards or qualifications.</Hi></div>
              <div>- Don't call us "the best", "leading" or "number one".</div>
              <div>- Don't mention fees.</div>
              <div>- Don't include any client's name, details or figures.</div>
              <div>- Put a short privacy line under the contact form, and collect only name, email and message.</div>
              <div>- If my professional body limits what a website can say, stay within those limits. Tell me what you left out, and remind me to check the current rules myself.</div>
              <div>- If something is missing, leave it out and tell me.</div>
            </div>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 44, background: C.warm }} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 68, background: C.warm }} />
        </div>
      ) : null}
      {place(s[1] + 0.75, 300, 'Find it in the', 'Description')}
      {place(s[1] + 2.5, 520, 'And on the templates page', 'growxq.com')}
      {enter > 0 ? <div style={{ position: 'absolute', left: 1330, top: 865, height: 44, lineHeight: '42px', padding: '0 20px', borderRadius: 24, border: '2px solid rgba(239,238,231,0.45)', color: 'rgba(239,238,231,0.7)', fontFamily: sans, fontSize: 26, opacity: enter }}>Illustration</div> : null}
      <Step n={1}>Ask ChatGPT</Step>
    </>
  );
};
