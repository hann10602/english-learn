import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

const TOKEN_REGEX = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;

export function RichText({ text }: RichTextProps) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return (
            <code
              key={index}
              className="mx-0.5 inline-block rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 font-mono text-[0.875em] font-medium text-indigo-800 dark:border-indigo-700/60 dark:bg-indigo-950/70 dark:text-indigo-200"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
          return (
            <strong key={index} className="font-semibold text-slate-900 dark:text-slate-100">
              <RichText text={part.slice(2, -2)} />
            </strong>
          );
        }

        if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
          return (
            <em key={index} className="italic text-slate-700 dark:text-slate-300">
              {part.slice(1, -1)}
            </em>
          );
        }

        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
