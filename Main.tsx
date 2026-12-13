import React from 'react';
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from 'remotion';
import audioFile from './dawateislami.m4a';
import { DURATION_IN_FRAMES } from './audio';
import { Scene } from './Scene';

export type MainProps = { title: string; subtitle: string };

export const Main: React.FC<MainProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 24], [1, 0], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [DURATION_IN_FRAMES - 45, DURATION_IN_FRAMES - 1], [0, 1], {
    extrapolateLeft: 'clamp',
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Audio src={audioFile} />
      <Scene title={title} subtitle={subtitle} />
      <AbsoluteFill style={{ backgroundColor: '#000', opacity: Math.max(fadeIn, fadeOut) }} />
    </AbsoluteFill>
  );
};
