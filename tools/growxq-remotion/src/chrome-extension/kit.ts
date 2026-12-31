// Shared by every scene of this film. Times are seconds into the scene's voice.
import vo from '../../public-chrome-extension/vo/vo-timing.json';
export const ST = (n: number): number[] => (vo as unknown as Record<string, { starts: number[] }>)[`s${n}`].starts;
/** soft amber for a warning, soft green for a match */
export const AMBER = { bg: '#fde68a', ink: '#92400e' }, OK = { bg: '#bbf7d0', ink: '#166534' };
