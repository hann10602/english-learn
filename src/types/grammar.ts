export type CalloutVariant = 'note' | 'warning' | 'exception';

export interface RuleItem {
  label?: string;
  formula?: string;
  text: string;
  subItems?: RuleItem[];
}

export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'table';
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'callout';
      variant: CalloutVariant;
      title: string;
      items: string[];
    }
  | {
      type: 'ruleList';
      title?: string;
      ordered?: boolean;
      items: RuleItem[];
    };

export interface GapFillQuestion {
  id: string;
  promptBefore: string;
  promptAfter: string;
  hint?: string;
  acceptedAnswers: string[];
}

export interface GrammarLesson {
  id: string;
  groupId: string;
  chapterId: string;
  code: string;
  titleVi: string;
  titleEn?: string;
  keywords: string[];
  blocks: ContentBlock[];
  exercises: GapFillQuestion[];
}

export interface GrammarTopicGroup {
  id: string;
  chapterId: string;
  code: string;
  titleVi: string;
  titleEn?: string;
  lessons: GrammarLesson[];
}

export interface GrammarChapter {
  id: string;
  order: number;
  titleVi: string;
  descriptionVi: string;
  groups: GrammarTopicGroup[];
}

export type FilterMode = 'all' | 'uncompleted' | 'bookmarked';

export type ThemeMode = 'light' | 'dark';

export interface UserProgress {
  version: 2;
  completedLessonIds: string[];
  bestScores: Record<string, number>;
  bookmarkedLessonIds: string[];
  lastVisitedLessonId: string | null;
}
