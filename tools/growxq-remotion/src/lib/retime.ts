// When a voice is recorded again after the scenes were built, the pictures follow it: scene time in the new voice <-> the time the scene was designed for.
// Sentence starts and ends are the fixed points; between them time runs evenly. Before the first and after the last it runs 1:1.
type Timing = { total: number; starts: number[]; lens: number[] };
const points = (v: Timing) => [0, ...v.starts.flatMap((s, i) => [s, s + v.lens[i]]), v.total];
const map = (from: number[], to: number[], t: number): number => {
  if (t <= 0) return t;
  for (let i = 1; i < from.length; i++) if (t <= from[i]) { const d = from[i] - from[i - 1]; return d < 1e-6 ? to[i] : to[i - 1] + ((t - from[i - 1]) / d) * (to[i] - to[i - 1]); }
  return to[to.length - 1] + t - from[from.length - 1];
};
export const toDesign = (voice: Timing, design: Timing, t: number) => map(points(voice), points(design), t);
export const toVoice = (voice: Timing, design: Timing, t: number) => map(points(design), points(voice), t);
