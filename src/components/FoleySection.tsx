import { useState } from 'react';
import clsx from 'clsx';
import { Section } from './Section';
import type { FoleyPair } from '../data/sections';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  lead: string;
  pairs: FoleyPair[];
};

export function FoleySection({ id, number, eyebrow, title, lead, pairs }: Props) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const reset = () => setFlipped(new Set());
  const allFlipped = flipped.size === pairs.length;

  return (
    <Section id={id} number={number} eyebrow={eyebrow} className="warm-bg">
      <h2 className="display text-4xl md:text-6xl text-cream mb-6 max-w-4xl">{title}</h2>
      <p className="text-cream/70 max-w-3xl mb-10 text-lg md:text-xl">{lead}</p>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8" style={{ perspective: '1000px' }}>
        {pairs.map((p, i) => {
          const isFlipped = flipped.has(i);
          return (
            <li key={p.object} className="aspect-[3/4]">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={isFlipped}
                className="relative h-full w-full text-left"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className={clsx(
                    'absolute inset-0 transition-transform duration-500 ease-out',
                  )}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-xl border border-amber/20 bg-black/40 flex flex-col items-center justify-center p-4 hover:border-amber/60 hover:bg-black/60 transition-colors"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <span className="text-6xl md:text-7xl mb-4" aria-hidden>
                      {p.emoji}
                    </span>
                    <span className="display text-cream text-xl md:text-2xl text-center leading-tight">
                      {p.object}
                    </span>
                    <span className="mt-3 text-amber/70 text-[10px] uppercase tracking-[0.25em]">
                      Tap to flip
                    </span>
                  </div>

                  <div
                    className="absolute inset-0 rounded-xl border border-coral/40 bg-coral/10 flex flex-col items-center justify-center p-4 text-center"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <span className="display text-coral text-xs tracking-[0.3em] mb-3">
                      Sounds like
                    </span>
                    <span className="text-cream text-lg md:text-xl leading-snug">{p.sound}</span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center gap-3">
        {flipped.size > 0 && (
          <button type="button" className="reveal-btn" onClick={reset}>
            <span aria-hidden>↺</span>
            Reset
          </button>
        )}
        {allFlipped && (
          <p className="text-amber/80 text-sm uppercase tracking-[0.25em]">
            Wild, right?
          </p>
        )}
      </div>
    </Section>
  );
}
