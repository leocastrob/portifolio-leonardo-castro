import { render, screen } from '@testing-library/react';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import Experience from './Experience';

describe('Experience mobile and tablet responsiveness', () => {
  const OriginalIO = globalThis.IntersectionObserver;
  let thresholdsUsed: Array<number | number[] | undefined> = [];

  beforeAll(() => {
    class RecordingIO implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = '';
      readonly thresholds: ReadonlyArray<number> = [];
      private readonly rawThreshold: number | number[] | undefined;

      constructor(
        _cb: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        this.rawThreshold = options?.threshold;
      }

      observe() {
        thresholdsUsed.push(this.rawThreshold);
      }
      unobserve() {}
      disconnect() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }

    globalThis.IntersectionObserver = RecordingIO;
  });

  beforeEach(() => {
    thresholdsUsed = [];
  });

  afterAll(() => {
    globalThis.IntersectionObserver = OriginalIO;
  });

  it('renders focus metrics inside each experience card for mobile and tablet screens', () => {
    render(<Experience />);

    // Experience 02, 03, 04 metrics are not shown in the initial desktop sticky panel (which starts at 01),
    // so asserting their presence proves focus metrics are rendered inside the cards for < lg viewports.
    expect(screen.getByText('Modernização de Legado')).toBeInTheDocument();
    expect(screen.getByText('React & UI Responsiva')).toBeInTheDocument();
    expect(screen.getByText('Go, Docker & Linux')).toBeInTheDocument();
  });

  it('aligns mobile/tablet timeline dots with the rail padding on both mobile (-left-[30px]) and sm/tablet (sm:-left-[62px])', () => {
    const { container } = render(<Experience />);
    const dots = container.querySelectorAll('span[aria-hidden="true"].rounded-full.border-2.lg\\:hidden');

    expect(dots.length).toBe(4);
    dots.forEach((dot) => {
      expect(dot.className).toContain('-left-[30px]');
      expect(dot.className).toContain('sm:-left-[62px]');
    });
  });

  it('uses threshold 0 for experience cards so tall cards on short mobile viewports always reveal and activate', () => {
    render(<Experience />);

    expect(thresholdsUsed.length).toBeGreaterThan(0);
    for (const threshold of thresholdsUsed) {
      if (typeof threshold === 'number') {
        expect(threshold).toBe(0);
      } else if (Array.isArray(threshold)) {
        expect(threshold).toContain(0);
      }
    }
  });
});
