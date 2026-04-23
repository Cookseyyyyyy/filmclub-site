import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Section } from './Section';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  lead: string;
  sounds: string[];
};

export function FoleySection({ id, number, eyebrow, title, lead, sounds }: Props) {
  const [shown, setShown] = useState(0);

  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-6 max-w-4xl">{title}</h2>
      <p className="text-cream/70 max-w-2xl mb-10 text-lg">{lead}</p>

      <ul className="space-y-3 max-w-2xl mb-10 min-h-[16rem]">
        <AnimatePresence>
          {sounds.slice(0, shown).map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex items-baseline gap-5 border-b border-amber/15 pb-3"
            >
              <span className="display text-amber text-xl w-10 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-cream text-xl md:text-2xl">{s}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="flex gap-3">
        {shown < sounds.length ? (
          <button
            type="button"
            className="reveal-btn"
            onClick={() => setShown((n) => Math.min(n + 1, sounds.length))}
          >
            <span aria-hidden>✦</span>
            {shown === 0 ? 'Reveal first sound' : 'Reveal next'}
          </button>
        ) : (
          <button
            type="button"
            className="reveal-btn"
            onClick={() => setShown(0)}
          >
            <span aria-hidden>↺</span>
            Reset
          </button>
        )}
      </div>
    </Section>
  );
}
