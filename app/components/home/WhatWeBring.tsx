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

/* What comes with the Corporate & Community Skating Experience, as six
   photo tiles in a 3 x 2 grid (Justin: "three on top of three").
   Sizes and prices live on the Packages page, not here. */
const ITEMS: Item[] = [
  {
    title: "Mobile Roller Rink Flooring",
    text: "A real skating floor, laid down by our crew on your flat, open space.",
    img: "/img/hero-aerial.jpg",
    width: 2400,
    height: 1798,
    alt: "The yellow Screamin' Wheels & Blades rink floor seen from above, with skaters on it.",
    zoom: { scale: 2.2, origin: "46% 52%" },
  },
  {
    title: "Crowd-Control Fencing",
    text: "Fencing all the way around the rink, so skaters stay in and everyone watching stays safe.",
    img: "/img/hero-aerial.jpg",
    width: 2400,
    height: 1798,
    alt: "A close look from above at the white fencing that runs around the edge of the rink.",
    zoom: { scale: 3.2, origin: "31% 73%" },
  },
  {
    title: "Equipment Transportation",
    text: "We haul everything in and take it all back out when the party's over.",
    img: "/img/hero-aerial.jpg",
    width: 2400,
    height: 1798,
    alt: "A pickup truck and equipment trailer parked beside the rink, seen from above.",
    zoom: { scale: 3, origin: "66% 22%" },
  },
  {
    title: "Rink Setup and Breakdown",
    text: "We arrive early to build it and pack it all up afterward. You never lift a thing.",
    img: "/img/venue-01.jpg",
    width: 1400,
    height: 935,
    alt: "An empty, flat paved lot, the kind of open space we turn into a rink.",
  },
  {
    title: "Staffed Skate Rental Booth",
    text: "Our team runs the booth all event long, fitting skates and keeping the line moving.",
    img: "/img/booth-hires.jpg",
    width: 1800,
    height: 1013,
    alt: "A Screamin' Wheels & Blades attendant in a Pop Up and Roll shirt lining up rental skates at the booth.",
    zoom: { scale: 1.35, origin: "20% 70%" },
  },
  {
    title: "Youth and Adult Rental Skates",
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
            Everything You Need, We Bring
          </h2>
          <p className={s.sub}>
            Here&apos;s what comes with the Corporate &amp; Community Skating Experience. All we need
            from you is a flat, open space.
          </p>
        </Reveal>

        <ul className={s.grid} aria-label="What comes with the Corporate &amp; Community Skating Experience">
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 0.06} className={s.tile}>
              <div className={s.media}>
                <Image
                  src={item.img}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 400px"
                  className={s.img}
                  style={
                    item.zoom
                      ? { scale: item.zoom.scale, transformOrigin: item.zoom.origin }
                      : undefined
                  }
                />
              </div>
              <h3 className={s.tileTitle}>{item.title}</h3>
              <p className={s.tileText}>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* The Works: an optional extra, shown as a wide photo band rather than
          a priced upsell. */}
      <Reveal className={s.band} y={0}>
        <Image
          src="/img/lights-01.jpg"
          alt=""
          fill
          sizes="100vw"
          className={s.bandImg}
        />
        <div className={s.bandShade} aria-hidden="true" />
        <div className={s.bandBody}>
          <h3 className={s.bandTitle}>Add a DJ and Event Lighting</h3>
          <p className={s.bandText}>
            Want music and lights? Add The Works to either experience and we&apos;ll bring a DJ and
            event lighting to turn your skate session into a party.
          </p>
          <Link href="/packages" className="btn btn--light">
            See Our Packages
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
