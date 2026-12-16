import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppShell } from '../app/App';
import { LESSON_MAP } from '../data/grammar';
import { THEME_STORAGE_KEY } from '../context/themeContextValue';
import { PROGRESS_STORAGE_KEY } from '../lib/progressStorage';

function renderApp(initialEntries: string[] = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AppShell />
    </MemoryRouter>,
  );
}

describe('AppShell v2 integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('respects OS dark preference by default, toggles theme, and persists to localStorage', async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    const user = userEvent.setup();
    renderApp(['/grammar/1.1.1']);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    const toggleBtn = screen.getByRole('button', { name: 'Chuyển sang chế độ sáng' });
    await user.click(toggleBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    window.matchMedia = originalMatchMedia;
  });

  it('redirects / to /grammar/1.1.1, restores lastVisitedLessonId, and does NOT render removed buttons', () => {
    renderApp(['/']);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hiện tại đơn');
    expect(screen.queryByRole('button', { name: /Đặt lại tiến độ/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Đánh dấu đã học/i })).not.toBeInTheDocument();
    cleanup();

    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 2,
        completedLessonIds: [],
        bestScores: {},
        bookmarkedLessonIds: [],
        lastVisitedLessonId: '4.2.1',
      }),
    );

    renderApp(['/grammar']);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Quy tắc lùi thì & Đổi từ chỉ thời gian, nơi chốn',
    );
  });

  it('supports 3-level sidebar expand/collapse and sequential Prev/Next navigation', async () => {
    const user = userEvent.setup();
    renderApp(['/grammar/1.1.1']);

    const groupBtn = screen.getByRole('button', { name: /1\.1\s+13 Thì trong Tiếng Anh/i });
    expect(groupBtn).toHaveAttribute('aria-expanded', 'true');
    await user.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-expanded', 'true');

    const prevBtn = screen.getByRole('button', { name: /Bài trước/i });
    const nextBtn = screen.getByRole('button', { name: /Bài tiếp theo/i });
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();

    await user.click(nextBtn);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hiện tại tiếp diễn');
    cleanup();

    renderApp(['/grammar/6.2.2']);
    expect(screen.getByRole('button', { name: /Bài tiếp theo/i })).toBeDisabled();
  });

  it('grades 10-question exercise: <80% does not complete, >=80% auto-completes, never reveals answers, and preserves completion on retry', async () => {
    const user = userEvent.setup();
    renderApp(['/grammar/1.1.1']);

    const lesson = LESSON_MAP.get('1.1.1')!;
    const exerciseSection = screen.getByRole('region', { name: 'Bài tập điền từ (10 câu)' });

    // Submit empty (< 80%)
    await user.click(within(exerciseSection).getByRole('button', { name: 'Nộp bài' }));
    expect(screen.getByTestId('exercise-result')).toHaveTextContent('0 / 10 (0%)');
    expect(screen.getByTestId('exercise-result')).toHaveTextContent('Cần đạt ít nhất 8/10');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('0 / 65 (0%)');

    // Fill 8 correct answers and 2 wrong answers
    for (let i = 0; i < 8; i++) {
      const input = within(exerciseSection).getByLabelText(`Câu ${i + 1}`);
      await user.clear(input);
      await user.type(input, lesson.exercises[i]!.acceptedAnswers[0]!);
    }
    const q9Input = within(exerciseSection).getByLabelText('Câu 9');
    await user.clear(q9Input);
    await user.type(q9Input, 'wrong_answer_9');

    await user.click(within(exerciseSection).getByRole('button', { name: 'Nộp bài' }));
    expect(screen.getByTestId('exercise-result')).toHaveTextContent('8 / 10 (80%)');
    expect(screen.getByTestId('exercise-result')).toHaveTextContent('Đạt yêu cầu!');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('1 / 65 (2%)');

    // Verify correct answer for q9 ("studies") is NEVER revealed in the exercise DOM
    expect(exerciseSection).not.toHaveTextContent('studies');

    // Retry with < 80% — Completed status must be preserved
    const q1Input = within(exerciseSection).getByLabelText('Câu 1');
    await user.clear(q1Input);
    await user.type(q1Input, 'wrong_answer_1');
    await user.click(within(exerciseSection).getByRole('button', { name: 'Nộp bài' }));
    expect(screen.getByTestId('exercise-result')).toHaveTextContent('7 / 10 (70%)');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('1 / 65 (2%)');
  });

  it('switches to Coming soon tabs, handles invalid routes, and filters via search', async () => {
    const user = userEvent.setup();
    renderApp(['/grammar/9.9.9']);
    expect(screen.getByText('Không tìm thấy bài học ngữ pháp')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Quay lại Ngữ pháp' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hiện tại đơn');

    await user.click(screen.getByRole('link', { name: 'Từ vựng' }));
    expect(screen.getByText('Coming soon')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Quay lại Ngữ pháp' }));
    const searchInput = screen.getByLabelText('Tìm kiếm bài học ngữ pháp');
    await user.type(searchInput, 'khongTonTai999');

    await act(async () => {
      await new Promise((r) => setTimeout(r, 160));
    });

    await waitFor(() => {
      expect(screen.getByText('Không tìm thấy bài học phù hợp')).toBeInTheDocument();
    });
  });
});
