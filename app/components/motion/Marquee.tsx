"use client";

import clsx from "clsx";
import { useIsomorphicLayoutEffect } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

import styles from "./motion.module.css";
import type { CSSVars } from "./primitives";
import { useInViewOnce } from "./useInViewOnce";

export type MarqueeProps = {
  children: ReactNode;
  /** Travel speed in pixels per second. Default `40`. */
  speed?: number;
  /** Run right-to-left instead. Default `false`. */
  reverse?: boolean;
  className?: string;
  /** Space between items, in pixels. Default `48`. */
  gap?: number;
  /** Stop while the cursor is over the track. Default `false`. */
  pauseOnHover?: boolean;
  /** Soft-clip the two edges. Default `false`. */
  fade?: boolean;
  /** Accessible label for the ticker as a whole. */
  label?: string;
};

const MIN_DURATION_SECONDS = 6;

/**
 * Seamless horizontal ticker.
 *
 * The children are rendered twice and the track slides by exactly -50%, so the
 * loop point is invisible. Each copy carries its own trailing gap, which is
 * what makes 50% land precisely on one copy's width. The viewport uses
 * `overflow: hidden` (never `auto`), so a marquee can never add a scrollbar or
 * widen the page. Duration is derived from measured width before first paint,
 * so changing content never makes the animation visibly restart.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
  gap = 48,
  pauseOnHover = false,
  fade = false,
  label,
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);

  // Idle while off-screen — a ticker three sections down should not be
  // burning compositor frames.
  const inView = useInViewOnce(rootRef, {
    once: false,
    rootMargin: "200px 0px 200px 0px",
  });

  useIsomorphicLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const measure = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) {
        setDuration(Math.max(MIN_DURATION_SECONDS, width / Math.max(1, speed)));
      }
    };

    measure();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    return () => observer.disconnect();
  }, [speed, gap]);

  const style: CSSVars = {
    "--mo-gap": `${gap}px`,
    ...(duration === null ? {} : { "--mo-dur": `${duration}s` }),
  };

  const paused = !inView || (pauseOnHover && hovered);

  return (
    <div
      ref={rootRef}
      className={clsx(styles.marquee, fade && styles.marqueeFade, className)}
      style={style}
      role={label ? "group" : undefined}
      aria-label={label}
      onMouseEnter={pauseOnHover ? () => setHovered(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setHovered(false) : undefined}
    >
      <div
        className={clsx(
          styles.track,
          reverse && styles.trackReverse,
          paused && styles.trackPaused,
        )}
      >
        <div className={styles.group} ref={groupRef}>
          {children}
        </div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
