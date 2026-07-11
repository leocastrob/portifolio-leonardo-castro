import { useEffect, useState, type ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  eager?: boolean;
  className?: string;
}

export default function Reveal({ children, delay = 0, eager = false, className = '' }: RevealProps) {
  const observed = useReveal<HTMLDivElement>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!eager) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [eager]);

  const visible = eager ? mounted : observed.visible;

  return (
    <div
      ref={eager ? undefined : observed.ref}
      className={`min-w-0 transition-all duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-[0.98] opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
