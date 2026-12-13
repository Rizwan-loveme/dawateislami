import React from 'react';
import { Freeze } from 'remotion';
import { THUMBNAIL_FRAME } from './audio';
import { Scene } from './Scene';
import type { MainProps } from './Main';

export const Thumbnail: React.FC<MainProps> = ({ title, subtitle }) => (
  <Freeze frame={THUMBNAIL_FRAME}>
    <Scene title={title} subtitle={subtitle} thumbnail />
  </Freeze>
);
