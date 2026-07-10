import type { HTMLAttributes } from 'react';

export default function Panel({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-sm border border-ink-line bg-ink-raised ${className}`} {...rest} />;
}
