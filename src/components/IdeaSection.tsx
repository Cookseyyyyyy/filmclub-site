import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Section } from './Section';
import { Reveal } from './Reveal';
import type { IdeaBank } from '../data/sections';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  banks: IdeaBank[];
  reveal: string;
};

const SHUFFLE_MS = 700;
const TICK_MS = 70;

const pickIndex = (len: number, exclude: number) => {
  if (len <= 1) return 0;
  let n = Math.floor(Math.random() * len);
  if (n === exclude) n = (n + 1) % len;
  return n;
};

export function IdeaSection({ id, number, eyebrow, title, banks, reveal }: Props) {
  const [indices, setIndices] = useState(() => banks.map(() => 0));
  const [spinning, setSpinning] = useState(false);
  const tickRef = useRef<number | null>(null);
  const stopRef = useRef<number | null>(null);

  const stopSpin = () => {
    if (tickRef.current !== null) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
    if (stopRef.current !== null) {
      clearTimeout(stopRef.current);
      stopRef.current = null;
    }
  };

  useEffect(() => () => stopSpin(), []);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    tickRef.current = window.setInterval(() => {
      setIndices((prev) => prev.map((cur, i) => pickIndex(banks[i]!.values.length, cur)));
    }, TICK_MS);
    stopRef.current = window.setTimeout(() => {
      stopSpin();
      setSpinning(false);
    }, SHUFFLE_MS);
  };

  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-12 max-w-4xl">{title}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mb-8">
        {banks.map((bank, i) => {
          const value = bank.values[indices[i] ?? 0];
          return (
            <div
              key={bank.label}
              className="border border-amber/20 rounded-md px-5 py-6 bg-black/30 min-h-[8rem] overflow-hidden"
            >
              <p className="text-amber/80 text-xs uppercase tracking-[0.25em]">{bank.label}</p>
              <motion.p
                key={`${bank.label}-${indices[i]}`}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: spinning ? 0.08 : 0.3, ease: 'easeOut' }}
                className="display text-cream text-2xl md:text-3xl mt-2 leading-tight"
              >
                {value}
              </motion.p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-12">
        <button
          type="button"
          className="reveal-btn"
          onClick={spin}
          disabled={spinning}
          aria-live="polite"
        >
          <span aria-hidden>{spinning ? '⟳' : '🎲'}</span>
          {spinning ? 'Spinning…' : 'Spin a new idea'}
        </button>
        <p className="text-cream/50 text-sm">Press it as many times as you like.</p>
      </div>

      <Reveal label="The big question">
        <p className="text-cream text-2xl md:text-3xl max-w-3xl leading-snug">{reveal}</p>
      </Reveal>
    </Section>
  );
}
