"use client";

import { useCallback, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const POINTER_FINE_QUERY = "(pointer: fine)";

const noop = (): void => {};

function matchesQuery(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

/**
 * Imperative read — for use inside effects, where the value must be correct
 * on the very first commit (no hydration round-trip).
 */
export function prefersReducedMotion(): boolean {
  return matchesQuery(REDUCED_MOTION_QUERY);
}

/**
 * SSR-safe media-query subscription. Returns `false` on the server and during
 * hydration, then the real value. Never touches `window` during render.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
      ) {
        return noop;
      }
      const list = window.matchMedia(query);
      list.addEventListener("change", onStoreChange);
      return () => list.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => matchesQuery(query), [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * `true` when the visitor has asked the OS for reduced motion.
 *
 * Framer's own hook returns `boolean | null`, which forces every call site to
 * handle a third state; this one is a plain boolean and is backed by
 * `useSyncExternalStore`, so it also stays correct if the OS setting changes
 * mid-session.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION_QUERY);
}

/** `true` only on devices with a precise pointer (mouse / trackpad / stylus). */
export function usePointerFine(): boolean {
  return useMediaQuery(POINTER_FINE_QUERY);
}
