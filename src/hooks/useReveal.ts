import { useEffect, useRef, useState } from 'react';

// Threshold baixo: em cards altos (2-3 telas no mobile), um valor proporcional
// à altura do elemento dispara tarde demais e deixa conteúdo visível esmaecido.
export function useReveal<T extends HTMLElement>(threshold = 0.05) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}
