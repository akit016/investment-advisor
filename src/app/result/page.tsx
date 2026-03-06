'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, Suspense } from 'react';
import Link from 'next/link';
import { decodeAnswers } from '@/hooks/useQuizState';
import { questions } from '@/lib/questions';
import { investmentTypes } from '@/lib/investmentTypes';
import { computeUserProfile, generateRecommendations } from '@/lib/scoring';
import RadarChart from '@/components/RadarChart';
import ResultCard from '@/components/ResultCard';
import ShareButton from '@/components/ShareButton';

function ResultContent() {
  const searchParams = useSearchParams();
  const encoded = searchParams.get('d');

  const result = useMemo(() => {
    if (!encoded) return null;
    const answers = decodeAnswers(encoded);
    if (!answers) return null;

    const profile = computeUserProfile(answers, questions);
    const recommendations = generateRecommendations(profile, investmentTypes);
    return { profile, recommendations };
  }, [encoded]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            診断データが見つかりません
          </h1>
          <p className="text-slate-600 mb-6">
            まずは診断を受けてください。
          </p>
          <Link
            href="/quiz"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
          >
            診断をスタートする
          </Link>
        </div>
      </div>
    );
  }

  const { profile, recommendations } = result;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="container mx-auto px-4 pt-6 pb-2">
        <Link
          href="/"
          className="text-sm text-slate-500 hover:text-slate-700 inline-flex items-center gap-1"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          トップに戻る
        </Link>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            診断結果
          </h1>
          <p className="text-slate-600">
            あなたの投資家プロファイルと、おすすめの投資手法です
          </p>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
          <h2 className="text-lg font-bold text-slate-900 text-center mb-4">
            あなたの投資家プロファイル
          </h2>
          <RadarChart data={profile} />
        </div>

        {/* Recommendations */}
        <div className="space-y-6 mb-10">
          {recommendations.map((rec, i) => (
            <ResultCard key={rec.investmentType.id} recommendation={rec} rank={i} />
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <ShareButton recommendations={recommendations} />
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            もう一度診断する
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/50">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-xs text-slate-400 max-w-2xl mx-auto">
            本サービスは情報提供のみを目的としています。投資助言や特定の金融商品の推奨を行うものではありません。投資判断はご自身の責任で行ってください。
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="text-slate-600">読み込み中...</div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
