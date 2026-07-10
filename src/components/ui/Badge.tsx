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
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-xs tracking-wide ${variantClasses}`}
    >
      {children}
    </span>
  );
}
