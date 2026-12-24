"use client";

import { createContext } from "react";

export type StaggerContextValue = {
  /** Has the parent `<Stagger>` entered the viewport? */
  active: boolean;
  /** Seconds of delay this slot inherits from its position in the sequence. */
  delay: number;
};

/**
 * `null` means "no parent Stagger" — children then observe themselves.
 * Providers add no DOM, so nesting can never introduce layout shift.
 */
export const StaggerContext = createContext<StaggerContextValue | null>(null);
