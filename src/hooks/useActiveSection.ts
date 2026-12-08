import { useEffect, useState } from 'react';

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const visible = new Map<string, number>();

    const getVisibleHeight = (id: string, fallback: number) => {
      const node = document.getElementById(id);
      if (!node) return fallback;
      const rect = node.getBoundingClientRect();
      if (rect.height === 0) return fallback;
      const bandTop = window.innerHeight * 0.15;
      const bandBottom = window.innerHeight * 0.65;
      return Math.max(0, Math.min(rect.bottom, bandBottom) - Math.max(rect.top, bandTop));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRect.height);
          } else {
            visible.delete(entry.target.id);
          }
        }
        let best = '';
        let bestHeight = -1;
        for (const [id, recordedHeight] of visible) {
          const height = getVisibleHeight(id, recordedHeight);
          if (height > bestHeight) {
            best = id;
            bestHeight = height;
          }
        }
        if (best) setActive(best);
      },
      { threshold: [0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75], rootMargin: '-15% 0px -35% 0px' },
    );

    for (const id of ids) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
