"use client";

import clsx from "clsx";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

import styles from "./motion.module.css";
import { clamp, SETTLE_SPRING } from "./primitives";
import { usePointerFine, useReducedMotion } from "./useMediaQuery";

export type MagneticProps = {
  children: ReactNode;
  /** Fraction of the cursor's offset from centre that is followed. Default `0.3`. */
  strength?: number;
  className?: string;
  /** Hard cap on displacement, in pixels. Default `18`. */
  maxOffset?: number;
};

/**
 * Pulls its children a short distance toward the cursor.
 *
 * Engages only on `(pointer: fine)` hardware — never on touch, where a
 * `pointermove` would leave the element permanently displaced — and resets to
 * dead centre on leave, on cancel, on blur and on unmount.
 */
export function Magnetic({
  children,
  strength = 0.3,
  className,
  maxOffset = 18,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SETTLE_SPRING);
  const y = useSpring(rawY, SETTLE_SPRING);

  const pointerFine = usePointerFine();
  const reduced = useReducedMotion();
  const enabled = pointerFine && !reduced;

  useEffect(() => {
    const element = ref.current;

    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    if (!element || !enabled) {
      reset();
      return;
    }

    const handleMove = (event: PointerEvent) => {
      // Pen and mouse only. A touch contact must never move this.
      if (event.pointerType === "touch") return;

      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      rawX.set(clamp(offsetX * strength, -maxOffset, maxOffset));
      rawY.set(clamp(offsetY * strength, -maxOffset, maxOffset));
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    // Capture phase: catches blur from any focusable child.
    element.addEventListener("blur", reset, true);

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      element.removeEventListener("blur", reset, true);
      reset();
    };
  }, [enabled, strength, maxOffset, rawX, rawY]);

  return (
    <motion.span
      ref={ref}
      className={clsx(styles.magnetic, className)}
      style={enabled ? { x, y } : undefined}
    >
      {children}
    </motion.span>
  );
}
