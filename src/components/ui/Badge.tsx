import { motion } from 'framer-motion';

interface BadgeProps {
  children: string;
  variant?: 'default' | 'port';
}

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  const variantClasses =
    variant === 'port'
      ? 'border-port/40 text-port-strong bg-port/10'
      : 'border-ink-line text-paper-muted bg-ink-raised';

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.16 }}
      className={`inline-flex cursor-default items-center rounded-sm border px-2.5 py-1 font-mono text-xs tracking-wide transition-colors ${variantClasses}`}
    >
      {children}
    </motion.span>
  );
}
