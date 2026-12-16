import type { GapFillQuestion } from '../types/grammar';

export const PASSING_SCORE = 8;

export interface GradingResult {
  results: Record<string, boolean>;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  unansweredCount: number;
}

export function normalizeAnswer(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function gradeExercise(
  questions: GapFillQuestion[],
  userAnswers: Record<string, string>,
): GradingResult {
  const results: Record<string, boolean> = {};
  let score = 0;
  let unansweredCount = 0;

  for (const question of questions) {
    const raw = userAnswers[question.id] ?? '';
    const normalized = normalizeAnswer(raw);

    if (!normalized) {
      unansweredCount += 1;
      results[question.id] = false;
      continue;
    }

    const isCorrect = question.acceptedAnswers.some(
      (accepted) => normalizeAnswer(accepted) === normalized,
    );
    results[question.id] = isCorrect;
    if (isCorrect) {
      score += 1;
    }
  }

  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return {
    results,
    score,
    total,
    percentage,
    passed: score >= PASSING_SCORE,
    unansweredCount,
  };
}
