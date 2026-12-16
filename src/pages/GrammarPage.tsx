import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ALL_LESSONS,
  CHAPTER_MAP,
  DEFAULT_LESSON_ID,
  GROUP_MAP,
  LESSON_MAP,
} from '../data/grammar';
import { useProgress } from '../context/useProgress';
import { GapFillExercise } from '../components/grammar/GapFillExercise';
import { GrammarSidebar } from '../components/grammar/GrammarSidebar';
import { TopicContent } from '../components/grammar/TopicContent';

export function GrammarPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { completedSet, bookmarkedSet, toggleBookmarked, setLastVisited } = useProgress();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const lesson = lessonId ? LESSON_MAP.get(lessonId) : undefined;
  const group = lesson ? GROUP_MAP.get(lesson.groupId) : undefined;
  const chapter = lesson ? CHAPTER_MAP.get(lesson.chapterId) : undefined;

  useEffect(() => {
    if (lesson) {
      setLastVisited(lesson.id);
    }
  }, [lesson, setLastVisited]);

  const handleSelectLesson = (nextId: string) => {
    setMobileDrawerOpen(false);
    navigate(`/grammar/${nextId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!lesson || !group || !chapter) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Không tìm thấy bài học ngữ pháp
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Mã bài học <code className="font-mono text-indigo-700 dark:text-indigo-300">{lessonId}</code>{' '}
            không tồn tại trong hệ thống {ALL_LESSONS.length} bài học.
          </p>
          <Link
            to={`/grammar/${DEFAULT_LESSON_ID}`}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            Quay lại Ngữ pháp
          </Link>
        </div>
      </main>
    );
  }

  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_LESSONS.length - 1
      ? ALL_LESSONS[currentIndex + 1]
      : null;

  const isCompleted = completedSet.has(lesson.id);
  const isBookmarked = bookmarkedSet.has(lesson.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Mobile Sidebar Trigger */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>Danh mục {ALL_LESSONS.length} bài học</span>
        </button>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {completedSet.size} / {ALL_LESSONS.length} đã học
        </span>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileDrawerOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-slate-50 p-4 shadow-xl dark:bg-slate-950">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Mục lục Ngữ pháp
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng mục lục"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <GrammarSidebar
                activeLessonId={lesson.id}
                activeGroupId={lesson.groupId}
                onSelectLesson={handleSelectLesson}
              />
            </div>
          </aside>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:sticky lg:top-20 lg:block lg:h-[calc(100vh-6.5rem)]">
          <GrammarSidebar
            activeLessonId={lesson.id}
            activeGroupId={lesson.groupId}
            onSelectLesson={handleSelectLesson}
          />
        </aside>

        {/* Main Content Reader */}
        <main className="min-w-0">
          <article className="mx-auto max-w-3xl space-y-6">
            {/* Chapter & Topic Group Context Card */}
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 sm:p-5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
                <span>Chương {chapter.order}. {chapter.titleVi}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{group.code} {group.titleVi}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {chapter.descriptionVi}
              </p>
            </div>

            {/* Lesson Header & Bookmark / Earned Status */}
            <header className="space-y-4 border-b border-slate-200 pb-5 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Bài {lesson.code}
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-700/60">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Đã học
                    </span>
                  ) : null}
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                  {lesson.titleVi}
                </h1>
                {lesson.titleEn ? (
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {lesson.titleEn}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleBookmarked(lesson.id)}
                  aria-pressed={isBookmarked}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                    isBookmarked
                      ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100/80 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-950/80'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isBookmarked ? 'Đã lưu bài học' : 'Lưu bài học'}</span>
                </button>
              </div>
            </header>

            {/* Lesson Grammar Content */}
            <TopicContent sections={lesson.blocks} />

            {/* 10-Question Fill-in-the-Gap Exercise */}
            <GapFillExercise key={lesson.id} lessonId={lesson.id} questions={lesson.exercises} />

            {/* Sequential Prev / Next Navigation */}
            <nav
              aria-label="Điều hướng bài học"
              className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800"
            >
              <button
                type="button"
                disabled={!prevLesson}
                onClick={() => prevLesson && handleSelectLesson(prevLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Bài trước{prevLesson ? `: ${prevLesson.code}` : ''}</span>
              </button>

              <button
                type="button"
                disabled={!nextLesson}
                onClick={() => nextLesson && handleSelectLesson(nextLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
              >
                <span>Bài tiếp theo{nextLesson ? `: ${nextLesson.code}` : ''}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>

            {/* Source Attribution Footer */}
            <footer className="border-t border-slate-200/80 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Nguồn tham khảo: <em>Ngữ pháp tiếng Anh</em> — Mai Lan Hương &amp; Hà Thanh Uyên, bản
              2020.
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
}
