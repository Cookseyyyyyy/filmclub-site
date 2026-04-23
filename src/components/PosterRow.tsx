import { Section } from './Section';

type Item = { src: string; caption: string; credit: string };

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  items: Item[];
};

export function PosterRow({ id, number, eyebrow, title, items }: Props) {
  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-4xl md:text-6xl text-cream mb-12 max-w-4xl">{title}</h2>

      <div
        className={
          items.length === 1
            ? 'grid grid-cols-1 max-w-md gap-8'
            : 'grid grid-cols-1 sm:grid-cols-2 gap-8'
        }
      >
        {items.map((item) => (
          <figure
            key={item.src}
            className="group overflow-hidden rounded-md border border-amber/15 bg-black/40 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="aspect-[2/3] w-full overflow-hidden bg-black">
              <img
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <figcaption className="px-4 py-4">
              <p className="display text-amber text-xl">{item.caption}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/40">
                {item.credit}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
