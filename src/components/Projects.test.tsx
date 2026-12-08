import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Projects from './Projects';
import { featuredProjects } from '../data/projects';

interface ObservedCall {
  target: Element;
  threshold: number | number[] | undefined;
}

describe('Projects responsive reveal', () => {
  const OriginalIO = globalThis.IntersectionObserver;

  afterEach(() => {
    globalThis.IntersectionObserver = OriginalIO;
    vi.restoreAllMocks();
  });

  it('observes each featured project card individually with threshold 0 so tall lists never stay hidden on mobile/tablet', () => {
    const observed: ObservedCall[] = [];

    class RecordingIO implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string;
      readonly thresholds: ReadonlyArray<number>;
      private readonly rawThreshold: number | number[] | undefined;

      constructor(
        _cb: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        this.rootMargin = options?.rootMargin ?? '';
        this.rawThreshold = options?.threshold;
        this.thresholds = Array.isArray(options?.threshold)
          ? options.threshold
          : [options?.threshold ?? 0];
      }

      observe(target: Element) {
        observed.push({ target, threshold: this.rawThreshold });
      }
      unobserve() {}
      disconnect() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }

    globalThis.IntersectionObserver = RecordingIO;

    const { container } = render(<Projects />);

    const projectCards = container.querySelectorAll('[id^="project-"]');
    expect(projectCards.length).toBe(featuredProjects.length);

    // No single giant wrapper containing all featured projects should use a non-zero threshold
    const giantWrapperWithPositiveThreshold = observed.find(
      ({ target, threshold }) =>
        target.querySelectorAll('[id^="project-"]').length === featuredProjects.length &&
        (typeof threshold === 'number' ? threshold > 0 : (threshold ?? []).some((t) => t > 0)),
    );
    expect(giantWrapperWithPositiveThreshold).toBeUndefined();

    // Every individual project card must be observed (directly or via its own single-card wrapper) with threshold 0
    for (const card of projectCards) {
      const cardObserver = observed.find(
        ({ target }) =>
          (target === card || target.contains(card)) &&
          target.querySelectorAll('[id^="project-"]').length === 1,
      );
      expect(cardObserver).toBeDefined();
      expect(cardObserver?.threshold).toBe(0);
    }
  });
});
