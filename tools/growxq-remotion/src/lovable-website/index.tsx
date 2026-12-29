import { registerRoot } from 'remotion';
import vo from '../../public-lovable-website/vo/vo-timing.json';
import captions from '../../public-lovable-website/vo/captions.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13 } from './scenes';

// Remotion needs registerRoot in the entry file itself.
registerRoot(buildFilm({
  // new chapter = slide with a swoosh; same topic = in place; the site going live = closer (scenes 1-13)
  change: ['seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'seamless', 'push', 'seamless', 'seamless', 'push', 'closer', 'seamless'],
  vo, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light', 
  cutInto: [4], captions: captions as unknown as Record<string, [number, number, string][]>,
  sfx: [
    ...clickCues(),
    [0, 2.75, 'click', 0.07], [0, 5.8, 'tick', 0.05], [0, 6.84, 'whoosh', 0.14], [0, 19.25, 'click', 0.07], [0, 21.45, 'success', 0.07], [1, 6.4, 'whoosh', 0.07],
    [1, 7.98, 'click', 0.12], [2, 3.05, 'whoosh', 0.07], [2, 11.05, 'tick', 0.08], [2, 12.55, 'tick', 0.08], [2, 16.25, 'tick', 0.08], [2, 17.42, 'click', 0.12], [3, 2.5, 'whoosh', 0.07], [3, 5.6, 'tick', 0.08],
    [3, 6.75, 'tick', 0.08], [3, 7.85, 'tick', 0.08], [3, 10.5, 'tick', 0.08], [3, 12.85, 'tick', 0.08], [4, 3.85, 'whoosh', 0.07], [4, 8.15, 'tick', 0.08], [4, 10.55, 'tick', 0.08], [4, 14.9, 'tick', 0.08],
    [5, 4.97, 'whoosh', 0.07], [5, 5.97, 'tick', 0.08], [5, 7.72, 'tick', 0.08], [6, 3, 'tick', 0.08], [9, 15.4, 'tick', 0.08], [10, 3.65, 'tick', 0.08], [10, 4.65, 'tick', 0.08], [10, 5.3, 'tick', 0.08],
    [10, 6.25, 'tick', 0.08], [10, 7.3, 'tick', 0.08], [10, 10.6, 'click', 0.12], [10, 11.0, 'whoosh', 0.07], [10, 13.2, 'tick', 0.08], [10, 18.95, 'tick', 0.08], [11, 6.4, 'success', 0.12], [12, 1.35, 'tick', 0.08],
    [12, 9.25, 'whoosh', 0.07], [12, 10.55, 'tick', 0.08], [12, 11.45, 'tick', 0.08],
  ],
}).Root);
