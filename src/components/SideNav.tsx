import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { sections, type Section } from '../data/sections';

function labelFor(s: Section): string {
  switch (s.kind) {
    case 'title':
    case 'video':
    case 'stages':
    case 'roles':
    case 'idea':
    case 'foley':
    case 'posters':
    case 'discussion':
    case 'closing':
      return s.title;
    case 'reveal':
    case 'chips':
    case 'numberGuess':
      return s.question;
  }
}

export function SideNav() {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    observers.push(obs);
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed top-4 left-4 z-50 md:hidden rounded-full border border-amber/50 bg-ink/80 px-3 py-1.5 text-xs uppercase tracking-widest text-amber"
        aria-label="Toggle scene menu"
      >
        {open ? 'Close' : 'Scenes'}
      </button>

      <nav
        className={clsx(
          'fixed top-0 left-0 z-40 h-full w-64 border-r border-amber/10 bg-ink/95 backdrop-blur',
          'transition-transform duration-300',
          'md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Scenes"
      >
        <div className="flex h-full flex-col">
          <div className="px-6 py-6 border-b border-amber/10">
            <p className="display text-amber text-xl">Film Club</p>
            <p className="text-cream/60 text-xs uppercase tracking-[0.25em] mt-1">Careers in Film</p>
          </div>

          <ol className="flex-1 overflow-y-auto py-4 text-sm">
            {sections.map((s) => {
              const isActive = s.id === activeId;
              const label = labelFor(s);
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className={clsx(
                      'flex items-baseline gap-3 px-6 py-2 transition-colors',
                      isActive
                        ? 'text-amber bg-amber/10 border-l-2 border-amber'
                        : 'text-cream/70 hover:text-cream border-l-2 border-transparent',
                    )}
                  >
                    <span className="display text-xs w-6 shrink-0 opacity-70">
                      {String(s.number).padStart(2, '0')}
                    </span>
                    <span className="line-clamp-2 leading-snug">{label}</span>
                  </a>
                </li>
              );
            })}
          </ol>

          <div className="px-6 py-4 border-t border-amber/10 text-xs text-cream/50">
            Scroll, or click to jump.
          </div>
        </div>
      </nav>
    </>
  );
}
