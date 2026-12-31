import React from 'react';
import * as a from './scenes/a';
import * as b from './scenes/b';
import { Slides } from './scenes/art';
/** scenes that open with a slide ('push' in index.tsx) */
const slide = (S: React.FC): React.FC => () => <Slides.Provider value><S /></Slides.Provider>;
export const S2 = slide(a.S2), S6 = slide(a.S6), S8 = slide(b.S8), S11 = slide(b.S11);
export const { S1, S3, S4, S5, S7 } = a;
export const { S9, S10, S12 } = b;
