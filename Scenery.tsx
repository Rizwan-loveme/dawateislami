import React from 'react';
import { interpolate, random } from 'remotion';
import { CREAM, GOLD, Palette, crescentPath } from './theme';
import { HEIGHT, WIDTH } from './audio';

export const Backdrop: React.FC<{ palette: Palette; frame: number }> = ({ palette, frame }) => (
  <>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={palette.top} />
        <stop offset="1" stopColor={palette.bottom} />
      </linearGradient>
      <pattern
        id="geo"
        width="180"
        height="180"
        patternUnits="userSpaceOnUse"
        patternTransform={`translate(${frame * 0.35} ${frame * 0.2})`}
      >
        <g fill="none" stroke={GOLD} strokeWidth="2">
          <rect x="50" y="50" width="80" height="80" />
          <rect x="50" y="50" width="80" height="80" transform="rotate(45 90 90)" />
          <circle cx="90" cy="90" r="22" />
          <circle cx="0" cy="0" r="10" />
          <circle cx="180" cy="0" r="10" />
          <circle cx="0" cy="180" r="10" />
          <circle cx="180" cy="180" r="10" />
        </g>
      </pattern>
    </defs>
    <rect width={WIDTH} height={HEIGHT} fill="url(#sky)" />
    <rect width={WIDTH} height={HEIGHT} fill="url(#geo)" opacity={0.07} />
  </>
);

export const Stars: React.FC<{ frame: number; fade: number }> = ({ frame, fade }) => (
  <g opacity={fade}>
    {Array.from({ length: 70 }, (_, i) => {
      const x = random(`sx${i}`) * WIDTH;
      const y = random(`sy${i}`) * 1000;
      const r = 1.5 + random(`sr${i}`) * 3;
      const speed = 0.04 + random(`ss${i}`) * 0.08;
      const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame * speed + random(`sp${i}`) * 6.28));
      const sparkle = i % 9 === 0;
      return sparkle ? (
        <g key={i} transform={`translate(${x} ${y}) scale(${tw})`} fill={CREAM} opacity={tw}>
          <path d="M0,-14 L3,-3 L14,0 L3,3 L0,14 L-3,3 L-14,0 L-3,-3 Z" />
        </g>
      ) : (
        <circle key={i} cx={x} cy={y} r={r} fill={CREAM} opacity={tw * 0.85} />
      );
    })}
  </g>
);

export const Moon: React.FC<{ frame: number; energy: number; fade: number }> = ({ frame, energy, fade }) => {
  const R = 85;
  const y = 250 + Math.sin(frame / 45) * 10;
  return (
    <g transform={`translate(540 ${y})`} opacity={fade}>
      <circle r={R * (1.55 + energy * 0.25)} fill={CREAM} opacity={0.07} />
      <circle r={R * 1.3} fill={CREAM} opacity={0.06} />
      <path d={crescentPath(R, R * 0.82, R * 0.42)} fill={CREAM} />
      <g transform={`translate(${R * 0.5} 0) rotate(${frame * 0.6})`} fill={GOLD}>
        <path d="M0,-16 L4.5,-5 L16,-5 L7,2 L10,14 L0,7 L-10,14 L-7,2 L-16,-5 L-4.5,-5 Z" />
      </g>
    </g>
  );
};

export const Clouds: React.FC<{ frame: number }> = ({ frame }) => (
  <g fill={CREAM} opacity={0.07}>
    {[0, 1, 2].map((i) => {
      const span = WIDTH + 600;
      const x = ((random(`cx${i}`) * span + frame * (0.35 + i * 0.2)) % span) - 300;
      const y = 520 + i * 230 + random(`cy${i}`) * 60;
      const s = 0.9 + i * 0.25;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle cx={0} cy={0} r={34} />
          <circle cx={40} cy={-18} r={46} />
          <circle cx={92} cy={-4} r={36} />
          <rect x={-34} y={0} width={162} height={36} rx={18} />
        </g>
      );
    })}
  </g>
);

export const Sun: React.FC<{ progress: number; color: string }> = ({ progress, color }) => (
  <g opacity={progress}>
    <circle cx={540} cy={1800 - 200 * progress} r={215} fill={color} opacity={0.15} />
    <circle cx={540} cy={1800 - 200 * progress} r={140} fill={color} opacity={0.9} />
  </g>
);

export const Particles: React.FC<{ frame: number; energy: number }> = ({ frame, energy }) => (
  <g fill={GOLD}>
    {Array.from({ length: 40 }, (_, i) => {
      const speed = 0.4 + random(`ps${i}`) * 1.1;
      const span = 1700;
      const y = HEIGHT - 200 - ((random(`py${i}`) * span + frame * speed) % span);
      const x = random(`px${i}`) * WIDTH + Math.sin(frame / 40 + i) * 18;
      const r = 2 + random(`pr${i}`) * 4;
      const o = interpolate(y, [100, 300, HEIGHT - 500, HEIGHT - 200], [0, 0.7, 0.7, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return <circle key={i} cx={x} cy={y} r={r * (1 + energy * 0.5)} opacity={o} />;
    })}
  </g>
);
