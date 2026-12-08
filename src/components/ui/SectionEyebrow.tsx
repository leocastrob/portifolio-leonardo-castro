import { motion } from 'framer-motion';
import { MOTION_EASE } from '../../lib/motion';

interface SectionEyebrowProps {
  index: string;
  label: string;
  heading?: string;
}

export default function SectionEyebrow({ index, label, heading }: SectionEyebrowProps) {
  return (
    <div className={heading ? 'mb-7' : 'mb-4'}>
      <div className="relative flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-signal">
        <span
          className="absolute -left-[30px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-signal bg-ink sm:-left-[62px]"
          aria-hidden="true"
        />
        <span>{index}</span>
        {heading ? (
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">
            {label}
          </span>
        ) : (
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">{label}</h2>
        )}
      </div>

      {heading && (
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="mt-2.5 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl"
        >
          {heading}
        </motion.h2>
      )}
    </div>
  );
}
