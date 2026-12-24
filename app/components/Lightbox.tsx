"use client";

/**
 * Lightbox — accessible modal image viewer.
 *
 * a11y contract:
 *  - rendered into document.body via a portal so no ancestor transform
 *    (Reveal / Parallax) can break `position: fixed`
 *  - role="dialog" + aria-modal="true" + an accessible name
 *  - Escape closes, ArrowLeft / ArrowRight navigate (wrapping)
 *  - focus moves to the close control on open, is trapped while open, and is
 *    returned to the element that triggered it on close
 *  - background scroll locked with scrollbar-width compensation (no shift)
 *  - entrance motion is opt-in via prefers-reduced-motion: no-preference
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import s from "./Lightbox.module.css";

export type LightboxItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short editorial line shown under the photo. */
  caption: string;
  /** Mono category label, e.g. "Detail", "On site". */
  tag: string;
};

/** Index-based open/close state for a list of items. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);

  return { index, open, close, goTo: setIndex };
}

const FOCUSABLE =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

function pad(n: number) {
  return n < 10 ? `0${n}` : String(n);
}

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  /** Used to build the dialog's accessible name. */
  label?: string;
};

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
  label = "Event gallery",
}: LightboxProps) {
  const isOpen = index !== null && index >= 0 && index < items.length;

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const nameId = useId();
  const capId = useId();

  const go = useCallback(
    (step: number) => {
      if (index === null || items.length === 0) return;
      const next = (index + step + items.length) % items.length;
      onNavigate(next);
    },
    [index, items.length, onNavigate],
  );

  /* ---- scroll lock + focus move / restore ------------------------------ */
  useEffect(() => {
    if (!isOpen) return;

    const active = document.activeElement;
    restoreRef.current = active instanceof HTMLElement ? active : null;

    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const gutter = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(raf);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      restoreRef.current?.focus();
    };
  }, [isOpen]);

  /* ---- keyboard: Escape, arrows, focus trap ---------------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
        return;
      }
      if (e.key !== "Tab") return;

      const root = dialogRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.getClientRects().length > 0);

      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const inside = current instanceof Node && root.contains(current);

      if (e.shiftKey) {
        if (!inside || current === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!inside || current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, go, onClose]);

  // `index` only becomes non-null from a user gesture, so the server never
  // reaches the portal — no mount flag, and no hydration mismatch.
  if (!isOpen || index === null || typeof document === "undefined") return null;

  const item = items[index];

  return createPortal(
    <div
      className={s.overlay}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={nameId}
        aria-describedby={capId}
      >
        <h2 id={nameId} className="sr-only">
          {label} — photo {index + 1} of {items.length}
        </h2>

        <div className={s.bar}>
          <p className={s.counter} aria-live="polite">
            <span className={s.counterNow}>{pad(index + 1)}</span>
            <span className={s.counterSlash} aria-hidden="true">
              /
            </span>
            <span className={s.counterAll}>{pad(items.length)}</span>
          </p>

          <button
            ref={closeRef}
            type="button"
            className={s.close}
            onClick={onClose}
            aria-label="Close the gallery viewer"
          >
            <span>Close</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>

        <figure className={s.figure}>
          <div className={s.frame}>
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className={s.img}
              sizes="(max-width: 900px) 92vw, 1040px"
              priority
            />
          </div>

          <figcaption className={s.caption} id={capId}>
            <span className={s.tag}>{item.tag}</span>
            <span className={s.capText}>{item.caption}</span>
          </figcaption>
        </figure>

        <div className={s.rail}>
          <button
            type="button"
            className={s.nav}
            onClick={() => go(-1)}
            aria-label="Previous photo"
          >
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M17 6H1m0 0l5-5M1 6l5 5" />
            </svg>
            <span>Prev</span>
          </button>

          <button
            type="button"
            className={s.nav}
            onClick={() => go(1)}
            aria-label="Next photo"
          >
            <span>Next</span>
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M1 6h16m0 0l-5-5m5 5l-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
