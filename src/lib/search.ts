import type {
  ContentBlock,
  FilterMode,
  GrammarChapter,
  GrammarLesson,
  GrammarTopicGroup,
  RuleItem,
} from '../types/grammar';

export function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function collectRuleItemsText(items: RuleItem[], parts: string[]): void {
  for (const item of items) {
    if (item.label) parts.push(item.label);
    if (item.formula) parts.push(item.formula);
    parts.push(item.text);
    if (item.subItems) {
      collectRuleItemsText(item.subItems, parts);
    }
  }
}

function collectBlockText(block: ContentBlock, parts: string[]): void {
  switch (block.type) {
    case 'paragraph':
      parts.push(block.text);
      break;
    case 'table':
      if (block.caption) parts.push(block.caption);
      parts.push(...block.headers);
      for (const row of block.rows) {
        parts.push(...row);
      }
      break;
    case 'callout':
      parts.push(block.title, ...block.items);
      break;
    case 'ruleList':
      if (block.title) parts.push(block.title);
      collectRuleItemsText(block.items, parts);
      break;
  }
}

const searchIndexCache = new Map<string, string>();

export function getLessonSearchText(lesson: GrammarLesson, group: GrammarTopicGroup): string {
  const cached = searchIndexCache.get(lesson.id);
  if (cached !== undefined) return cached;

  const parts: string[] = [
    lesson.code,
    lesson.titleVi,
    lesson.titleEn ?? '',
    group.code,
    group.titleVi,
    group.titleEn ?? '',
    ...lesson.keywords,
  ];

  for (const block of lesson.blocks) {
    collectBlockText(block, parts);
  }

  const normalized = normalizeVietnamese(parts.join(' '));
  searchIndexCache.set(lesson.id, normalized);
  return normalized;
}

export interface FilterResult {
  chapters: GrammarChapter[];
  totalMatches: number;
  isFiltering: boolean;
}

export function filterChapters(
  chapters: GrammarChapter[],
  query: string,
  filterMode: FilterMode,
  completedIds: ReadonlySet<string>,
  bookmarkedIds: ReadonlySet<string>,
): FilterResult {
  const normalizedQuery = normalizeVietnamese(query);
  const isFiltering = normalizedQuery.length > 0 || filterMode !== 'all';

  if (!isFiltering) {
    const total = chapters.reduce(
      (sum, ch) => sum + ch.groups.reduce((gSum, g) => gSum + g.lessons.length, 0),
      0,
    );
    return { chapters, totalMatches: total, isFiltering: false };
  }

  const filteredChapters: GrammarChapter[] = [];
  let totalMatches = 0;

  for (const chapter of chapters) {
    const filteredGroups: GrammarTopicGroup[] = [];

    for (const group of chapter.groups) {
      const matchingLessons = group.lessons.filter((lesson) => {
        if (filterMode === 'uncompleted' && completedIds.has(lesson.id)) {
          return false;
        }
        if (filterMode === 'bookmarked' && !bookmarkedIds.has(lesson.id)) {
          return false;
        }
        if (normalizedQuery.length > 0) {
          const haystack = getLessonSearchText(lesson, group);
          return haystack.includes(normalizedQuery);
        }
        return true;
      });

      if (matchingLessons.length > 0) {
        filteredGroups.push({
          ...group,
          lessons: matchingLessons,
        });
        totalMatches += matchingLessons.length;
      }
    }

    if (filteredGroups.length > 0) {
      filteredChapters.push({
        ...chapter,
        groups: filteredGroups,
      });
    }
  }

  return {
    chapters: filteredChapters,
    totalMatches,
    isFiltering: true,
  };
}
