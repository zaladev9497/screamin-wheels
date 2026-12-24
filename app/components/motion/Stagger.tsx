"use client";

import clsx from "clsx";
import {
  Children,
  isValidElement,
  useCallback,
  useContext,
  useRef,
  type FunctionComponent,
  type ReactNode,
} from "react";

import type { PolymorphicProps } from "./primitives";
import { Reveal, type MotionTag, type RevealProps } from "./Reveal";
import { StaggerContext } from "./StaggerContext";
import { useInViewOnce } from "./useInViewOnce";

export type StaggerProps = {
  children: ReactNode;
  /** Seconds between consecutive children. Default `0.08`. */
  gap?: number;
  className?: string;
  /** Seconds before the first child moves. Default `0`. */
  delay?: number;
  /** Fire only the first time. Default `true`. */
  once?: boolean;
  /** Rendered element. Default `"div"`. */
  as?: MotionTag;
};

export type StaggerItemProps = Omit<RevealProps, "delay" | "once">;

/**
 * Child unit of `<Stagger>`. Identical behaviour to `<Reveal>` — it simply
 * reads its delay from the sequence instead of declaring one.
 */
function StaggerItem({ children, ...rest }: StaggerItemProps) {
  return <Reveal {...rest}>{children}</Reveal>;
}
StaggerItem.displayName = "Stagger.Item";

function StaggerRoot({
  children,
  gap = 0.08,
  className,
  delay = 0,
  once = true,
  as = "div",
}: StaggerProps) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const setNode = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  const parent = useContext(StaggerContext);
  const nested = parent !== null;

  // One observer for the whole group — children never observe themselves,
  // which is what stops a fast scroll from unravelling the sequence.
  const selfInView = useInViewOnce(nodeRef, { once, skip: nested });
  const active = nested ? parent.active : selfInView;
  const baseDelay = delay + (parent ? parent.delay : 0);

  const slots = Children.toArray(children).map((child, index) => {
    const key =
      isValidElement(child) && child.key !== null ? child.key : `mo-${index}`;
    return (
      <StaggerContext.Provider
        key={key}
        value={{ active, delay: baseDelay + index * gap }}
      >
        {child}
      </StaggerContext.Provider>
    );
  });

  // No class of our own, and providers emit no markup: the root stays a
  // transparent layout passthrough, so a consumer's `display: grid` / `flex`
  // and its child indices are untouched.
  const Component = as as unknown as FunctionComponent<PolymorphicProps>;

  return (
    <Component ref={setNode} className={clsx(className)}>
      {slots}
    </Component>
  );
}
StaggerRoot.displayName = "Stagger";

/** Staggers its direct `<Reveal>` / `<Stagger.Item>` children. */
export const Stagger = Object.assign(StaggerRoot, { Item: StaggerItem });
