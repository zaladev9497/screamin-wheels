"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/app/components/motion";
import s from "./WhoWeServe.module.css";

type Audience = {
  index: string;
  title: string;
  meta: string;
  img: string;
  alt: string;
  caption: string;
};

const AUDIENCES: Audience[] = [
  {
    index: "01",
    title: "Corporations & employee events",
    meta: "Appreciation days, family days, summer kickoffs — the one everybody actually comes to.",
    img: "/img/corporate-01.jpg",
    alt: "Colleagues gathered outdoors at a company event.",
    caption: "Employee & family days",
  },
  {
    index: "02",
    title: "Parks & Recreation, municipalities",
    meta: "City programming and seasonal events that need a draw, not another tent.",
    img: "/img/venue-01.jpg",
    alt: "An open, flat outdoor lot of the kind the rink is built on.",
    caption: "City & county programming",
  },
  {
    index: "03",
    title: "Universities & colleges",
    meta: "Welcome week, homecoming, late-night student life. We run it as long as you need.",
    img: "/img/crowd-02.jpg",
    alt: "A group of friends celebrating together at an event.",
    caption: "Campus & student life",
  },
  {
    index: "04",
    title: "Large HOAs & community events",
    meta: "Neighborhood days where the teenagers stay instead of leaving after ten minutes.",
    img: "/img/event1.jpg",
    alt: "Skaters on the SWB rink at a community event.",
    caption: "Neighborhood days",
  },
  {
    index: "05",
    title: "Nonprofits & sponsored festivals",
    meta: "Sponsor-funded activations with a crowd to match. Six years of them, and counting.",
    img: "/img/crowd-01.jpg",
    alt: "Families enjoying an outdoor community festival.",
    caption: "Festivals & activations",
  },
];

const POPUP = [
  "Large birthday celebrations",
  "Churches & small nonprofits",
  "Community associations",
  "Schools & youth organizations",
  "Private celebrations",
];

export default function WhoWeServe() {
  const [active, setActive] = useState(0);

  return (
    <section className={s.section} aria-label="Who we serve">
      <div className={s.head}>
        <Reveal>
          <SplitText as="h2" text="Who we serve" className={s.title} />
        </Reveal>
        <Reveal delay={0.1}>
          <p className={s.headNote}>
            Organizations, mostly. <strong>Most book us twice a year</strong> — once in spring, once
            in fall — and a good number land on October.
          </p>
        </Reveal>
      </div>

      <div className={s.body}>
        <div>
          <p className={s.tag}>Corporate &amp; Community · from $6,900</p>
          <ul className={s.list}>
            {AUDIENCES.map((a, i) => (
              <li key={a.index}>
                <Link
                  href="/corporate"
                  className={`${s.row} ${i === active ? s.rowActive : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className={s.rowIndex}>{a.index}</span>
                  <span>
                    <span className={s.rowTitle}>{a.title}</span>
                    <span className={s.rowMeta}>{a.meta}</span>
                  </span>
                  <span className={s.rowThumb}>
                    <Image src={a.img} alt={a.alt} fill sizes="(max-width: 1023px) 92vw, 1px" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.previewCol} aria-hidden="true">
          <div className={s.preview}>
            {AUDIENCES.map((a, i) => (
              <div key={a.index} className={`${s.slide} ${i === active ? s.slideOn : ""}`}>
                <Image src={a.img} alt="" fill sizes="40vw" />
              </div>
            ))}
            <p className={s.previewMeta}>{AUDIENCES[active].caption}</p>
          </div>
        </div>
      </div>

      <div className={s.popup}>
        <h3 className={s.popupTitle}>
          Smaller crowd? The Pop-Up Skate Experience covers the rest.
        </h3>
        <ul className={s.popupList}>
          {POPUP.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Link href="/popup" className={s.popupLink}>
          See the pop-up <b>from $2,500</b> <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
