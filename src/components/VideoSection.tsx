import { Section } from './Section';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  src: string;
  credit: string;
};

export function VideoSection({ id, number, eyebrow, title, src, credit }: Props) {
  return (
    <Section id={id} number={number} eyebrow={eyebrow}>
      <h2 className="display text-5xl md:text-7xl text-cream mb-8">{title}</h2>

      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-amber/15 bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <video
          className="h-full w-full"
          src={src}
          controls
          preload="metadata"
          playsInline
        />
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.25em] text-cream/40">{credit}</p>
    </Section>
  );
}
