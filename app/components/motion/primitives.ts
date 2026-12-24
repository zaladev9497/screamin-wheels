"use client";

import type { CSSProperties, ReactNode } from "react";

/**
 * The house easing curve — identical to the `--ease-out` design token.
 * Confident, decelerating, no overshoot.
 */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Overdamped spring (damping > 2·√(stiffness·mass) ⇒ 26 > 20.8).
 * Settles without a single frame of wobble.
 */
export const SETTLE_SPRING = {
  stiffness: 180,
  damping: 26,
  mass: 0.6,
  restDelta: 0.001,
} as const;

/** `style` object that also accepts CSS custom properties, with no `any`. */
export type CSSVars = CSSProperties & Record<`--${string}`, string>;

export const clamp = (value: number, min: number, max: number): number =>
  value < min ? min : value > max ? max : value;

/**
 * Props accepted by the tag-polymorphic components (`as` prop).
 *
 * `ref` is a *callback* ref on purpose: it is what lets one `HTMLElement`-typed
 * handle be passed to any intrinsic tag without a per-tag cast, and it keeps
 * the React Compiler's "no refs during render" rule satisfied.
 */
export type PolymorphicProps = {
  ref?: (node: HTMLElement | null) => void;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};
