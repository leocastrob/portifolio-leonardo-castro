import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_EASE } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  eager?: boolean;
  className?: string;
}

export default function Reveal({ children, delay = 0, eager = false, className = '' }: RevealProps) {
  const delaySec = delay / 1000;

  if (eager) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: delaySec, ease: MOTION_EASE }}
        className={`min-w-0 ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay: delaySec, ease: MOTION_EASE }}
      className={`min-w-0 ${className}`}
    >
      {children}
    </motion.div>
  );
}
