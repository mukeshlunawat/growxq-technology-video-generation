import { registerRoot } from 'remotion';
import vo from '../../public-chrome-extension/vo/vo-timing.json';
import captions from '../../public-chrome-extension/vo/captions.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12 } from './scenes';

registerRoot(buildFilm({
  // new chapter = slide with a swoosh; same topic = in place
  change: ['seamless', 'push', 'seamless', 'seamless', 'seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'push', 'seamless'],
  captions: captions as unknown as Record<string, [number, number, string][]>, vo, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light',
  sfx: [...clickCues(), [0, 12.77, 'click', 0.07], [0, 14.47, 'click', 0.07], [1, 9.26, 'click', 0.07], [4, 1.5, 'click', 0.07], [4, 4.7, 'click', 0.07], [4, 13.6, 'click', 0.07], [4, 17.58, 'click', 0.07], [4, 18.58, 'click', 0.07], [5, 0.8, 'click', 0.07], [5, 2.0, 'click', 0.07], [5, 4.7, 'click', 0.07], [5, 6.79, 'click', 0.07], [6, 13.45, 'click', 0.07], [6, 14.85, 'click', 0.07], [6, 16.6, 'click', 0.07], [7, 4.37, 'click', 0.07], [10, 7.55, 'click', 0.07], [10, 13.99, 'click', 0.07], [10, 18.29, 'click', 0.07], [11, 15.83, 'click', 0.07], [11, 16.68, 'click', 0.07]],
}).Root);
