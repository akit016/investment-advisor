'use client';

import { RiskLevel } from '@/lib/types';

const STYLES: Record<RiskLevel, string> = {
  '低': 'bg-green-100 text-green-800',
  '中': 'bg-yellow-100 text-yellow-800',
  '高': 'bg-orange-100 text-orange-800',
  '非常に高い': 'bg-red-100 text-red-800',
};

interface RiskIndicatorProps {
  level: RiskLevel;
}

export default function RiskIndicator({ level }: RiskIndicatorProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STYLES[level]}`}
    >
      リスク: {level}
    </span>
  );
}
