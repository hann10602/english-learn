import { useState, type FormEvent } from 'react';
import { CheckCircle2, ClipboardCheck, XCircle } from 'lucide-react';
import { useProgress } from '../../context/useProgress';
import { gradeExercise, type GradingResult } from '../../lib/grading';
import type { GapFillQuestion } from '../../types/grammar';

interface GapFillExerciseProps {
  lessonId: string;
  questions: GapFillQuestion[];
}

export function GapFillExercise({ lessonId, questions }: GapFillExerciseProps) {
  const { recordExerciseScore } = useProgress();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grading, setGrading] = useState<GradingResult | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = gradeExercise(questions, answers);
    setGrading(result);
    recordExerciseScore(lessonId, result.score);
  };

  return (
    <section
      aria-labelledby="exercise-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <h2 id="exercise-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Bài tập điền từ (10 câu)
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Đạt từ 8/10 (80%) để hoàn thành bài học
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <ol className="space-y-3.5">
          {questions.map((question, idx) => {
            const hasResult = grading !== null;
            const isCorrect = grading?.results[question.id] ?? false;

            const rowBorder = !hasResult
              ? 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/40'
              : isCorrect
                ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70 dark:bg-emerald-950/35'
                : 'border-rose-300 bg-rose-50/70 dark:border-rose-700/70 dark:bg-rose-950/35';

            const inputBorder = !hasResult
              ? 'border-slate-300 bg-white text-slate-900 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400'
              : isCorrect
                ? 'border-emerald-500 bg-white text-emerald-950 focus:border-emerald-600 focus:ring-emerald-500/20 dark:border-emerald-500 dark:bg-slate-950 dark:text-emerald-100'
                : 'border-rose-500 bg-white text-rose-950 focus:border-rose-600 focus:ring-rose-500/20 dark:border-rose-500 dark:bg-slate-950 dark:text-rose-100';

            return (
              <li
                key={question.id}
                data-testid={`question-${question.id}`}
                className={`rounded-xl border p-3.5 transition-colors ${rowBorder}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <span className="mr-1 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {idx + 1}.
                    </span>
                    {question.promptBefore ? <span>{question.promptBefore}</span> : null}
                    <input
                      type="text"
                      value={answers[question.id] ?? ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [question.id]: e.target.value }))
                      }
                      aria-label={`Câu ${idx + 1}`}
                      autoComplete="off"
                      spellCheck={false}
                      className={`inline-block w-36 rounded-lg border px-2.5 py-1 font-mono text-sm transition-colors focus:ring-2 focus:outline-none sm:w-44 ${inputBorder}`}
                    />
                    {question.hint ? (
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        ({question.hint})
                      </span>
                    ) : null}
                    {question.promptAfter ? <span>{question.promptAfter}</span> : null}
                  </div>

                  {hasResult ? (
                    <span className="mt-1 shrink-0" aria-label={isCorrect ? 'Đúng' : 'Sai'}>
                      {isCorrect ? (
                        <CheckCircle2
                          className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="h-5 w-5 text-rose-600 dark:text-rose-400"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>

        {grading ? (
          <div
            role="status"
            data-testid="exercise-result"
            className={`rounded-xl border p-4 text-sm ${
              grading.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="font-bold">
              Kết quả: {grading.score} / {grading.total} ({grading.percentage}%)
              {grading.unansweredCount > 0 ? (
                <span className="ml-2 font-normal text-xs opacity-90">
                  ({grading.unansweredCount} câu chưa điền)
                </span>
              ) : null}
            </div>
            <p className="mt-1">
              {grading.passed
                ? 'Đạt yêu cầu! Bài học đã được đánh dấu hoàn thành.'
                : 'Cần đạt ít nhất 8/10 (80%) để hoàn thành bài học. Hãy thử lại!'}
            </p>
          </div>
        ) : null}

        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            Nộp bài
          </button>
        </div>
      </form>
    </section>
  );
}
