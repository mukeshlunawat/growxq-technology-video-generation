// YouTube thumbnail, 1280x720. Own entry file, so the film's index.tsx stays untouched.
import React from 'react';
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from 'remotion';
import { C, Cursor, sans, serif } from '../lib/ui';

/** The made-up Neemstone site in a plain window; `zoom` crops into the headline so it survives small sizes. */
const Site: React.FC<{ x: number; y: number; w: number; h: number; zoom: number; ox: number; oy: number }> = ({ x, y, w, h, zoom, ox, oy }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 20, overflow: 'hidden', background: C.white, border: `2px solid ${C.line2}`, boxSizing: 'border-box', boxShadow: '0 26px 60px rgba(11,11,12,0.20)' }}>
    <div style={{ height: 44, display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 20 }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: 7, background: C.line2 }} />)}
    </div>
    <div style={{ position: 'absolute', top: 44, left: 0, right: 0, bottom: 0, overflow: 'hidden', background: '#0B0E0C' }}>
      <Img src={staticFile('footage/site-home.png')} style={{ position: 'absolute', width: 1920 * zoom, left: -ox * zoom, top: -oy * zoom }} />
    </div>
  </div>
);
const Publish: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <div style={{ position: 'absolute', left: x, top: y, width: 270, height: 92, borderRadius: 18, background: C.green, color: C.white, fontFamily: sans, fontWeight: 600, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 34px rgba(11,11,12,0.28)' }}>Publish</div>
    <Cursor x={x + 240} y={y + 62} size={74} />
  </>
);
const Logo: React.FC<{ x: number; y: number }> = ({ x, y }) => <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: x, top: y, width: 170 }} />;

const A: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Logo x={56} y={44} />
    <Site x={740} y={96} w={620} h={490} zoom={0.76} ox={165} oy={262} />
    <Publish x={762} y={476} />
    <div style={{ position: 'absolute', left: 54, top: 186, fontFamily: serif, fontWeight: 500, fontSize: 118, lineHeight: 0.94, letterSpacing: '-0.025em', color: C.ink, WebkitTextStroke: `2px ${C.ink}`, whiteSpace: 'pre' }}>
      {'Build a\nWebsite with\nChatGPT and\nLovable'}
    </div>
  </AbsoluteFill>
);
const B: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Logo x={56} y={40} />
    <div style={{ position: 'absolute', left: 54, top: 104, fontFamily: serif, fontWeight: 500, fontSize: 138, lineHeight: 0.96, letterSpacing: '-0.025em', color: C.ink, WebkitTextStroke: `2px ${C.ink}`, whiteSpace: 'pre' }}>
      {'Build a Website with\nChatGPT and Lovable'}
    </div>
    <Site x={56} y={410} w={1168} h={400} zoom={1.08} ox={165} oy={274} />
    <Publish x={856} y={518} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="Thumbnail" component={A} width={1280} height={720} fps={30} durationInFrames={1} />
    <Composition id="ThumbnailB" component={B} width={1280} height={720} fps={30} durationInFrames={1} />
  </>
));
