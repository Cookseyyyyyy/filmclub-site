import { useState } from 'react';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';
import { Section } from './Section';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  prompts: string[];
};

export function DiscussionSection({ id, number, eyebrow, title, prompts }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-12 max-w-4xl">{title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {prompts.map((p, i) => {
          const isOpen = openIdx === i;
          return (
            <button
              type="button"
              key={i}
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className={clsx(
                'group text-left rounded-lg p-6 min-h-[14rem] flex flex-col justify-between border transition-all',
                isOpen
                  ? 'bg-amber text-ink border-amber shadow-[0_30px_60px_-20px_rgba(232,200,120,0.45)]'
                  : 'bg-black/40 text-cream border-amber/20 hover:border-amber/60',
              )}
            >
              <span
                className={clsx(
                  'display text-3xl',
                  isOpen ? 'text-ink/70' : 'text-amber/70',
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.span
                    key="open"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-xl md:text-2xl leading-snug"
                  >
                    {p}
                  </motion.span>
                ) : (
                  <motion.span
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="display text-cream/80 text-2xl group-hover:text-cream"
                  >
                    Tap to read
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
