import { LESSON_MAP } from '../data/grammar';
import type { UserProgress } from '../types/grammar';

export const PROGRESS_STORAGE_KEY = 'english_app_progress_v2';

export const DEFAULT_PROGRESS: UserProgress = {
  version: 2,
  completedLessonIds: [],
  bestScores: {},
  bookmarkedLessonIds: [],
  lastVisitedLessonId: null,
};

function sanitizeLessonIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<string>();
  for (const item of value) {
    if (typeof item === 'string' && LESSON_MAP.has(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique);
}

function sanitizeBestScores(value: unknown): Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return {};
  }
  const scores: Record<string, number> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (LESSON_MAP.has(key) && typeof val === 'number' && Number.isFinite(val) && val >= 0) {
      scores[key] = Math.min(10, Math.floor(val));
    }
  }
  return scores;
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { ...DEFAULT_PROGRESS };
    }

    const record = parsed as Record<string, unknown>;
    if (record.version !== 2) {
      return { ...DEFAULT_PROGRESS };
    }

    const lastVisited =
      typeof record.lastVisitedLessonId === 'string' && LESSON_MAP.has(record.lastVisitedLessonId)
        ? record.lastVisitedLessonId
        : null;

    return {
      version: 2,
      completedLessonIds: sanitizeLessonIds(record.completedLessonIds),
      bestScores: sanitizeBestScores(record.bestScores),
      bookmarkedLessonIds: sanitizeLessonIds(record.bookmarkedLessonIds),
      lastVisitedLessonId: lastVisited,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Graceful no-op when localStorage is unavailable or quota is exceeded
  }
}
