import { ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
  title: string;
  description: string;
}

export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700 uppercase dark:border-indigo-700/60 dark:bg-indigo-950/70 dark:text-indigo-200">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Coming soon
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">{title}</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
        <div className="mt-6">
          <Link
            to="/grammar"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Quay lại Ngữ pháp
          </Link>
        </div>
      </div>
    </main>
  );
}
