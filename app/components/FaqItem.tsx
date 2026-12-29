"use client";

import { useId, useState, type ReactNode } from "react";
import s from "./FaqItem.module.css";

/* One accordion question. The question is a real <button> inside an <h3>,
   wired to its answer with aria-expanded / aria-controls, so it works with a
   keyboard and reads correctly in a screen reader. */
export default function FaqItem({
  question,
  children,
  defaultOpen = false,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const buttonId = `${id}-q`;
  const panelId = `${id}-a`;

  return (
    <div className={`${s.item} ${open ? s.open : ""}`}>
      <h3 className={s.heading}>
        <button
          type="button"
          id={buttonId}
          className={s.question}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{question}</span>
          <span className={s.icon} aria-hidden="true" />
        </button>
      </h3>
      {/* inert (rather than hidden) keeps the height transition while taking a
          closed answer out of the tab order and the accessibility tree */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={s.panel}
        inert={!open}
      >
        <div className={s.panelInner}>
          <div className={s.answer}>{children}</div>
        </div>
      </div>
    </div>
  );
}
