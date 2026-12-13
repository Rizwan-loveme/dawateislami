import React from 'react';
import { random } from 'remotion';
import { GOLD, Palette } from './theme';
import { HEIGHT, WIDTH } from './audio';

const dome = (cx: number, baseY: number, r: number) =>
  `M${cx - r},${baseY} A${r},${r} 0 0 1 ${cx + r},${baseY} Z`;

const archWindow = (x: number, y: number, w: number, h: number) =>
  `M${x},${y + h} L${x},${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} L${x + w},${y + h} Z`;

const Minaret: React.FC<{ x: number; top: number; fill: string; glow: number }> = ({ x, top, fill, glow }) => (
  <g>
    <rect x={x - 24} y={HEIGHT - 140} width={48} height={140} fill={fill} />
    <rect x={x - 17} y={top + 70} width={34} height={HEIGHT - top - 70} fill={fill} />
    <rect x={x - 30} y={top + 150} width={60} height={14} rx={4} fill={fill} />
    <rect x={x - 24} y={top + 66} width={48} height={10} rx={4} fill={fill} />
    <polygon points={`${x - 20},${top + 66} ${x + 20},${top + 66} ${x},${top}`} fill={fill} />
    <circle cx={x} cy={top - 8} r={5} fill={GOLD} />
    <rect x={x - 3} y={top + 190} width={6} height={30} rx={3} fill={GOLD} opacity={0.35 + glow * 0.5} />
    <rect x={x - 3} y={top + 250} width={6} height={30} rx={3} fill={GOLD} opacity={0.35 + glow * 0.5} />
  </g>
);

export const Skyline: React.FC<{ palette: Palette; frame: number; energy: number }> = ({
  palette,
  frame,
  energy,
}) => {
  const back = Array.from({ length: 14 }, (_, i) => ({
    x: i * 80 - 10,
    w: 72 + random(`bw${i}`) * 20,
    h: 90 + random(`bh${i}`) * 150,
    dome: random(`bd${i}`) > 0.45,
  }));
  const glow = (i: number) => 0.5 + 0.5 * Math.sin(frame * 0.05 + i * 1.7) * 0.6 + energy * 0.3;
  const f = palette.front;
  return (
    <g>
      {/* distant buildings */}
      <g fill={palette.back}>
        {back.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={HEIGHT - b.h - 60} width={b.w} height={b.h + 60} />
            {b.dome && <path d={dome(b.x + b.w / 2, HEIGHT - b.h - 60, b.w / 2.2)} />}
          </g>
        ))}
      </g>
      {/* outer minarets */}
      <Minaret x={70} top={1640} fill={palette.back} glow={glow(1)} />
      <Minaret x={1010} top={1640} fill={palette.back} glow={glow(2)} />
      {/* main mosque */}
      <Minaret x={190} top={1480} fill={f} glow={glow(3)} />
      <Minaret x={890} top={1480} fill={f} glow={glow(4)} />
      <g fill={f}>
        <rect x={250} y={1760} width={100} height={HEIGHT - 1760} />
        <rect x={730} y={1760} width={100} height={HEIGHT - 1760} />
        <path d={dome(300, 1760, 48)} />
        <path d={dome(780, 1760, 48)} />
        <rect x={330} y={1690} width={420} height={HEIGHT - 1690} />
        <path d={dome(540, 1690, 150)} />
        <rect x={536} y={1500} width={8} height={44} />
      </g>
      <circle cx={540} cy={1494} r={9} fill={GOLD} />
      <path d={dome(540, 1690, 150)} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.35} />
      {/* windows + door */}
      <g fill={GOLD}>
        {[385, 450, 590, 655].map((x, i) => (
          <path key={x} d={archWindow(x, 1730, 40, 90)} opacity={0.45 + glow(i + 5) * 0.5} />
        ))}
        <path d={archWindow(512, 1780, 56, 140)} opacity={0.55 + energy * 0.4} />
        <path d={archWindow(280, 1800, 40, 80)} opacity={0.4 + glow(9) * 0.5} />
        <path d={archWindow(760, 1800, 40, 80)} opacity={0.4 + glow(10) * 0.5} />
      </g>
      <rect x={0} y={1880} width={WIDTH} height={40} fill={f} />
    </g>
  );
};
