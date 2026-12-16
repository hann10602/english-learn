import type { GrammarChapter, GrammarLesson, GrammarTopicGroup } from '../../types/grammar';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';
import { chapter5 } from './chapter5';
import { chapter6 } from './chapter6';

export const GRAMMAR_CHAPTERS: GrammarChapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
];

export const ALL_GROUPS: GrammarTopicGroup[] = GRAMMAR_CHAPTERS.flatMap(
  (chapter) => chapter.groups,
);

export const ALL_LESSONS: GrammarLesson[] = ALL_GROUPS.flatMap((group) => group.lessons);

export const LESSON_MAP: ReadonlyMap<string, GrammarLesson> = new Map(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson]),
);

export const GROUP_MAP: ReadonlyMap<string, GrammarTopicGroup> = new Map(
  ALL_GROUPS.map((group) => [group.id, group]),
);

export const CHAPTER_MAP: ReadonlyMap<string, GrammarChapter> = new Map(
  GRAMMAR_CHAPTERS.map((chapter) => [chapter.id, chapter]),
);

export const TOTAL_LESSONS = ALL_LESSONS.length;
export const DEFAULT_LESSON_ID = '1.1.1';
