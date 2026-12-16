import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Search,
  X,
} from 'lucide-react';
import { GRAMMAR_CHAPTERS, TOTAL_LESSONS } from '../../data/grammar';
import { useProgress } from '../../context/useProgress';
import { filterChapters } from '../../lib/search';
import type { FilterMode } from '../../types/grammar';

interface GrammarSidebarProps {
  activeLessonId: string;
  activeGroupId: string;
  onSelectLesson: (lessonId: string) => void;
}

const FILTER_OPTIONS: { value: FilterMode; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'uncompleted', label: 'Chưa học' },
  { value: 'bookmarked', label: 'Đã lưu' },
];

export function GrammarSidebar({
  activeLessonId,
  activeGroupId,
  onSelectLesson,
}: GrammarSidebarProps) {
  const { completedSet, bookmarkedSet } = useProgress();
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [groupOverrides, setGroupOverrides] = useState<ReadonlyMap<string, boolean>>(
    () => new Map(),
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const completedCount = completedSet.size;
  const progressPercent = Math.round((completedCount / TOTAL_LESSONS) * 100);

  const { chapters, totalMatches, isFiltering } = useMemo(
    () => filterChapters(GRAMMAR_CHAPTERS, debouncedQuery, filterMode, completedSet, bookmarkedSet),
    [debouncedQuery, filterMode, completedSet, bookmarkedSet],
  );

  const toggleGroup = (groupId: string, currentlyExpanded: boolean) => {
    setGroupOverrides((prev) => {
      const next = new Map(prev);
      next.set(groupId, !currentlyExpanded);
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedQuery('');
    setFilterMode('all');
  };

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Progress Card (No Reset Button) */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
            Tiến độ học tập
          </span>
          <span
            className="text-xs font-semibold text-indigo-700 dark:text-indigo-300"
            data-testid="progress-summary"
          >
            {completedCount} / {TOTAL_LESSONS} ({progressPercent}%)
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={TOTAL_LESSONS}
          aria-label="Tiến độ hoàn thành ngữ pháp"
        >
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Search & Filter */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Tìm bài học, thì, công thức..."
            aria-label="Tìm kiếm bài học ngữ pháp"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
          />
          {searchInput ? (
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setDebouncedQuery('');
              }}
              aria-label="Xóa tìm kiếm"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Bộ lọc bài học">
          {FILTER_OPTIONS.map((option) => {
            const active = filterMode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterMode(option.value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-2xs dark:bg-indigo-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Level Curriculum List: Chapter -> Expandable Topic Group -> Small Lesson */}
      <nav aria-label="Danh mục ngữ pháp" className="flex-1 space-y-4 overflow-y-auto pr-1">
        {totalMatches === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Không tìm thấy bài học phù hợp
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Thử đổi từ khóa khác hoặc đặt lại bộ lọc.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          chapters.map((chapter) => (
            <section key={chapter.id} className="space-y-1.5">
              <h2 className="px-2 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Chương {chapter.order}. {chapter.titleVi}
              </h2>

              <div className="space-y-1">
                {chapter.groups.map((group) => {
                  const isExpanded =
                    isFiltering || (groupOverrides.get(group.id) ?? group.id === activeGroupId);
                  const groupCompletedCount = group.lessons.filter((l) =>
                    completedSet.has(l.id),
                  ).length;
                  const groupTotal = group.lessons.length;
                  const allGroupDone = groupTotal > 0 && groupCompletedCount === groupTotal;

                  return (
                    <div
                      key={group.id}
                      className="rounded-lg border border-transparent bg-white/70 dark:bg-slate-900/60"
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id, isExpanded)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {isExpanded ? (
                          <ChevronDown
                            className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                            aria-hidden="true"
                          />
                        )}
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="mr-1.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            {group.code}
                          </span>{' '}
                          <span>{group.titleVi}</span>
                        </span>{' '}
                        <span className="shrink-0 text-xs font-medium">
                          {allGroupDone ? (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                              aria-label="Hoàn thành nhóm"
                            />
                          ) : (
                            <span className="text-slate-500 dark:text-slate-400">
                              {groupCompletedCount}/{groupTotal}
                            </span>
                          )}
                        </span>
                      </button>

                      {isExpanded ? (
                        <ul className="mt-0.5 space-y-0.5 pb-1 pl-4">
                          {group.lessons.map((lesson) => {
                            const isActive = lesson.id === activeLessonId;
                            const isCompleted = completedSet.has(lesson.id);
                            const isBookmarked = bookmarkedSet.has(lesson.id);

                            return (
                              <li key={lesson.id}>
                                <button
                                  type="button"
                                  onClick={() => onSelectLesson(lesson.id)}
                                  aria-current={isActive ? 'page' : undefined}
                                  className={`group flex w-full items-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-sm ${
                                    isActive
                                      ? 'bg-indigo-50 font-medium text-indigo-900 ring-1 ring-indigo-200 dark:bg-indigo-950/80 dark:text-indigo-100 dark:ring-indigo-700/70'
                                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
                                  }`}
                                >
                                  <span className="mt-0.5 shrink-0">
                                    {isCompleted ? (
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                                        aria-label="Đã học"
                                      />
                                    ) : (
                                      <Circle
                                        className="h-3.5 w-3.5 text-slate-300 group-hover:text-slate-400 dark:text-slate-600 dark:group-hover:text-slate-500"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </span>
                                  <span className="min-w-0 flex-1 leading-snug">
                                    <span className="mr-1.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                                      {lesson.code}
                                    </span>
                                    <span>{lesson.titleVi}</span>
                                  </span>
                                  {isBookmarked ? (
                                    <Bookmark
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500"
                                      aria-label="Đã lưu"
                                    />
                                  ) : null}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </nav>
    </div>
  );
}
