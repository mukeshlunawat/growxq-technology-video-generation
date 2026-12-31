// YouTube thumbnail, 1280x720. Own entry file, so the film's index.tsx stays untouched.
// Both pictures are crops of footage/saved.png, the film's real capture of the made-up bank page and the tool.
import React from 'react';
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from 'remotion';
import { C, Cursor, sans, serif } from '../lib/ui';

const DEEP = '#007A60';
const SRC = { w: 2560, h: 1410 };

/** Shows the part of saved.png that starts at (sx, sy), scaled by `z`, in a w by h box. */
const Crop: React.FC<{ x: number; y: number; w: number; h: number; sx: number; sy: number; z: number; r?: number; shadow?: string }> = ({ x, y, w, h, sx, sy, z, r = 0, shadow }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, overflow: 'hidden', background: C.white, boxShadow: shadow }}>
    <Img src={staticFile('footage/saved.png')} style={{ position: 'absolute', width: SRC.w * z, height: SRC.h * z, left: -sx * z, top: -sy * z }} />
  </div>
);
const Popup: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => (
  <>
    <Crop x={x} y={y} w={574 * z} h={364 * z} sx={1646} sy={168} z={z} r={22} shadow="0 0 0 3px rgba(11,11,12,0.10), 0 30px 60px rgba(11,11,12,0.45)" />
    <Cursor x={x + 455 * z} y={y + 138 * z} size={84} />
  </>
);
const Logo: React.FC = () => (
  <Img src={staticFile('growxq-logo-on-light.svg')} style={{ position: 'absolute', left: 56, top: 36, width: 170 }} />
);
const Title: React.FC<{ top: number; size: number; children: string }> = ({ top, size, children }) => (
  <div style={{ position: 'absolute', left: 54, top, fontFamily: serif, fontWeight: 500, fontSize: size, lineHeight: 0.92, letterSpacing: '-0.025em', color: C.ink, WebkitTextStroke: `2.5px ${C.ink}`, whiteSpace: 'pre' }}>{children}</div>
);

// Not picked: the name on two lines, over the real table.
const A: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper, fontFamily: sans }}>
    <div style={{ position: 'absolute', left: 0, top: 500, width: 1280, height: 220, background: DEEP }} />
    <Logo />
    <Title top={94} size={160}>{'How to Build a\nChrome Extension'}</Title>
    <Crop x={56} y={428} w={940} h={340} sx={164} sy={530} z={1} r={22} shadow="0 20px 50px rgba(11,11,12,0.25)" />
    <Popup x={764} y={388} z={0.8} />
  </AbsoluteFill>
);
// Picked: the biggest tool window, and an empty bottom-right corner.
const B: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper, fontFamily: sans }}>
    <div style={{ position: 'absolute', left: 800, top: 0, width: 480, height: 720, background: DEEP }} />
    <Logo />
    <Title top={116} size={154}>{'How to\nBuild a\nChrome\nExtension'}</Title>
    <Popup x={634} y={150} z={1.04} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition id="Thumbnail" component={B} width={1280} height={720} fps={30} durationInFrames={1} />
    <Composition id="ThumbnailB" component={A} width={1280} height={720} fps={30} durationInFrames={1} />
  </>
));
