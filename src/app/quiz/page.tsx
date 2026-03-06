'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { useQuizState } from '@/hooks/useQuizState';
import ProgressBar from '@/components/ProgressBar';
import QuizStep from '@/components/QuizStep';
import Link from 'next/link';

export default function QuizPage() {
  const router = useRouter();
  const {
    currentStep,
    totalSteps,
    currentQuestion,
    answers,
    selectAnswer,
    nextStep,
    prevStep,
    hasAnsweredCurrent,
    encodeAnswers,
  } = useQuizState();

  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    if (!hasAnsweredCurrent) return;
    if (currentStep === totalSteps - 1) {
      const encoded = encodeAnswers();
      router.push(`/result?d=${encoded}`);
    } else {
      setDirection(1);
      nextStep();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      prevStep();
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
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

      <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-10">
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
        </div>

        <div className="relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            <QuizStep
              key={currentQuestion.id}
              question={currentQuestion}
              selectedAnswerId={answers[currentQuestion.id]}
              onSelect={(answerId) =>
                selectAnswer(currentQuestion.id, answerId)
              }
              direction={direction}
            />
          </AnimatePresence>
        </div>

        <div className="flex justify-between items-center mt-10">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              currentStep === 0
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:bg-white hover:shadow-sm'
            }`}
          >
            <span className="flex items-center gap-1">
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
              戻る
            </span>
          </button>

          <button
            onClick={handleNext}
            disabled={!hasAnsweredCurrent}
            className={`px-8 py-3 rounded-xl font-semibold transition-all ${
              hasAnsweredCurrent
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span className="flex items-center gap-1">
              {currentStep === totalSteps - 1 ? '結果を見る' : '次へ'}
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
