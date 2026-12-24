"use client";

import clsx from "clsx";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

import styles from "./motion.module.css";
import { clamp } from "./primitives";
import { useReducedMotion } from "./useMediaQuery";

export type ParallaxProps = {
  children: ReactNode;
  /**
   * Travel factor. `0.2` ⇒ ±24px over the element's full pass through the
   * viewport. Negative values invert the direction. Capped at ±2.
   */
  speed?: number;
  className?: string;
};

/** Pixels of travel at `speed: 1`. Deliberately small — editorial, not funfair. */
const TRAVEL_AT_UNIT_SPEED = 120;

/**
 * Translates its children on Y as they pass through the viewport.
 *
 * Travel is expressed in pixels rather than a percentage of height so the
 * effect can never grow large enough to escape a cropped container — no
 * layout shift, no horizontal overflow, no gap at the edges.
 */
export function Parallax({ children, speed = 0.2, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const distance = clamp(speed, -2, 2) * TRAVEL_AT_UNIT_SPEED;
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div
      ref={ref}
      className={clsx(styles.parallax, className)}
      style={reduced ? undefined : { y }}
    >
      {children}
    </motion.div>
  );
}
