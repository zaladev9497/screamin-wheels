import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./WhatWeBring.module.css";

type Item = {
  title: string;
  text: string;
  img: string;
  width: number;
  height: number;
  alt: string;
  /** Crop into the photo: scale and the point to zoom towards. */
  zoom?: { scale: number; origin: string };
};

/* What comes with the Corporate & Community Skating Experience.
   Sizes and prices live on the Packages page, not here. */
const ITEMS: Item[] = [
  {
    title: "Mobile roller rink flooring",
    text: "A real skating floor, laid down by our crew on your flat, open space.",
    img: "/img/hero.jpg",
    width: 600,
    height: 600,
    alt: "The yellow Screamin' Wheels & Blades rink floor seen from above, with skaters on it.",
    zoom: { scale: 2.3, origin: "46% 56%" },
  },
  {
    title: "Crowd-control fencing",
    text: "Fencing all the way around the rink, so skaters stay in and everyone watching stays safe.",
    img: "/img/event2.jpg",
    width: 600,
    height: 600,
    alt: "A close look from above at the fencing that runs around the edge of the rink.",
    zoom: { scale: 2.2, origin: "22% 88%" },
  },
  {
    title: "Equipment transportation",
    text: "We haul everything in and take it all back out when the party's over.",
    img: "/img/venue-01.jpg",
    width: 1400,
    height: 935,
    alt: "A wide, empty paved lot, the kind of space the rink is built on.",
  },
  {
    title: "Rink setup and breakdown",
    text: "We arrive early to build it and pack it all up afterward. You never lift a thing.",
    img: "/img/event1.jpg",
    width: 800,
    height: 500,
    alt: "A Screamin' Wheels & Blades team member setting up rental skates before an event.",
  },
  {
    title: "Staffed skate rental booth",
    text: "Our team runs the booth all event long, fitting skates and keeping the line moving.",
    img: "/img/skate-detail-02.jpg",
    width: 1600,
    height: 1066,
    alt: "Rows of colorful rental roller skates stacked at a skate booth.",
  },
  {
    title: "Youth and adult rental skates",
    text: "Skates in sizes for kids and grown-ups, so everyone can get out on the floor.",
    img: "/img/skate-detail-01.jpg",
    width: 1800,
    height: 1200,
    alt: "A pair of roller skates with bright wheels.",
  },
];

export default function WhatWeBring() {
  return (
    <section className={s.section} aria-labelledby="what-we-bring-title">
      <div className={s.inner}>
        <Reveal className={s.head}>
          <h2 id="what-we-bring-title" className={s.title}>
            Everything you need, we bring
          </h2>
          <p className={s.sub}>
            Here&apos;s what comes with the Corporate &amp; Community Skating Experience. All we need
            from you is a flat, open space.
          </p>
        </Reveal>

        <ul className={s.grid}>
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 0.06} className={s.card}>
              <div className={s.media}>
                <Image
                  src={item.img}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px"
                  className={s.img}
                  style={
                    item.zoom
                      ? { scale: item.zoom.scale, transformOrigin: item.zoom.origin }
                      : undefined
                  }
                />
              </div>
              <div className={s.body}>
                <h3 className={s.cardTitle}>{item.title}</h3>
                <p className={s.cardText}>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* The Works, shown as an optional extra rather than a priced upsell. */}
        <Reveal className={s.addon}>
          <div className={s.addonMedia}>
            <Image
              src="/img/lights-01.jpg"
              alt="Warm orange event lighting washing over a stage."
              width={1800}
              height={1200}
              sizes="(max-width: 767px) 92vw, 440px"
              className={s.img}
            />
          </div>
          <div className={s.addonBody}>
            <h3 className={s.addonTitle}>Add a DJ and event lighting</h3>
            <p className={s.addonText}>
              Want music and lights? Add The Works to either experience and we&apos;ll bring a DJ
              and event lighting to turn your skate session into a party.
            </p>
            <Link href="/packages" className={`btn btn--ghost ${s.addonLink}`}>
              See our packages
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
