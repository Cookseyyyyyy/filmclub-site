import { Section } from './Section';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  src: string;
  credit: string;
  thanks?: string;
};

const CREDITS: { role: string; name: string }[] = [
  { role: 'Director', name: 'You' },
  { role: 'Writer', name: 'Anyone with an idea' },
  { role: 'Director of Photography', name: 'The eye behind the camera' },
  { role: 'Editor', name: 'The storyteller in the dark room' },
  { role: 'Sound Designer', name: 'The ears of the film' },
  { role: 'Foley Artist', name: 'A pair of jeans, apparently' },
  { role: 'Composer', name: 'The film’s heartbeat' },
  { role: 'Costume Designer', name: 'Even on a wet dress' },
  { role: 'Production Designer', name: 'Builder of worlds' },
  { role: 'Colourist', name: 'Painter of every frame' },
  { role: 'VFX Supervisor', name: 'Maker of the impossible' },
  { role: 'Producer', name: 'The one who keeps the lights on' },
];

export function ClosingSection({ id, number, eyebrow, title, src, credit, thanks }: Props) {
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

      <div className="mt-20 mx-auto max-w-md h-72 overflow-hidden border-y border-amber/15 relative">
        <div className="absolute inset-x-0 will-change-transform animate-creditRoll">
          <p className="display text-amber text-center text-3xl py-6">— Crew —</p>
          <ul className="space-y-4 text-center pb-12">
            {CREDITS.map((c) => (
              <li key={c.role}>
                <p className="display text-cream/60 text-sm tracking-[0.3em]">{c.role}</p>
                <p className="text-cream text-xl">{c.name}</p>
              </li>
            ))}
            <li className="pt-8">
              <p className="display text-amber text-2xl">Fin.</p>
            </li>
          </ul>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {thanks && (
        <p className="text-center mt-12 display text-cream text-3xl tracking-[0.4em]">{thanks}</p>
      )}
    </Section>
  );
}
