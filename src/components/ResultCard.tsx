'use client';

import { motion } from 'framer-motion';
import { Recommendation } from '@/lib/types';
import RiskIndicator from './RiskIndicator';

const RANK_STYLES = [
  'from-amber-400 to-yellow-500',
  'from-slate-300 to-slate-400',
  'from-orange-300 to-orange-400',
];

const RANK_BG = [
  'border-amber-200 bg-amber-50/30',
  'border-slate-200 bg-white',
  'border-orange-200 bg-orange-50/30',
];

interface ResultCardProps {
  recommendation: Recommendation;
  rank: number;
}

export default function ResultCard({ recommendation, rank }: ResultCardProps) {
  const { investmentType, matchPercentage, explanation, primaryReasons } =
    recommendation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.15, duration: 0.5 }}
      className={`rounded-2xl border-2 p-6 ${RANK_BG[rank] ?? RANK_BG[2]}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br text-white font-bold text-sm ${RANK_STYLES[rank] ?? RANK_STYLES[2]}`}
          >
            {rank + 1}
          </div>
          <div>
            <div className="text-2xl mb-1">{investmentType.icon}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-indigo-600">
            {matchPercentage}
            <span className="text-lg">%</span>
          </div>
          <div className="text-xs text-slate-500">マッチ度</div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-1">
        {investmentType.name}
      </h3>
      <p className="text-xs text-slate-400 mb-3">{investmentType.nameEn}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <RiskIndicator level={investmentType.riskLevel} />
        {investmentType.timeHorizon.map((th) => (
          <span
            key={th}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
          >
            {th}
          </span>
        ))}
      </div>

      <p className="text-sm text-slate-600 mb-4">{explanation}</p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-700 mb-2">
          あなたに合う理由
        </h4>
        <ul className="space-y-1">
          {primaryReasons.map((reason, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <svg
                className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {reason}
            </li>
          ))}
        </ul>
      </div>

      <details className="group">
        <summary className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-700 list-none flex items-center gap-1">
          <svg
            className="w-4 h-4 transition-transform group-open:rotate-90"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          詳しく見る
        </summary>
        <div className="mt-3 pt-3 border-t border-slate-200">
          <p className="text-sm text-slate-600 mb-4">
            {investmentType.description}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h5 className="text-xs font-semibold text-green-700 mb-2">
                メリット
              </h5>
              <ul className="space-y-1">
                {investmentType.pros.map((pro, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-600 flex items-start gap-1"
                  >
                    <span className="text-green-500 mt-0.5">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-red-700 mb-2">
                デメリット
              </h5>
              <ul className="space-y-1">
                {investmentType.cons.map((con, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-600 flex items-start gap-1"
                  >
                    <span className="text-red-500 mt-0.5">-</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </details>
    </motion.div>
  );
}
