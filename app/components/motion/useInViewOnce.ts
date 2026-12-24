"use client";

import { useEffect, useState, type RefObject } from "react";

export type UseInViewOnceOptions = {
  /** Keep the revealed state forever once triggered. Default `true`. */
  once?: boolean;
  /**
   * Fires slightly *after* the element's top edge crosses the fold, which
   * reads as deliberate editorial pacing rather than a trigger-happy flicker.
   */
  rootMargin?: string;
  threshold?: number;
  /** Skip observing entirely (e.g. the parent `<Stagger>` is driving us). */
  skip?: boolean;
};

/**
 * Minimal IntersectionObserver wrapper. Deliberately not framer's `useInView`:
 * this one disconnects the observer the moment it fires in `once` mode, and
 * falls back to "visible" where IntersectionObserver is unavailable so that
 * content is never stranded.
 */
export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  options: UseInViewOnceOptions = {},
): boolean {
  const {
    once = true,
    rootMargin = "0px 0px -12% 0px",
    threshold = 0,
    skip = false,
  } = options;

  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (skip) return;

    const element = ref.current;
    if (!element) return;

    // No IntersectionObserver (very old browser, some test runners): show the
    // content rather than strand it. Deferred so this is not a synchronous
    // setState inside the effect body.
    if (typeof IntersectionObserver === "undefined") {
      const fallback = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, once, rootMargin, threshold, skip]);

  return inView;
}
