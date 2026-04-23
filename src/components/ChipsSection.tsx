import { useState } from 'react';
import clsx from 'clsx';
import { Section } from './Section';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  question: string;
  chips: string[];
  footer?: string;
};

export function ChipsSection({ id, number, eyebrow, question, chips, footer }: Props) {
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggle = (c: string) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  };

  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-12 max-w-4xl">{question}</h2>

      <div className="flex flex-wrap gap-3 max-w-3xl">
        {chips.map((c) => {
          const on = picked.has(c);
          return (
            <button
              key={c}
              type="button"
              onClick={() => toggle(c)}
              className={clsx(
                'rounded-full px-5 py-2.5 text-base transition-all border',
                on
                  ? 'bg-amber text-ink border-amber shadow-[0_0_20px_rgba(232,200,120,0.35)]'
                  : 'border-cream/25 text-cream/85 hover:border-amber/60 hover:text-cream',
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {footer && (
        <p className="mt-12 text-cream/70 max-w-2xl text-lg italic border-l-2 border-amber/60 pl-5">
          {footer}
        </p>
      )}
    </Section>
  );
}
