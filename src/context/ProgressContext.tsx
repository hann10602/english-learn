import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { PASSING_SCORE } from '../lib/grading';
import { loadProgress, saveProgress } from '../lib/progressStorage';
import type { UserProgress } from '../types/grammar';
import { ProgressContext, type ProgressContextValue } from './useProgress';

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  const recordExerciseScore = useCallback((lessonId: string, score: number): boolean => {
    const passed = score >= PASSING_SCORE;
    setProgress((prev) => {
      const prevBest = prev.bestScores[lessonId] ?? 0;
      const bestScores = {
        ...prev.bestScores,
        [lessonId]: Math.max(prevBest, score),
      };
      const alreadyCompleted = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds =
        passed && !alreadyCompleted
          ? [...prev.completedLessonIds, lessonId]
          : prev.completedLessonIds;

      const next: UserProgress = {
        ...prev,
        bestScores,
        completedLessonIds,
      };
      saveProgress(next);
      return next;
    });
    return passed;
  }, []);

  const toggleBookmarked = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      const bookmarkedLessonIds = exists
        ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessonIds, lessonId];
      const next: UserProgress = { ...prev, bookmarkedLessonIds };
      saveProgress(next);
      return next;
    });
  }, []);

  const setLastVisited = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.lastVisitedLessonId === lessonId) return prev;
      const next: UserProgress = { ...prev, lastVisitedLessonId: lessonId };
      saveProgress(next);
      return next;
    });
  }, []);

  const completedSet = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds],
  );

  const bookmarkedSet = useMemo(
    () => new Set(progress.bookmarkedLessonIds),
    [progress.bookmarkedLessonIds],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      completedSet,
      bookmarkedSet,
      recordExerciseScore,
      toggleBookmarked,
      setLastVisited,
    }),
    [
      progress,
      completedSet,
      bookmarkedSet,
      recordExerciseScore,
      toggleBookmarked,
      setLastVisited,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
