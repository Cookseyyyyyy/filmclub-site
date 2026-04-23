import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';
import clsx from 'clsx';
import { sections } from '../data/sections';

const TOTAL = sections.length;

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  letterbox?: boolean;
  children: ReactNode;
  className?: string;
};

export function Section({ id, number, eyebrow, letterbox = true, children, className }: Props) {
  const reduce = useReducedMotion();

  return (
    <section
      id={id}
      data-number={number}
      className={clsx(
        'relative w-full min-h-screen flex items-center',
        letterbox && 'letterbox',
        className,
      )}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 mx-auto w-full max-w-6xl px-8 py-24"
      >
        {eyebrow && (
          <p className="display text-amber/80 text-sm mb-6">
            <span className="accent-bar" />
            {eyebrow}
            <span className="ml-3 text-cream/40 normal-case tracking-normal font-sans text-xs">
              {String(number).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
            </span>
          </p>
        )}
        {children}
      </motion.div>
    </section>
  );
}
