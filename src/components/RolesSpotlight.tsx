import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import { Section } from './Section';
import { roles, type RoleStageId } from '../data/roles';
import { stages } from '../data/stages';

type Props = {
  id: string;
  number: number;
  eyebrow?: string;
  title: string;
  lead: string;
};

const stageStyle: Record<
  RoleStageId,
  { stripe: string; chip: string; chipText: string; label: string }
> = {
  rd: { stripe: 'bg-teal', chip: 'bg-teal/15', chipText: 'text-teal', label: 'R&D' },
  pre: { stripe: 'bg-amber', chip: 'bg-amber/15', chipText: 'text-amber', label: 'Pre-prod' },
  prod: { stripe: 'bg-coral', chip: 'bg-coral/15', chipText: 'text-coral', label: 'Production' },
  post: { stripe: 'bg-cream', chip: 'bg-cream/10', chipText: 'text-cream', label: 'Post-prod' },
  dist: { stripe: 'bg-teal/70', chip: 'bg-teal/10', chipText: 'text-teal/90', label: 'Distribution' },
};

const stageTitle = (id: RoleStageId) =>
  stages.find((s) => s.id === id)?.title ?? id;

export function RolesSpotlight({ id, number, eyebrow, title, lead }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section id={id} number={number} eyebrow={eyebrow} className="warm-bg">
      <h2 className="display text-5xl md:text-7xl text-cream mb-6">{title}</h2>
      <p className="text-cream/70 max-w-2xl mb-12 text-lg md:text-xl">{lead}</p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((r) => {
          const isOpen = openId === r.id;
          const style = stageStyle[r.stage];
          return (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : r.id)}
                aria-expanded={isOpen}
                className={clsx(
                  'group relative w-full text-left overflow-hidden rounded-lg border bg-black/40 transition-all',
                  'border-amber/15 hover:border-amber/50',
                  isOpen && 'border-amber/70 bg-black/60',
                )}
              >
                <span className={clsx('absolute inset-x-0 top-0 h-1', style.stripe)} aria-hidden />

                <div className="px-5 pt-6 pb-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className={clsx('text-xs uppercase tracking-[0.2em] px-2 py-0.5 rounded', style.chip, style.chipText)}>
                      {style.label}
                    </span>
                    <span
                      className={clsx(
                        'display text-amber text-2xl transition-transform shrink-0',
                        isOpen ? 'rotate-45' : 'rotate-0',
                      )}
                      aria-hidden
                    >
                      +
                    </span>
                  </div>

                  <h3 className="display text-2xl md:text-3xl text-cream leading-tight">
                    {r.name}
                  </h3>
                  <p className="text-cream/70 mt-2 text-sm md:text-base leading-snug">
                    {r.oneLiner}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="ff"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-5 border-t border-amber/15">
                          <p className="text-amber/80 text-[10px] uppercase tracking-[0.25em] mb-2">
                            Fun fact
                          </p>
                          <p className="text-cream text-base md:text-lg leading-snug">
                            {r.funFact}
                          </p>
                          <p className="mt-4 text-cream/50 text-xs uppercase tracking-[0.2em]">
                            Works during · {stageTitle(r.stage)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
