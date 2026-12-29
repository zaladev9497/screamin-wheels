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

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  /** Used to build the dialog's accessible name. */
  label?: string;
};

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {dir === "prev" ? (
        <path d="M12.5 4l-6 6 6 6" />
      ) : (
        <path d="M7.5 4l6 6-6 6" />
      )}
    </svg>
  );
}

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
  label = "Photo gallery",
}: LightboxProps) {
  const isOpen = index !== null && index >= 0 && index < items.length;
  const many = items.length > 1;

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const nameId = useId();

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
      >
        <h2 id={nameId} className="sr-only">
          {label}
        </h2>

        <div className={s.bar}>
          <p className={s.counter} aria-live="polite">
            Photo {index + 1} of {items.length}
          </p>

          <button
            ref={closeRef}
            type="button"
            className={s.close}
            onClick={onClose}
          >
            Close
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" />
            </svg>
          </button>
        </div>

        <div className={s.stage}>
          {many ? (
            <button
              type="button"
              className={`${s.nav} ${s.navPrev}`}
              onClick={() => go(-1)}
              aria-label="Previous photo"
            >
              <Arrow dir="prev" />
            </button>
          ) : null}

          <div className={s.frame}>
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className={s.img}
              sizes="(max-width: 900px) 92vw, 960px"
              preload
            />
          </div>

          {many ? (
            <button
              type="button"
              className={`${s.nav} ${s.navNext}`}
              onClick={() => go(1)}
              aria-label="Next photo"
            >
              <Arrow dir="next" />
            </button>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
