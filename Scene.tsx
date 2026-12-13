import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Poppins';
import { DURATION_IN_FRAMES, HEIGHT, WIDTH, sampleAudio } from './audio';
import { CREAM, GOLD, getPalette } from './theme';
import { Backdrop, Clouds, Moon, Particles, Stars, Sun } from './Scenery';
import { Lantern } from './Lantern';
import { Skyline } from './Skyline';
import { Visualizer } from './Visualizer';

const { fontFamily } = loadFont('normal', { weights: ['600', '700'], subsets: ['latin'] });

export type SceneProps = { title: string; subtitle: string; thumbnail?: boolean };

const LANTERNS = [
  { x: 90, len: 340, size: 100, phase: 0, freq: 0.22, amp: 5 },
  { x: 230, len: 190, size: 80, phase: 1.4, freq: 0.27, amp: 6 },
  { x: 850, len: 190, size: 80, phase: 2.6, freq: 0.25, amp: 6 },
  { x: 990, len: 340, size: 100, phase: 3.9, freq: 0.2, amp: 5 },
];

export const Scene: React.FC<SceneProps> = ({ title, subtitle, thumbnail = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = sampleAudio(frame);
  const palette = getPalette(frame);
  const last = DURATION_IN_FRAMES - 1;
  const sunP = interpolate(frame, [last * 0.72, last], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const skyFade = 1 - sunP * 0.8;
  const progress = frame / last;
  const titleSize = thumbnail ? 128 : 100;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.top }}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{ position: 'absolute', inset: 0 }}>
        <Backdrop palette={palette} frame={frame} />
        <Stars frame={frame} fade={skyFade} />
        <Moon frame={frame} energy={a.energy} fade={skyFade} />
        <Clouds frame={frame} />
        <Sun progress={sunP} color={GOLD} />
        <Visualizer cx={540} cy={860} frame={frame} bands={a.bands} bass={a.bass} palette={palette} />
        <Particles frame={frame} energy={a.energy} />
        {LANTERNS.map((l, i) => (
          <Lantern key={i} {...l} frame={frame} fps={fps} glow={a.bass} />
        ))}
        {/* title ornament */}
        <g stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={0.9}>
          <line x1={330} y1={1385} x2={500} y2={1385} />
          <line x1={580} y1={1385} x2={750} y2={1385} />
          <rect x={528} y={1373} width={24} height={24} fill={GOLD} transform="rotate(45 540 1385)" />
        </g>
        <Skyline palette={palette} frame={frame} energy={a.energy} />
        {thumbnail && (
          <g fill="none" stroke={GOLD}>
            <rect x={34} y={34} width={WIDTH - 68} height={HEIGHT - 68} rx={36} strokeWidth={8} />
            <rect x={56} y={56} width={WIDTH - 112} height={HEIGHT - 112} rx={24} strokeWidth={2} opacity={0.6} />
          </g>
        )}
      </svg>

      {/* title */}
      <div
        style={{
          position: 'absolute',
          top: 1190,
          left: 0,
          width: WIDTH,
          textAlign: 'center',
          fontFamily,
          fontWeight: 700,
          fontSize: titleSize,
          lineHeight: 1,
          color: CREAM,
          letterSpacing: 4,
          textShadow: '0 6px 0 rgba(0,0,0,0.28)',
          whiteSpace: 'pre',
        }}
      >
        {[...title].map((ch, i) => {
          const s = thumbnail
            ? 1
            : spring({ frame: frame - 12 - i * 2, fps, config: { damping: 12, stiffness: 140 } });
          const bob = Math.sin(frame / 18 + i * 0.5) * 4;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity: s,
                transform: `translateY(${(1 - s) * 70 + bob}px) scale(${0.5 + 0.5 * s})`,
                color: i === 0 ? GOLD : CREAM,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {subtitle ? (
        <div
          style={{
            position: 'absolute',
            top: 1410,
            width: WIDTH,
            textAlign: 'center',
            fontFamily,
            fontWeight: 600,
            fontSize: 38,
            color: GOLD,
            letterSpacing: 3,
            opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          {subtitle}
        </div>
      ) : null}

      {/* progress bar */}
      {!thumbnail && (
        <div style={{ position: 'absolute', top: 1432, left: 280, width: 520, height: 8, borderRadius: 4, background: 'rgba(255,244,214,0.2)' }}>
          <div style={{ width: `${progress * 100}%`, height: '100%', borderRadius: 4, background: GOLD }} />
          <div style={{ position: 'absolute', top: -5, left: `calc(${progress * 100}% - 9px)`, width: 18, height: 18, borderRadius: 9, background: CREAM }} />
        </div>
      )}
    </AbsoluteFill>
  );
};
