import { registerRoot } from 'remotion';
import vo from '../../public-lovable-website/vo/vo-timing.json';
import design from './design-timing.json';
import captions from '../../public-lovable-website/vo/captions.json';
import config from './config.json';
import { buildFilm } from '../lib/film';
import { clickCues } from './screens';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13 } from './scenes';

// Remotion needs registerRoot in the entry file itself.
registerRoot(buildFilm({
  // how each part opens: new chapter = slide with a swoosh; same topic = in place; the parts in cutInto carry straight on from the last picture
  change: ['seamless', 'push', 'seamless', 'push', 'seamless', 'seamless', 'seamless', 'push', 'seamless', 'seamless', 'push', 'seamless', 'seamless'],
  vo, design, scenes: [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13],
  pre: config.pre, tail: config.tail, chapters: config.chapters, theme: config.theme as 'dark' | 'light', 
  cutInto: [2, 4, 6, 8, 9], captions: captions as unknown as Record<string, [number, number, string][]>,
  sfx: [
    ...clickCues(),
    [0, 2.75, 'click', 0.07], [0, 5.8, 'tick', 0.05], [0, 6.84, 'whoosh', 0.14], 
    [2, 17.5, 'click', 0.07], [11, 6.4, 'success', 0.07],
  ],
}).Root);
