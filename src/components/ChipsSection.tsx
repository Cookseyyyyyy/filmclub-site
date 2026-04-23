import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import { Section } from './Section';
import { skillsToRoles } from '../data/skillsToRoles';
import { roles } from '../data/roles';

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

  const matched = useMemo(() => {
    const ids = new Set<string>();
    picked.forEach((skill) => {
      (skillsToRoles[skill] ?? []).forEach((id) => ids.add(id));
    });
    return roles.filter((r) => ids.has(r.id));
  }, [picked]);

  return (
    <Section id={id} number={number} eyebrow={eyebrow} className="warm-bg">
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
                'rounded-full px-5 py-2.5 text-base md:text-lg transition-all border',
                on
                  ? 'bg-coral text-ink border-coral shadow-[0_0_24px_rgba(255,107,91,0.4)]'
                  : 'border-cream/25 text-cream/85 hover:border-amber/60 hover:text-cream',
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {footer && (
        <p className="mt-10 text-cream/70 max-w-2xl text-lg italic border-l-2 border-amber/60 pl-5">
          {footer}
        </p>
      )}

      <AnimatePresence>
        {matched.length > 0 && (
          <motion.div
            key="matches"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="mt-12"
          >
            <p className="display text-amber text-sm tracking-[0.3em] mb-5">
              <span className="accent-bar" />
              You'd be great at
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <AnimatePresence initial={false}>
                {matched.map((r) => (
                  <motion.li
                    layout
                    key={r.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="rounded-lg border border-coral/30 bg-coral/5 px-5 py-4"
                  >
                    <p className="display text-cream text-xl">{r.name}</p>
                    <p className="text-cream/70 text-sm mt-1 leading-snug">{r.oneLiner}</p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <p className="mt-6 text-cream/50 text-sm">
              Tip — scroll down to "Jobs you've probably never heard of" for the full deck.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
