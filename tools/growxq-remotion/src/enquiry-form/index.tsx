import { registerRoot } from 'remotion';
import vo from '../../public-enquiry-form/vo/vo-timing.json';
import captions from '../../public-enquiry-form/vo/captions.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9 } from './scenes';

registerRoot(buildFilm({
  // new chapter = slide with a swoosh; same topic = in place; the test is the reveal
  change: ['seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'closer', 'push', 'seamless'],
  captions: captions as unknown as Record<string, [number, number, string][]>, vo, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light',
  whoosh: 0.09,
  sfx: [...clickCues(), [0, 2.4, 'click', 0.07], [6, 5.31, 'click', 0.07], [6, 9.57, 'tick', 0.05], [6, 11.83, 'tick', 0.05], [6, 14.56, 'success', 0.05]],
}).Root);
