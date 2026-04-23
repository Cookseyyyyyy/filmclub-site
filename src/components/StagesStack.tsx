import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import { Section } from './Section';
import { stages } from '../data/stages';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  lead: string;
};

export function StagesStack({ id, number, eyebrow, title, lead }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-5xl md:text-7xl text-cream mb-6">{title}</h2>
      <p className="text-cream/70 max-w-2xl mb-12 text-lg md:text-xl">{lead}</p>

      <ol className="space-y-3">
        {stages.map((s) => {
          const isOpen = openId === s.id;
          return (
            <li
              key={s.id}
              className={clsx(
                'border border-amber/15 rounded-md overflow-hidden transition-colors',
                isOpen ? 'bg-amber/5' : 'bg-black/30 hover:bg-black/50',
              )}
            >
              <button
                type="button"
                className="flex w-full items-center gap-6 px-6 py-5 text-left"
                onClick={() => setOpenId(isOpen ? null : s.id)}
                aria-expanded={isOpen}
              >
                <span className="display text-amber/70 text-3xl w-10 shrink-0">
                  {String(s.number).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <span className="display block text-2xl md:text-3xl text-cream">{s.title}</span>
                  <span className="block text-sm text-cream/60 mt-1">{s.blurb}</span>
                </span>
                <span
                  className={clsx(
                    'display text-amber text-2xl transition-transform',
                    isOpen ? 'rotate-45' : 'rotate-0',
                  )}
                  aria-hidden
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="jobs"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 px-6 pb-6 pl-20">
                      {s.jobs.map((j) => (
                        <li
                          key={j}
                          className="text-cream/85 text-sm border-l border-amber/40 pl-3"
                        >
                          {j}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
