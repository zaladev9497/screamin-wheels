"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/app/components/motion";
import s from "./Faqs.module.css";

const FAQS = [
  {
    q: "How many people can the rinks hold?",
    a: "The 30×50 floor holds 30 skaters at a time. The 40×60 floor holds 60. We'll help you pick based on your headcount and how long your window is.",
  },
  {
    q: "What surfaces work for the rink?",
    a: "Anything flat and level. Parking lots, gym floors and smooth concrete all work. Send us photos or an address and we'll confirm your spot before you commit.",
  },
  {
    q: "Do you work with corporate and organizational clients?",
    a: "That's the heart of what we do. Employee appreciation days, family days, parks & rec programming, campus events and sponsored festivals — the bigger the crowd, the better it works.",
  },
  {
    q: "Will you do private parties?",
    a: "Yes. As long as there's a flat surface for the floor, we're there. If you don't need the rink itself, the Pop-Up Skate Experience brings the staffed skate booth on its own.",
  },
  {
    q: "Do you serve areas outside Charlotte?",
    a: "Yes. Charlotte first, then Matthews, Greensboro and Cary, and anywhere within a three-hour drive — Raleigh, Winston-Salem, Columbia and Greenville included. Additional transportation and service fees apply outside Charlotte.",
  },
  {
    q: "Can guests bring their own skates?",
    a: "Always welcome. We also bring a full run of youth and adult rental skates, with our crew working the booth the whole session.",
  },
  {
    q: "What happens if it rains?",
    // A summary only. It must agree with the verbatim Rain Clause on /packages.
    a: "If you postpone before setup begins because of anticipated rain, a mutually agreed rain date may be scheduled at no additional cost. Once setup is complete, no refunds are issued if it rains, and rescheduling after setup means covering setup and crew labor for both dates. We may delay, pause or suspend activities if the weather turns unsafe — rain, lightning, high winds or extreme temperatures. The full terms are in the",
    link: { href: "/packages#rain-title", label: "Rain Clause & Weather Liability on the Packages page" },
  },
  {
    q: "How far ahead should we book?",
    a: "Earlier is better, especially for spring and fall, which book up first. Start with a proposal request and we'll get you on a call with Carmen to lock the date.",
  },
];

export default function Faqs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={s.section} aria-labelledby="faqs-title">
      <div className={s.grid}>
        <div className={s.aside}>
          <h2 id="faqs-title" className={s.title}>
            Before you ask
          </h2>
          <p className={s.asideNote}>
            The questions we get most. Anything else, bring it to the call — Carmen answers these
            herself.
          </p>
          <a className={s.asideLink} href="mailto:swb7@screaminwheelsblades.com">
            Email us →
          </a>
        </div>

        <div className={s.list}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const index = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={f.q} delay={Math.min(i, 4) * 0.05}>
                <div className={`${s.item} ${isOpen ? s.itemOpen : ""}`}>
                  <h3 className={s.qWrap}>
                    <button
                      type="button"
                      className={s.q}
                      id={`faq-btn-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className={s.qIndex}>{index}</span>
                      <span className={s.qText}>{f.q}</span>
                      <span className={s.sign} aria-hidden="true" />
                    </button>
                  </h3>
                  {/* inert (rather than hidden) keeps the height transition
                      alive while removing a collapsed answer from focus order
                      and the accessibility tree. */}
                  <div
                    className={`${s.panel} ${isOpen ? s.panelOpen : ""}`}
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    inert={!isOpen}
                  >
                    <div className={s.panelInner}>
                      <p>
                        {f.a}
                        {"link" in f && f.link ? (
                          <>
                            {" "}
                            <Link href={f.link.href} className={s.answerLink}>
                              {f.link.label}
                            </Link>
                            .
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
