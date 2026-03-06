'use client';

import { UserProfile, ScoreDimension } from '@/lib/types';

interface RadarChartProps {
  data: UserProfile;
  size?: number;
}

const LABELS: { key: ScoreDimension; label: string }[] = [
  { key: 'riskScore', label: 'リスク許容度' },
  { key: 'timeCommitment', label: '時間投入度' },
  { key: 'knowledgeLevel', label: '知識レベル' },
  { key: 'capitalLevel', label: '資金力' },
  { key: 'patience', label: '忍耐力' },
  { key: 'incomeGoal', label: '収入志向' },
];

function getPoint(
  cx: number,
  cy: number,
  radius: number,
  index: number,
  total: number,
  value: number,
): [number, number] {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = (value / 100) * radius;
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

export default function RadarChart({ data, size = 300 }: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.35;
  const total = LABELS.length;
  const levels = [20, 40, 60, 80, 100];

  const gridLines = levels.map((level) => {
    const points = Array.from({ length: total })
      .map((_, i) => getPoint(cx, cy, radius, i, total, level))
      .map(([x, y]) => `${x},${y}`)
      .join(' ');
    return points;
  });

  const dataPoints = LABELS.map((item, i) =>
    getPoint(cx, cy, radius, i, total, data[item.key]),
  );
  const dataPolygon = dataPoints.map(([x, y]) => `${x},${y}`).join(' ');

  const labelPositions = LABELS.map((_, i) =>
    getPoint(cx, cy, radius + 30, i, total, 100),
  );

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-full max-w-[300px] mx-auto"
      aria-label="投資家プロファイルのレーダーチャート"
    >
      <title>投資家プロファイル</title>
      {/* Grid */}
      {gridLines.map((points, i) => (
        <polygon
          key={i}
          points={points}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={1}
        />
      ))}
      {/* Axis lines */}
      {Array.from({ length: total }).map((_, i) => {
        const [x, y] = getPoint(cx, cy, radius, i, total, 100);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#e2e8f0"
            strokeWidth={1}
          />
        );
      })}
      {/* Data polygon */}
      <polygon
        points={dataPolygon}
        fill="rgba(99, 102, 241, 0.2)"
        stroke="#6366f1"
        strokeWidth={2}
      />
      {/* Data points */}
      {dataPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#6366f1" />
      ))}
      {/* Labels */}
      {labelPositions.map(([x, y], i) => (
        <text
          key={i}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-[10px] fill-slate-600"
        >
          {LABELS[i].label}
        </text>
      ))}
    </svg>
  );
}
