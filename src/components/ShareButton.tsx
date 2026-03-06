'use client';

import { useState } from 'react';
import { Recommendation } from '@/lib/types';

interface ShareButtonProps {
  recommendations: Recommendation[];
}

export default function ShareButton({ recommendations }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const buildShareText = () => {
    return [
      '投資スタイル診断の結果:',
      ...recommendations.map(
        (r, i) =>
          `${i + 1}位: ${r.investmentType.name}（${r.matchPercentage}%）`,
      ),
      '',
      typeof window !== 'undefined' ? window.location.href : '',
    ].join('\n');
  };

  const handleShare = async () => {
    const shareText = buildShareText();

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: '投資スタイル診断の結果',
          text: shareText,
        });
        return;
      } catch {
        // User cancelled or share failed, fall through to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all"
    >
      {copied ? (
        <>
          <svg
            className="w-5 h-5 text-green-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          コピーしました
        </>
      ) : (
        <>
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
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          結果をシェア
        </>
      )}
    </button>
  );
}
