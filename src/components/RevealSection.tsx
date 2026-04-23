import { Section } from './Section';
import { Reveal } from './Reveal';
import type { Reveal as RevealItem } from '../data/sections';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  question: string;
  lead?: string;
  reveals: RevealItem[];
  revealLabel?: string;
};

export function RevealSection({ id, number, eyebrow, question, lead, reveals, revealLabel }: Props) {
  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-6 max-w-4xl">{question}</h2>
      {lead && <p className="text-cream/70 max-w-2xl mb-10 text-lg md:text-xl">{lead}</p>}

      <Reveal label={revealLabel ?? 'Reveal'}>
        <ol className="space-y-3 max-w-2xl">
          {reveals.map((r, i) => (
            <li
              key={i}
              className="flex items-baseline gap-5 border-b border-amber/15 pb-3"
            >
              {r.label && (
                <span className="display text-amber text-xl w-10 shrink-0">{r.label}</span>
              )}
              <span className="text-cream text-lg md:text-xl">{r.value}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
