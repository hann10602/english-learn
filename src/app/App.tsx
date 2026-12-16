import { Navigate, Route, Routes } from 'react-router-dom';
import { TopNav } from '../components/layout/TopNav';
import { ProgressProvider } from '../context/ProgressContext';
import { ThemeProvider } from '../context/ThemeContext';
import { useProgress } from '../context/useProgress';
import { DEFAULT_LESSON_ID, LESSON_MAP } from '../data/grammar';
import { ComingSoonPage } from '../pages/ComingSoonPage';
import { GrammarPage } from '../pages/GrammarPage';

function GrammarIndexRedirect() {
  const { progress } = useProgress();
  const targetId =
    progress.lastVisitedLessonId && LESSON_MAP.has(progress.lastVisitedLessonId)
      ? progress.lastVisitedLessonId
      : DEFAULT_LESSON_ID;

  return <Navigate to={`/grammar/${targetId}`} replace />;
}

export function AppShell() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <TopNav />
          <Routes>
            <Route path="/" element={<Navigate to="/grammar" replace />} />
            <Route path="/grammar" element={<GrammarIndexRedirect />} />
            <Route path="/grammar/:lessonId" element={<GrammarPage />} />
            <Route
              path="/vocabulary"
              element={
                <ComingSoonPage
                  title="Từ vựng"
                  description="Phân hệ Từ vựng (danh sách từ theo chủ đề, flashcard và ôn tập ngắt quãng) đang được phát triển và sẽ ra mắt trong phiên bản tiếp theo."
                />
              }
            />
            <Route
              path="/ielts"
              element={
                <ComingSoonPage
                  title="IELTS"
                  description="Phân hệ Luyện thi IELTS (Listening, Reading, Writing, Speaking và công cụ tính band điểm) đang được phát triển và sẽ ra mắt trong phiên bản tiếp theo."
                />
              }
            />
            <Route path="*" element={<Navigate to={`/grammar/${DEFAULT_LESSON_ID}`} replace />} />
          </Routes>
        </div>
      </ProgressProvider>
    </ThemeProvider>
  );
}
