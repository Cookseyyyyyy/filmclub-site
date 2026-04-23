import { Section } from './Section';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  ingredients: { label: string; value: string }[];
  reveal: string;
};

export function IdeaSection({ id, number, eyebrow, title, ingredients, reveal }: Props) {
  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-12 max-w-4xl">{title}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mb-12">
        {ingredients.map((i) => (
          <div
            key={i.label}
            className="border border-amber/20 rounded-md px-5 py-6 bg-black/30"
          >
            <p className="text-amber/80 text-xs uppercase tracking-[0.25em]">{i.label}</p>
            <p className="display text-cream text-2xl md:text-3xl mt-2">{i.value}</p>
          </div>
        ))}
      </div>

      <Reveal label="The big question">
        <p className="text-cream text-2xl md:text-3xl max-w-3xl leading-snug">{reveal}</p>
      </Reveal>
    </Section>
  );
}
