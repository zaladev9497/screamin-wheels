"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

import { useReducedMotion } from "./useMediaQuery";

export type SmoothScrollProps = {
  children?: ReactNode;
  /**
   * Interpolation intensity, 0–1. Lower is heavier. Default `0.1` — enough to
   * take the edge off a trackpad without feeling like the page is on ice.
   */
  lerp?: number;
  /**
   * Pixels of breathing room left above an anchor target, for the fixed
   * header. Default `88`.
   */
  anchorOffset?: number;
  /** Force native scrolling. Default `false`. */
  disabled?: boolean;
};

/**
 * Lenis provider, safe to mount anywhere in the root layout.
 *
 * - Under `prefers-reduced-motion: reduce` it never instantiates Lenis at all:
 *   scrolling is plain native scrolling, and the setting is re-read live.
 * - Anchor links and hash navigation are handled by Lenis itself
 *   (`anchors`), offset for the fixed header, so in-page links still land in
 *   the right place instead of under the navbar.
 * - Nested scrollable regions (lightboxes, overflow panels) scroll natively,
 *   and anything marked `data-lenis-prevent` is left alone entirely.
 * - `scroll-behavior: smooth` from the global stylesheet is neutralised while
 *   Lenis is mounted and restored on unmount, so the two never fight.
 */
export function SmoothScroll({
  children,
  lerp = 0.1,
  anchorOffset = 100, // matches html scroll-padding-top: --nav-h (84) + 16
  disabled = false,
}: SmoothScrollProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (disabled || reduced) return;
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    root.classList.add("lenis");

    const lenis = new Lenis({
      lerp,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      anchors: { offset: -anchorOffset },
    });

    return () => {
      lenis.destroy();
      root.classList.remove("lenis");
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [disabled, reduced, lerp, anchorOffset]);

  return <>{children}</>;
}
