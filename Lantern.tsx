import React from 'react';
import { GOLD, LANTERN } from './theme';

type Props = {
  x: number;
  len: number;
  size: number;
  phase: number;
  freq: number;
  amp: number;
  frame: number;
  fps: number;
  glow: number;
};

export const Lantern: React.FC<Props> = ({ x, len, size: s, phase, freq, amp, frame, fps, glow }) => {
  const angle = amp * Math.sin((frame / fps) * Math.PI * 2 * freq + phase);
  const t = 30; // top offset of body
  const bodyH = s * 1.2;
  const body = [
    [-0.28 * s, t],
    [0.28 * s, t],
    [0.42 * s, t + bodyH / 2],
    [0.28 * s, t + bodyH],
    [-0.28 * s, t + bodyH],
    [-0.42 * s, t + bodyH / 2],
  ]
    .map((p) => p.join(','))
    .join(' ');
  return (
    <g transform={`rotate(${angle} ${x} 0)`}>
      <line x1={x} y1={0} x2={x} y2={len} stroke={GOLD} strokeWidth={3} opacity={0.8} />
      <g transform={`translate(${x} ${len})`}>
        <circle cy={t + bodyH / 2} r={s * 1.05} fill={LANTERN} opacity={0.07 + glow * 0.22} />
        <circle cy={4} r={7} fill="none" stroke={GOLD} strokeWidth={4} />
        <polygon
          points={`${-0.28 * s},${t} ${0.28 * s},${t} ${0.14 * s},${t - 18} ${-0.14 * s},${t - 18}`}
          fill={GOLD}
        />
        <polygon points={body} fill={LANTERN} opacity={0.75 + glow * 0.25} stroke={GOLD} strokeWidth={6} strokeLinejoin="round" />
        <g stroke="#7a3b0a" strokeWidth={3} opacity={0.45}>
          <line x1={-0.14 * s} y1={t} x2={-0.2 * s} y2={t + bodyH} />
          <line x1={0.14 * s} y1={t} x2={0.2 * s} y2={t + bodyH} />
          <line x1={-0.4 * s} y1={t + bodyH / 2} x2={0.4 * s} y2={t + bodyH / 2} />
        </g>
        <polygon
          points={`${-0.28 * s},${t + bodyH} ${0.28 * s},${t + bodyH} ${0.14 * s},${t + bodyH + 18} ${-0.14 * s},${t + bodyH + 18}`}
          fill={GOLD}
        />
        <line x1={0} y1={t + bodyH + 18} x2={0} y2={t + bodyH + 46} stroke={GOLD} strokeWidth={4} />
        <circle cy={t + bodyH + 52} r={7} fill={GOLD} />
      </g>
    </g>
  );
};
