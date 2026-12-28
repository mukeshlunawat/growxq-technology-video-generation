import React from 'react';
import { registerRoot } from 'remotion';
import vo from '../../public-workflow-part3v4/vo/vo-timing.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import * as SC from './scenes';

const scenes = Array.from({ length: 25 }, (_, i) => (SC as unknown as Record<string, React.FC>)[`S${i + 1}`]);
registerRoot(buildFilm({
  vo, scenes, pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light', pushFrames: 0,
  sfx: clickCues(),
}).Root);
