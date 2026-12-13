import data from './audioData.json';

export const FPS = 30;
export const WIDTH = 1080; // 9:16 design size. Render with --scale=2 for 4K (2160x3840)
export const HEIGHT = 1920;
export const DURATION_IN_FRAMES: number = data.frames;

export type AudioSample = { bands: number[]; bass: number; energy: number };

/** Pre-computed spectrum (see analyze_audio.py). All values 0..1. */
export const sampleAudio = (frame: number): AudioSample => {
  const i = Math.max(0, Math.min(data.frames - 1, Math.round(frame)));
  return {
    bands: data.bands[i].map((v: number) => v / 100),
    bass: data.bass[i] / 100,
    energy: data.energy[i] / 100,
  };
};

/** Loudest frame in the first ~50s, used for the thumbnail. */
export const THUMBNAIL_FRAME = (() => {
  let best = 300;
  let max = -1;
  for (let i = 300; i < Math.min(1500, data.frames); i++) {
    if (data.energy[i] > max) {
      max = data.energy[i];
      best = i;
    }
  }
  return best;
})();
