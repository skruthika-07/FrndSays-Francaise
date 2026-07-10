import { useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';

interface GlossaryTerm {
  word: string;
  translation: string;
}

interface TranslatableTextProps {
  text: string;
  glossary?: GlossaryTerm[];
}

function escapeForRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function TranslatableText({ text, glossary }: TranslatableTextProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!glossary?.length) {
    return <>{text}</>;
  }

  const entries = glossary
    .slice()
    .sort((a, b) => b.word.length - a.word.length)
    .map((item) => ({ ...item, pattern: new RegExp(`\\b${escapeForRegex(item.word)}\\b`, 'iu') }));

  const parts: Array<string | GlossaryTerm> = [];
  let cursor = 0;

  while (cursor < text.length) {
    let earliestMatch: { index: number; word: string; translation: string } | null = null;
    let matchedLength = 0;

    for (const entry of entries) {
      const match = entry.pattern.exec(text.slice(cursor));
      if (match && (earliestMatch === null || match.index < earliestMatch.index)) {
        earliestMatch = { index: match.index, word: match[0], translation: entry.translation };
        matchedLength = match[0].length;
      }
    }

    if (!earliestMatch) {
      parts.push(text.slice(cursor));
      break;
    }

    if (earliestMatch.index > 0) {
      parts.push(text.slice(cursor, cursor + earliestMatch.index));
    }

    parts.push({ word: earliestMatch.word, translation: earliestMatch.translation });
    cursor += earliestMatch.index + matchedLength;
  }

  return (
    <span className="inline-flex flex-wrap gap-0.5">
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <span key={`text-${index}`}>{part}</span>
        ) : (
          <span
            key={`glossary-${index}`}
            role="button"
            tabIndex={0}
            onClick={(event: MouseEvent<HTMLSpanElement>) => {
              event.stopPropagation();
              setOpenIndex(openIndex === index ? null : index);
            }}
            onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => {
              if (event.key !== 'Enter' && event.key !== ' ') {
                return;
              }
              event.preventDefault();
              event.stopPropagation();
              setOpenIndex(openIndex === index ? null : index);
            }}
            className="group relative inline-flex cursor-pointer items-center underline decoration-dotted decoration-primary/50 underline-offset-2 text-primary transition hover:text-primary-dark"
          >
            {part.word}
            <span className={`absolute left-0 top-full z-10 mt-2 w-max min-w-[10rem] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 shadow-lg transition-all duration-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 ${openIndex === index ? 'block' : 'hidden'} group-hover:block`}>
              {part.translation}
            </span>
          </span>
        ),
      )}
    </span>
  );
}
