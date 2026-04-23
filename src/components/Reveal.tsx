import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Props = {
  label?: string;
  hideLabel?: string;
  children: ReactNode;
};

export function Reveal({ label = 'Reveal answer', hideLabel = 'Hide', children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className="reveal-btn" onClick={() => setOpen((v) => !v)}>
        <span aria-hidden>{open ? '×' : '✦'}</span>
        {open ? hideLabel : label}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="pt-8">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
