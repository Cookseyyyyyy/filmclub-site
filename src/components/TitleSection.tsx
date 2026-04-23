import { Section } from './Section';
import { Marquee } from './Marquee';

type Props = {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  tagline?: string;
};

export function TitleSection({ id, number, title, subtitle, tagline }: Props) {
  return (
    <Section id={id} number={number} letterbox>
      <div className="text-center">
        {subtitle && (
          <p className="display text-amber text-sm md:text-base tracking-[0.4em] mb-6 animate-flicker">
            ★ {subtitle} ★
          </p>
        )}
        <h1 className="display text-cream text-7xl md:text-[10rem] leading-[0.9]">{title}</h1>
        {tagline && (
          <p className="mt-8 text-cream/70 text-xl md:text-2xl max-w-2xl mx-auto leading-snug">
            {tagline}
          </p>
        )}
        <p className="mt-12 text-cream/40 text-xs uppercase tracking-[0.4em]">
          Scroll to begin · Click ✦ buttons to reveal
        </p>
      </div>

      <div className="mt-20">
        <Marquee text="Now Showing" />
      </div>
    </Section>
  );
}
