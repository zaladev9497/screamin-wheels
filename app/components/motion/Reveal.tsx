"use client";

import clsx from "clsx";
import {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FunctionComponent,
  type ReactNode,
} from "react";

import styles from "./motion.module.css";
import type { CSSVars, PolymorphicProps } from "./primitives";
import { StaggerContext } from "./StaggerContext";
import { useInViewOnce } from "./useInViewOnce";

/** Elements `<Reveal>` / `<Stagger>` are allowed to render as. */
export type MotionTag =
  | "div"
  | "span"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "aside"
  | "figure"
  | "figcaption"
  | "p"
  | "blockquote"
  | "ul"
  | "ol"
  | "li"
  | "dl"
  | "dt"
  | "dd";

export type RevealProps = {
  children: ReactNode;
  /** Seconds to wait after entering the viewport. Default `0`. */
  delay?: number;
  /** Pixels to rise from. Default `24`. Pass `0` for a pure fade. */
  y?: number;
  /** Fire only the first time. Default `true`. */
  once?: boolean;
  className?: string;
  /** Seconds. Default `0.7`. Kept inside the 0.4–0.9s house range. */
  duration?: number;
  /** Rendered element. Default `"div"`. */
  as?: MotionTag;
};

/**
 * Fade + rise as the element enters the viewport.
 *
 * Inside a `<Stagger>` it hands scroll detection over to the parent and adds
 * the slot's inherited delay to its own, so sequences stay in lockstep.
 *
 * The transition itself lives in CSS, which is what lets
 * `prefers-reduced-motion: reduce` resolve to the final state during the very
 * first paint — no inline-style flash, no waiting on hydration.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  once = true,
  className,
  duration = 0.7,
  as = "div",
}: RevealProps) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const setNode = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  const sequence = useContext(StaggerContext);
  const inherited = sequence !== null;

  const selfInView = useInViewOnce(nodeRef, { once, skip: inherited });
  const visible = inherited ? sequence.active : selfInView;
  const totalDelay = delay + (sequence ? sequence.delay : 0);

  const [settled, setSettled] = useState(false);

  // Drop `will-change` once the element has arrived — a page with fifty
  // reveals should not keep fifty compositor layers alive.
  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(
      () => setSettled(true),
      (totalDelay + duration) * 1000 + 100,
    );
    return () => window.clearTimeout(timer);
  }, [visible, settled, totalDelay, duration]);

  const style: CSSVars = {
    "--mo-y": `${y}px`,
    "--mo-delay": `${totalDelay}s`,
    "--mo-dur": `${duration}s`,
  };

  const Component = as as unknown as FunctionComponent<PolymorphicProps>;

  return (
    <Component
      ref={setNode}
      className={clsx(
        styles.reveal,
        visible && styles.revealIn,
        settled && styles.settled,
        className,
      )}
      style={style}
    >
      {children}
    </Component>
  );
}
