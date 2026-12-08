import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Reveal from './Reveal';

describe('Reveal responsive viewport threshold', () => {
  const OriginalIO = globalThis.IntersectionObserver;

  afterEach(() => {
    globalThis.IntersectionObserver = OriginalIO;
  });

  it('uses threshold 0 so tall sections on mobile/tablet always trigger reveal', () => {
    const thresholdsUsed: Array<number | number[] | undefined> = [];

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

    render(
      <Reveal>
        <div>Conteúdo alto</div>
      </Reveal>,
    );

    expect(thresholdsUsed.length).toBeGreaterThan(0);
    expect(thresholdsUsed).toContain(0);
    expect(thresholdsUsed.every((t) => t === 0)).toBe(true);
  });
});
