import { useEffect, useRef, useCallback } from 'react';
import { useMotion } from './useMotion';

/**
 * Hook that applies scroll-triggered mk-reveal animations to child elements.
 * Returns a ref to attach to the container element.
 *
 * Usage:
 *   const revealRef = useScrollReveal('.card, .record');
 *   <div ref={revealRef}>...</div>
 *
 * Elements matching the selector get mk-reveal-pending initially,
 * then mk-reveal when they scroll into view (with staggered --mk-delay).
 */
export function useScrollReveal(selector, deps = []) {
  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const observedRef = useRef(new WeakSet());
  const { enabled } = useMotion();

  const decorate = useCallback(() => {
    const container = containerRef.current;
    if (!container || !selector) return;

    const elements = container.querySelectorAll(selector);
    let index = 0;

    elements.forEach((el) => {
      if (observedRef.current.has(el)) return;
      observedRef.current.add(el);

      // Add lift class for hover effect
      if (!el.classList.contains('mk-lift')) {
        el.classList.add('mk-lift');
      }

      // Set stagger delay
      el.style.setProperty('--mk-delay', Math.min(index % 12 * 28, 220) + 'ms');
      index++;

      if (observerRef.current) {
        // Mark pending and observe
        el.classList.add('mk-reveal-pending');
        observerRef.current.observe(el);
      } else {
        // No IntersectionObserver — reveal immediately
        el.classList.add('mk-reveal');
      }
    });
  }, [selector]);

  useEffect(() => {
    if (!enabled) return;

    if ('IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('mk-reveal-pending');
              entry.target.classList.add('mk-reveal');
              observerRef.current?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }

    // Initial decoration
    decorate();

    // Watch for dynamic content (React re-renders)
    const container = containerRef.current;
    let mutationFrame = 0;
    let mutations;
    if (container) {
      mutations = new MutationObserver(() => {
        if (!mutationFrame) {
          mutationFrame = requestAnimationFrame(() => {
            mutationFrame = 0;
            decorate();
          });
        }
      });
      mutations.observe(container, { childList: true, subtree: true });
    }

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      observedRef.current = new WeakSet();
      mutations?.disconnect();
      if (mutationFrame) cancelAnimationFrame(mutationFrame);
    };
  }, [enabled, decorate, ...deps]);

  return containerRef;
}
