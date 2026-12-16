import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GRAMMAR_CHAPTERS, LESSON_MAP } from '../data/grammar';
import { gradeExercise, normalizeAnswer } from '../lib/grading';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  PROGRESS_STORAGE_KEY,
  saveProgress,
} from '../lib/progressStorage';
import { filterChapters, normalizeVietnamese } from '../lib/search';

describe('Vietnamese diacritic-insensitive search (3-level)', () => {
  it('normalizes Vietnamese diacritics and đ/Đ', () => {
    expect(normalizeVietnamese('Câu Bị Động & Lùi Thì')).toBe('cau bi dong & lui thi');
    expect(normalizeVietnamese('Đảo ngữ điều kiện')).toBe('dao ngu dieu kien');
  });

  it('matches accented and unaccented queries and hides empty groups/chapters', () => {
    const empty = new Set<string>();

    const byUnaccented = filterChapters(GRAMMAR_CHAPTERS, 'cau bi dong', 'all', empty, empty);
    expect(byUnaccented.chapters).toHaveLength(1);
    expect(byUnaccented.chapters[0]?.groups[0]?.id).toBe('4.1');

    const byKeyword = filterChapters(GRAMMAR_CHAPTERS, 'unless', 'all', empty, empty);
    expect(
      byKeyword.chapters.some((c) =>
        c.groups.some((g) => g.lessons.some((l) => l.id === '2.1.4')),
      ),
    ).toBe(true);
  });

  it('combines search query and filter chip with AND logic', () => {
    const completed = new Set(['1.1.1', '4.1.1']);
    const bookmarked = new Set(['2.1.4', '4.1.1']);

    const bookmarkedUnless = filterChapters(
      GRAMMAR_CHAPTERS,
      'unless',
      'bookmarked',
      completed,
      bookmarked,
    );
    expect(bookmarkedUnless.totalMatches).toBe(1);
    expect(bookmarkedUnless.chapters[0]?.groups[0]?.lessons[0]?.id).toBe('2.1.4');

    const uncompletedDone = filterChapters(
      GRAMMAR_CHAPTERS,
      'hien tai don',
      'uncompleted',
      completed,
      bookmarked,
    );
    expect(
      uncompletedDone.chapters.some((c) =>
        c.groups.some((g) => g.lessons.some((l) => l.id === '1.1.1')),
      ),
    ).toBe(false);
  });
});

describe('Gap-fill grading logic', () => {
  it('normalizes whitespace and case and accepts equivalent valid forms', () => {
    expect(normalizeAnswer("  Doesn't   Go  ")).toBe("doesn't go");

    const lesson = LESSON_MAP.get('1.1.1')!;
    const answers: Record<string, string> = {};
    for (const question of lesson.exercises) {
      answers[question.id] = `  ${question.acceptedAnswers[0]!.toUpperCase()}  `;
    }
    // Use alternative equivalent answer for q4 ("does not drink")
    answers['1.1.1-q4'] = '  does   not   drink ';
    // Leave q10 blank
    answers['1.1.1-q10'] = '';

    const result = gradeExercise(lesson.exercises, answers);
    expect(result.score).toBe(9);
    expect(result.total).toBe(10);
    expect(result.percentage).toBe(90);
    expect(result.passed).toBe(true);
    expect(result.unansweredCount).toBe(1);
    expect(result.results['1.1.1-q4']).toBe(true);
    expect(result.results['1.1.1-q10']).toBe(false);
  });
});

describe('progressStorage v2', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves and loads valid v2 progress', () => {
    saveProgress({
      version: 2,
      completedLessonIds: ['1.1.1'],
      bestScores: { '1.1.1': 9 },
      bookmarkedLessonIds: ['2.1.4'],
      lastVisitedLessonId: '1.1.2',
    });

    expect(loadProgress()).toEqual({
      version: 2,
      completedLessonIds: ['1.1.1'],
      bestScores: { '1.1.1': 9 },
      bookmarkedLessonIds: ['2.1.4'],
      lastVisitedLessonId: '1.1.2',
    });
  });

  it('falls back gracefully on v1 schema, corrupted JSON, or invalid IDs', () => {
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({ version: 1, completedTopicIds: ['1.1'] }),
    );
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);

    window.localStorage.setItem(PROGRESS_STORAGE_KEY, '{bad-json');
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);

    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 2,
        completedLessonIds: ['1.1.1', '9.9.9'],
        bestScores: { '1.1.1': 8, '9.9.9': 10 },
        bookmarkedLessonIds: ['invalid'],
        lastVisitedLessonId: '9.9.9',
      }),
    );
    expect(loadProgress()).toEqual({
      version: 2,
      completedLessonIds: ['1.1.1'],
      bestScores: { '1.1.1': 8 },
      bookmarkedLessonIds: [],
      lastVisitedLessonId: null,
    });
  });

  it('falls back gracefully when localStorage throws', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);
    spy.mockRestore();
  });
});
