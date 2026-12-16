import { createContext, useContext } from 'react';
import type { UserProgress } from '../types/grammar';

export interface ProgressContextValue {
  progress: UserProgress;
  completedSet: ReadonlySet<string>;
  bookmarkedSet: ReadonlySet<string>;
  recordExerciseScore: (lessonId: string, score: number) => boolean;
  toggleBookmarked: (lessonId: string) => void;
  setLastVisited: (lessonId: string) => void;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
