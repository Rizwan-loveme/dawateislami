import React from 'react';
import { CREAM, GOLD, Palette, crescentPath } from './theme';

type Props = {
  cx: number;
  cy: number;
  frame: number;
  bands: number[];
  bass: number;
  palette: Palette;
};

const BASE_R = 250;

export const Visualizer: React.FC<Props> = ({ cx, cy, frame, bands, bass, palette }) => {
  const n = bands.length;
  const bars = n * 2;
  const pulse = 1 + bass * 0.06;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {/* slow decorative rings */}
      <g transform={`rotate(${frame * 0.12})`} fill="none" stroke={GOLD} opacity={0.18}>
        <circle r={BASE_R + 215} strokeWidth={3} strokeDasharray="4 22" strokeLinecap="round" />
        <circle r={BASE_R + 245} strokeWidth={2} strokeDasharray="60 30" />
      </g>
      {/* spectrum bars (mirrored so it is symmetric) */}
      <g transform={`rotate(${-90 + frame * 0.15})`}>
        {Array.from({ length: bars }, (_, i) => {
          const b = i < n ? i : bars - 1 - i;
          const v = bands[b];
          const a = (i / bars) * Math.PI * 2;
          const len = 16 + v * 150;
          const r0 = BASE_R * pulse;
          return (
            <line
              key={i}
              x1={Math.cos(a) * r0}
              y1={Math.sin(a) * r0}
              x2={Math.cos(a) * (r0 + len)}
              y2={Math.sin(a) * (r0 + len)}
              stroke={i % 2 ? CREAM : GOLD}
              strokeWidth={9}
              strokeLinecap="round"
              opacity={0.55 + v * 0.45}
            />
          );
        })}
      </g>
      {/* inner disc */}
      <circle r={BASE_R - 18} fill="none" stroke={GOLD} strokeWidth={5} opacity={0.9} />
      <circle r={BASE_R - 30} fill={palette.front} opacity={0.88} />
      <circle r={BASE_R - 48} fill="none" stroke={CREAM} strokeWidth={2} strokeDasharray="2 14" strokeLinecap="round" opacity={0.6} />
      {/* eight-point star, counter-rotating */}
      <g transform={`rotate(${-frame * 0.4}) scale(${pulse})`} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.85}>
        <rect x={-105} y={-105} width={210} height={210} />
        <rect x={-105} y={-105} width={210} height={210} transform="rotate(45)" />
      </g>
      {/* crescent + star emblem */}
      <g transform={`scale(${1 + bass * 0.1})`}>
        <path d={crescentPath(56, 46, 26)} fill={CREAM} />
        <g transform={`translate(22 0) rotate(${frame * 0.8})`} fill={GOLD}>
          <path d="M0,-18 L5,-6 L18,-6 L8,2 L12,16 L0,8 L-12,16 L-8,2 L-18,-6 L-5,-6 Z" />
        </g>
      </g>
    </g>
  );
};
