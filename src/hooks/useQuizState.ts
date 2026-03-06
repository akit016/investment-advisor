'use client';

import { useState, useCallback } from 'react';
import { questions } from '@/lib/questions';
import { UserProfile, Recommendation, QuizState } from '@/lib/types';
import { computeUserProfile, generateRecommendations } from '@/lib/scoring';
import { investmentTypes } from '@/lib/investmentTypes';

export function useQuizState() {
  const [state, setState] = useState<QuizState>({
    currentStep: 0,
    answers: {},
    isComplete: false,
  });

  const totalSteps = questions.length;

  const selectAnswer = useCallback((questionId: string, answerId: string) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answerId },
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => {
      const next = prev.currentStep + 1;
      return {
        ...prev,
        currentStep: next,
        isComplete: next >= totalSteps,
      };
    });
  }, [totalSteps]);

  const prevStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1),
    }));
  }, []);

  const reset = useCallback(() => {
    setState({ currentStep: 0, answers: {}, isComplete: false });
  }, []);

  const getResults = useCallback((): {
    profile: UserProfile;
    recommendations: Recommendation[];
  } => {
    const profile = computeUserProfile(state.answers, questions);
    const recommendations = generateRecommendations(profile, investmentTypes);
    return { profile, recommendations };
  }, [state.answers]);

  const encodeAnswers = useCallback((): string => {
    return btoa(encodeURIComponent(JSON.stringify(state.answers)));
  }, [state.answers]);

  return {
    ...state,
    totalSteps,
    currentQuestion: questions[state.currentStep] ?? null,
    selectAnswer,
    nextStep,
    prevStep,
    reset,
    getResults,
    encodeAnswers,
    hasAnsweredCurrent:
      state.answers[questions[state.currentStep]?.id] !== undefined,
  };
}

export function decodeAnswers(encoded: string): Record<string, string> | null {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded)));
  } catch {
    return null;
  }
}
