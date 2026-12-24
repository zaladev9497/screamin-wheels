"use client";

/* ═══════════════════════════════════════════════════════
   SWB MOTION LIBRARY
   Canonical API — see DESIGN_CONTRACT.md § "Motion API".

   import {
     Reveal, Stagger, Parallax, Magnetic,
     SplitText, Counter, Marquee,
   } from "@/app/components/motion";
   ═══════════════════════════════════════════════════════ */

export { Reveal } from "./Reveal";
export type { MotionTag, RevealProps } from "./Reveal";

export { Stagger } from "./Stagger";
export type { StaggerItemProps, StaggerProps } from "./Stagger";

export { Parallax } from "./Parallax";
export type { ParallaxProps } from "./Parallax";

export { Magnetic } from "./Magnetic";
export type { MagneticProps } from "./Magnetic";

export { SplitText } from "./SplitText";
export type { SplitTextProps, SplitTextTag } from "./SplitText";

export { Counter } from "./Counter";
export type { CounterProps } from "./Counter";

export { Marquee } from "./Marquee";
export type { MarqueeProps } from "./Marquee";

export { SmoothScroll } from "./SmoothScroll";
export type { SmoothScrollProps } from "./SmoothScroll";

/* ── hooks & utilities ── */
export {
  prefersReducedMotion,
  useMediaQuery,
  usePointerFine,
  useReducedMotion,
} from "./useMediaQuery";

export { useInViewOnce } from "./useInViewOnce";
export type { UseInViewOnceOptions } from "./useInViewOnce";

export { clamp, EASE_OUT, SETTLE_SPRING } from "./primitives";
export type { CSSVars } from "./primitives";
