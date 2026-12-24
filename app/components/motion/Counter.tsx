"use client";

import clsx from "clsx";
import { animate, useIsomorphicLayoutEffect } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

import styles from "./motion.module.css";
import { EASE_OUT } from "./primitives";
import { useInViewOnce } from "./useInViewOnce";
import { prefersReducedMotion } from "./useMediaQuery";

export type CounterProps = {
  /** The final value. */
  to: number;
  suffix?: string;
  prefix?: string;
  /** Seconds. Default `1.6` (per the motion contract). */
  duration?: number;
  className?: string;
  /** Starting value. Default `0`. */
  from?: number;
  /** Decimal places. Default `0`. */
  decimals?: number;
  /**
   * Fixed so that server and client format identically — a locale read from
   * the browser would desynchronise the separators and break hydration.
   */
  locale?: string;
};

/**
 * Counts up to `to` the first time it enters the viewport.
 *
 * Renders the *final* value on the server, so the correct number is in the
 * HTML for crawlers, for assistive tech and when motion is off. A layout
 * effect — before first paint, so there is no flash — rewinds it to `from`
 * only when an animation is actually going to run. Runs exactly once.
 */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1.6,
  className,
  from = 0,
  decimals = 0,
  locale = "en-US",
}: CounterProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);
  const willAnimate = useRef(false);

  const inView = useInViewOnce(rootRef, { once: true });

  const render = useCallback(
    (value: number): string => {
      const formatted = new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value);
      return `${prefix}${formatted}${suffix}`;
    },
    [locale, decimals, prefix, suffix],
  );

  const finalText = render(to);

  useIsomorphicLayoutEffect(() => {
    hasRun.current = false;

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      willAnimate.current = false;
      return;
    }

    willAnimate.current = true;
    const node = valueRef.current;
    if (node) node.textContent = render(from);
  }, [from, to, render]);

  useEffect(() => {
    if (!inView || !willAnimate.current || hasRun.current) return;
    const node = valueRef.current;
    if (!node) return;

    hasRun.current = true;

    const controls = animate(from, to, {
      duration,
      ease: EASE_OUT,
      onUpdate: (value) => {
        node.textContent = render(value);
      },
      onComplete: () => {
        node.textContent = render(to);
      },
    });

    return () => controls.stop();
  }, [inView, from, to, duration, render]);

  return (
    <span ref={rootRef} className={clsx(styles.counter, className)}>
      {/* Mutated imperatively; React never re-renders this text, so the two
          never fight over the node. */}
      <span ref={valueRef} aria-hidden="true">
        {finalText}
      </span>
      <span className={styles.srOnly}>{finalText}</span>
    </span>
  );
}
