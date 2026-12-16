import { describe, expect, it } from 'vitest';
import {
  ALL_GROUPS,
  ALL_LESSONS,
  GRAMMAR_CHAPTERS,
  LESSON_MAP,
  TOTAL_LESSONS,
} from '../data/grammar';

describe('Grammar v2 3-level curriculum & exercises data integrity', () => {
  it('contains 6 chapters, 19 topic groups, and 65 small lessons from 1.1.1 to 6.2.2', () => {
    expect(GRAMMAR_CHAPTERS).toHaveLength(6);
    expect(ALL_GROUPS).toHaveLength(19);
    expect(TOTAL_LESSONS).toBe(65);
    expect(ALL_LESSONS).toHaveLength(65);
    expect(ALL_LESSONS[0]?.id).toBe('1.1.1');
    expect(ALL_LESSONS[ALL_LESSONS.length - 1]?.id).toBe('6.2.2');
    expect(LESSON_MAP.size).toBe(65);
  });

  it('has exactly 10 gap-fill questions with non-empty acceptedAnswers for every single lesson', () => {
    const questionIds = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(lesson.exercises, `Lesson ${lesson.id} should have 10 exercises`).toHaveLength(10);
      for (const question of lesson.exercises) {
        expect(questionIds.has(question.id), `Duplicate question id ${question.id}`).toBe(false);
        questionIds.add(question.id);
        expect(question.acceptedAnswers.length).toBeGreaterThan(0);
        for (const ans of question.acceptedAnswers) {
          expect(ans.trim().length, `Empty acceptedAnswer in ${question.id}`).toBeGreaterThan(0);
        }
      }
    }
    expect(questionIds.size).toBe(650);
  });

  it('renders 4.2.1 Reported Speech backshift and time/place shifts as two separate 2-column tables', () => {
    const lesson421 = LESSON_MAP.get('4.2.1');
    expect(lesson421).toBeDefined();
    const tables = lesson421!.blocks.filter((block) => block.type === 'table');
    expect(tables).toHaveLength(2);
    for (const table of tables) {
      if (table.type === 'table') {
        expect(table.headers).toHaveLength(2);
        for (const row of table.rows) {
          expect(row).toHaveLength(2);
        }
      }
    }
  });
});
