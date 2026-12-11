import { useEffect } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Marks (data-in) every `.rv` / `[data-split]` element when it scrolls into view. Re-runs when `key` changes (route). */
export default function useReveal(key) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.setAttribute('data-in', ''); // attribute, so React re-renders never wipe it
          io.unobserve(en.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    const scan = () => document.querySelectorAll('.rv:not([data-in]),[data-split]:not([data-in])').forEach((el) => io.observe(el));
    scan();
    // pick up elements that mount later (e.g. filtered lists)
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [key]);
}
