import React from 'react';
import { Composition, Still } from 'remotion';
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from './audio';
import { SUBTITLE, TITLE } from './theme';
import { Main } from './Main';
import { Thumbnail } from './Thumbnail';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ title: TITLE, subtitle: SUBTITLE }}
    />
    <Still
      id="Thumbnail"
      component={Thumbnail}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ title: TITLE, subtitle: SUBTITLE }}
    />
  </>
);
