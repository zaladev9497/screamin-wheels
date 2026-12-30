"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./WhoWeServe.module.css";

type Audience = {
  title: string;
  text: string;
  img: string;
  alt: string;
  /** focal point for the crop */
  pos?: string;
};

const AUDIENCES: Audience[] = [
  {
    title: "Companies & Employee Events",
    text: "Employee appreciation days, family days and summer kickoffs.",
    img: "/img/corporate-01.jpg",
    alt: "Coworkers and families mingling outdoors under an orange tent at a company event.",
  },
  {
    title: "Parks & Recreation and Cities",
    text: "City and county events, holiday celebrations and summer programs.",
    img: "/img/motion-01.jpg",
    alt: "A skater spinning on roller skates outdoors while people walk past.",
    pos: "50% 30%",
  },
  {
    title: "Universities & Colleges",
    text: "Welcome week, homecoming and late-night student events.",
    img: "/img/crowd-01.jpg",
    alt: "Students gathered together under string lights at an evening event.",
  },
  {
    title: "HOAs & Neighborhood Events",
    text: "Neighborhood days, block parties and community celebrations.",
    img: "/img/video-thumb.jpg",
    alt: "Neighbors laughing together at a community get-together.",
  },
  {
    title: "Nonprofits & Festivals",
    text: "Fundraisers, sponsored festivals and big outdoor events.",
    img: "/img/crowd-02.jpg",
    alt: "A crowd enjoying an outdoor festival at sunset.",
  },
];

export default function WhoWeServe() {
  const [active, setActive] = useState(0);

  return (
    <section className={s.section} aria-labelledby="who-we-serve-title">
      <div className={s.inner}>
        <Reveal>
          <h2 id="who-we-serve-title" className={s.title}>
            Who We Serve
          </h2>
        </Reveal>

        <div className={s.body}>
          <ul className={s.list}>
            {AUDIENCES.map((a, i) => (
              <li key={a.title}>
                <Link
                  href="/corporate"
                  className={`${s.row} ${i === active ? s.rowActive : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className={s.rowTitle}>{a.title}</span>
                  <span className={s.rowText}>{a.text}</span>
                  <span className={s.rowThumb}>
                    <Image
                      src={a.img}
                      alt={a.alt}
                      fill
                      sizes="(max-width: 1023px) 92vw, 1px"
                      style={a.pos ? { objectPosition: a.pos } : undefined}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className={s.previewCol} aria-hidden="true">
            <div className={s.preview}>
              {AUDIENCES.map((a, i) => (
                <div key={a.title} className={`${s.slide} ${i === active ? s.slideOn : ""}`}>
                  <Image
                    src={a.img}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 1px, 460px"
                    style={a.pos ? { objectPosition: a.pos } : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
