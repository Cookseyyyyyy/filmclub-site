import { motion } from 'framer-motion';
import { Section } from './Section';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  question: string;
  lead?: string;
  answer: string;
  caption?: string;
};

export function NumberGuessSection({
  id,
  number,
  eyebrow,
  question,
  lead,
  answer,
  caption,
}: Props) {
  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-6 max-w-4xl">{question}</h2>
      {lead && <p className="text-cream/70 max-w-2xl mb-10 text-lg">{lead}</p>}

      <Reveal label="Reveal the number">
        <div className="flex flex-col items-start">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 12 }}
            className="display text-amber text-[8rem] md:text-[14rem] leading-none"
          >
            {answer}
          </motion.div>
          {caption && <p className="mt-4 text-cream/80 max-w-2xl text-lg">{caption}</p>}
        </div>
      </Reveal>
    </Section>
  );
}
