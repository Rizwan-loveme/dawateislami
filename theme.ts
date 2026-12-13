import { interpolateColors } from 'remotion';
import { DURATION_IN_FRAMES } from './audio';

export const TITLE = 'Dawateislami';
export const SUBTITLE = '';

export const GOLD = '#f2c14e';
export const CREAM = '#fff4d6';
export const LANTERN = '#ffa94d';

// Sky colours drift through five moods over the length of the audio.
const PHASES = [
  { top: '#04171a', bottom: '#0b4a40', back: '#0a3a35', front: '#041a1a' }, // night emerald
  { top: '#06142e', bottom: '#0e4d6b', back: '#0b3a55', front: '#051627' }, // deep blue
  { top: '#0f1b3d', bottom: '#14695f', back: '#0e4a52', front: '#07182a' }, // teal
  { top: '#1a1a40', bottom: '#8a5a3c', back: '#4a3040', front: '#1b1022' }, // dusk
  { top: '#0f3d3a', bottom: '#e0a64a', back: '#2f6b55', front: '#0d2e2a' }, // dawn
];

export type Palette = { top: string; bottom: string; back: string; front: string };

export const getPalette = (frame: number): Palette => {
  const stops = [0, 0.3, 0.55, 0.8, 1].map((p) => p * (DURATION_IN_FRAMES - 1));
  const pick = (k: keyof Palette) =>
    interpolateColors(
      frame,
      stops,
      PHASES.map((p) => p[k]),
    );
  return { top: pick('top'), bottom: pick('bottom'), back: pick('back'), front: pick('front') };
};

/** Crescent as a plain path (no masks): outer circle R, cut-out circle r offset by d along +x. */
export const crescentPath = (R: number, r: number, d: number): string => {
  const x = (d * d + R * R - r * r) / (2 * d);
  const y = Math.sqrt(Math.max(0, R * R - x * x));
  const large = x > d ? 1 : 0;
  return `M${x},${-y} A${R},${R} 0 1 0 ${x},${y} A${r},${r} 0 ${large} 1 ${x},${-y} Z`;
};
