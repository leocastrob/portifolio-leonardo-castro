import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useActiveSection } from './useActiveSection';

function TestHarness({ ids }: { ids: string[] }) {
  const active = useActiveSection(ids);
  return (
    <div>
      <output data-testid="active-section">{active}</output>
      {ids.map((id) => (
        <section key={id} id={id} />
      ))}
    </div>
  );
}

describe('useActiveSection with tall mobile/tablet sections', () => {
  const OriginalIO = globalThis.IntersectionObserver;

  afterEach(() => {
    globalThis.IntersectionObserver = OriginalIO;
  });

  it('includes threshold 0 and activates a tall section with low intersectionRatio when it occupies more viewport height', () => {
    let observerCallback: IntersectionObserverCallback | null = null;
    let capturedThreshold: number | number[] | undefined;

    class ControllableIO implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = '';
      readonly thresholds: ReadonlyArray<number> = [];

      constructor(
        cb: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        observerCallback = cb;
        capturedThreshold = options?.threshold;
      }

      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }

    globalThis.IntersectionObserver = ControllableIO;

    render(<TestHarness ids={['home', 'projetos', 'experiencia']} />);

    // Must observe threshold 0 so an 11,000px section inside a 667px viewport can ever trigger
    const thresholdList = Array.isArray(capturedThreshold)
      ? capturedThreshold
      : [capturedThreshold ?? 0];
    expect(thresholdList).toContain(0);

    const homeEl = document.getElementById('home')!;
    const projetosEl = document.getElementById('projetos')!;

    // Simulate mobile scroll into #projetos:
    // #home peeks 80px at top (small height -> higher ratio 0.12),
    // #projetos fills 520px of viewport (tall 11,000px section -> tiny ratio 0.047).
    act(() => {
      observerCallback?.(
        [
          {
            target: homeEl,
            isIntersecting: true,
            intersectionRatio: 0.12,
            intersectionRect: { height: 80 } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
          {
            target: projetosEl,
            isIntersecting: true,
            intersectionRatio: 0.047,
            intersectionRect: { height: 520 } as DOMRectReadOnly,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    expect(screen.getByTestId('active-section')).toHaveTextContent('projetos');
  });
});
