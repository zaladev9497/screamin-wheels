"use client";

import clsx from "clsx";
import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FunctionComponent,
  type ReactNode,
} from "react";

import styles from "./motion.module.css";
import type { CSSVars, PolymorphicProps } from "./primitives";
import { StaggerContext } from "./StaggerContext";
import { useInViewOnce } from "./useInViewOnce";

export type SplitTextTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "blockquote";

export type SplitTextProps = {
  /** The readable string. Stays intact in the accessibility tree. */
  text: string;
  /** Rendered element. Default `"h1"`. */
  as?: SplitTextTag;
  /** Seconds before the first unit moves. Default `0`. */
  delay?: number;
  className?: string;
  /** Split granularity. Default `"word"`. */
  by?: "word" | "char";
  /** Seconds between units. Defaults to 0.055 (words) / 0.02 (chars). */
  stagger?: number;
  /** Seconds per unit. Default `0.8`. */
  duration?: number;
  /** Fire only the first time. Default `true`. */
  once?: boolean;
};

/** The whole line must land inside roughly a second, however long the text. */
const MAX_SPREAD_SECONDS = 0.45;

/**
 * Masked per-word (or per-char) rise.
 *
 * Accessibility: the split spans are `aria-hidden`, and a visually-hidden copy
 * of the full string sits alongside them — assistive tech reads the sentence,
 * never a stream of single letters. The mask's padding/negative-margin pair
 * means the split version occupies exactly the same box as plain text.
 */
export function SplitText({
  text,
  as = "h1",
  delay = 0,
  className,
  by = "word",
  stagger,
  duration = 0.8,
  once = true,
}: SplitTextProps) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const setNode = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  const sequence = useContext(StaggerContext);
  const inherited = sequence !== null;

  const selfInView = useInViewOnce(nodeRef, { once, skip: inherited });
  const visible = inherited ? sequence.active : selfInView;
  const baseDelay = delay + (sequence ? sequence.delay : 0);

  const words = useMemo(
    () => text.split(/\s+/).filter((word) => word.length > 0),
    [text],
  );

  const unitCount =
    by === "char"
      ? words.reduce((total, word) => total + Array.from(word).length, 0)
      : words.length;

  const step = Math.min(
    stagger ?? (by === "char" ? 0.02 : 0.055),
    MAX_SPREAD_SECONDS / Math.max(1, unitCount - 1),
  );

  const lastDelay = baseDelay + step * Math.max(0, unitCount - 1);

  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(
      () => setSettled(true),
      (lastDelay + duration) * 1000 + 100,
    );
    return () => window.clearTimeout(timer);
  }, [visible, settled, lastDelay, duration]);

  const pieces: ReactNode[] = [];
  let unit = 0;

  words.forEach((word, wordIndex) => {
    const characters = by === "char" ? Array.from(word) : [word];

    pieces.push(
      <span className={styles.mask} key={`w-${wordIndex}`}>
        {characters.map((piece, pieceIndex) => {
          const style: CSSVars = {
            "--mo-delay": `${baseDelay + unit * step}s`,
            "--mo-dur": `${duration}s`,
          };
          unit += 1;
          return (
            <span
              className={styles.maskInner}
              key={`c-${pieceIndex}`}
              style={style}
            >
              {piece}
            </span>
          );
        })}
      </span>,
    );

    // A real space between masks, outside them, so the line still wraps.
    if (wordIndex < words.length - 1) {
      pieces.push(<Fragment key={`s-${wordIndex}`}> </Fragment>);
    }
  });

  const Component = as as unknown as FunctionComponent<PolymorphicProps>;

  return (
    <Component
      ref={setNode}
      className={clsx(
        styles.split,
        visible && styles.splitIn,
        settled && styles.splitSettled,
        className,
      )}
    >
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">{pieces}</span>
    </Component>
  );
}
