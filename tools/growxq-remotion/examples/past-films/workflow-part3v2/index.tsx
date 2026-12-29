import { registerRoot } from 'remotion';
import vo from '../../public-workflow-part3v2/vo/vo-timing.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11 } from './scenes';

registerRoot(buildFilm({ change: 'push',
  vo, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11], pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light',
  sfx: clickCues(),
}).Root);
