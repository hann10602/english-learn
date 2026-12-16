import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import type { CalloutVariant, ContentBlock, RuleItem } from '../../types/grammar';
import { RichText } from '../shared/RichText';

const CALLOUT_STYLES: Record<
  CalloutVariant,
  { container: string; title: string; Icon: typeof Info }
> = {
  note: {
    container:
      'border-sky-200 bg-sky-50/70 text-sky-950 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-100',
    title: 'text-sky-900 dark:text-sky-200',
    Icon: Info,
  },
  warning: {
    container:
      'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100',
    title: 'text-amber-900 dark:text-amber-200',
    Icon: AlertTriangle,
  },
  exception: {
    container:
      'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-100',
    title: 'text-rose-900 dark:text-rose-200',
    Icon: ShieldAlert,
  },
};

function RuleItemNode({ item }: { item: RuleItem }) {
  return (
    <li className="leading-relaxed text-slate-700 dark:text-slate-300">
      <div className="space-y-1.5">
        <div>
          {item.label ? (
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              <RichText text={item.label} />
              {item.text || item.formula ? ': ' : ''}
            </span>
          ) : null}
          {item.text ? <RichText text={item.text} /> : null}
        </div>
        {item.formula ? (
          <div className="flex flex-wrap gap-1.5">
            {item.formula.split(' | ').map((f, idx) => (
              <code
                key={idx}
                className="inline-block rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono text-xs font-medium text-indigo-900 sm:text-sm dark:border-indigo-700/60 dark:bg-indigo-950/70 dark:text-indigo-200"
              >
                {f}
              </code>
            ))}
          </div>
        ) : null}
      </div>
      {item.subItems && item.subItems.length > 0 ? (
        <ul className="mt-2.5 list-disc space-y-2 border-l-2 border-slate-200 pl-5 dark:border-slate-700">
          {item.subItems.map((sub, idx) => (
            <RuleItemNode key={idx} item={sub} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function TopicContent({ sections }: { sections: ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {sections.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="leading-relaxed text-slate-700 dark:text-slate-300">
                <RichText text={block.text} />
              </p>
            );

          case 'table':
            return (
              <div key={index} className="space-y-2">
                {block.caption ? (
                  <h3 className="text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-200">
                    {block.caption}
                  </h3>
                ) : null}
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                    <thead className="bg-slate-50/90 text-xs font-semibold tracking-wide text-slate-700 uppercase dark:bg-slate-800/80 dark:text-slate-200">
                      <tr>
                        {block.headers.map((header, hIdx) => (
                          <th key={hIdx} scope="col" className="px-4 py-3 whitespace-nowrap">
                            <RichText text={header} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
                      {block.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="align-top transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300 ${
                                cIdx === 0
                                  ? 'min-w-[150px] font-medium text-slate-900 dark:text-slate-100'
                                  : 'min-w-[180px]'
                              }`}
                            >
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'callout': {
            const style = CALLOUT_STYLES[block.variant];
            const Icon = style.Icon;
            return (
              <aside key={index} className={`rounded-xl border p-4 sm:p-5 ${style.container}`}>
                <div className={`mb-2 flex items-center gap-2 font-semibold ${style.title}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3>{block.title}</h3>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </aside>
            );
          }

          case 'ruleList': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <section key={index} className="space-y-3">
                {block.title ? (
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {block.title}
                  </h3>
                ) : null}
                <ListTag
                  className={`space-y-3 pl-5 ${block.ordered ? 'list-decimal' : 'list-disc'}`}
                >
                  {block.items.map((item, iIdx) => (
                    <RuleItemNode key={iIdx} item={item} />
                  ))}
                </ListTag>
              </section>
            );
          }
        }
      })}
    </div>
  );
}
