// Shared by every scene of this film.
import vo from './design-timing.json'; // the timing the scenes were built on; film.tsx makes them follow the final voice
/** Sentence start times (seconds) of scene n. */
export const ST = (n: number): number[] => (vo as unknown as Record<string, { starts: number[] }>)[`s${n}`].starts;
export const LENS = (n: number): number[] => (vo as unknown as Record<string, { lens: number[] }>)[`s${n}`].lens;
export const TOTAL = (n: number): number => (vo as unknown as Record<string, { total: number }>)[`s${n}`].total;
/** Deep green ground of the film, a lighter and a darker step of it, and the small 'check this' marker. */
export const G = { ground: '#06382E', raise: '#0B4A3D', deep: '#042A23', amber: '#E0A030' };
