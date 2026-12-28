import Image from "next/image";
import { Counter, Parallax, Reveal } from "@/app/components/motion";
import s from "./WhatWeBring.module.css";

const KIT = [
  {
    index: "01",
    title: "Mobile roller rink flooring",
    desc: "Our own floor, laid on your flat surface. Two sizes, hauled in and laid down by us.",
    img: "/img/hero.jpg",
    alt: "Close-up from above of the SWB rink's yellow floor, with skaters on it.",
    // Same aerial as card 02 (SWB has one rink photo so far), zoomed onto the floor.
    zoom: { scale: 1.8, origin: "44% 57%" },
  },
  {
    index: "02",
    title: "Crowd-control fencing",
    desc: "Fencing all the way around, so skaters stay in and everybody watching stays safe.",
    img: "/img/hero.jpg",
    alt: "Aerial view of the SWB rink with crowd-control fencing around the floor.",
  },
  {
    index: "03",
    title: "Equipment transportation",
    desc: "Trailered in and back out. Charlotte-area pricing; fees apply further out.",
    img: "/img/venue-01.jpg",
    alt: "An open outdoor lot of the kind the rink is set up on.",
  },
  {
    index: "04",
    title: "Rink setup and breakdown",
    desc: "We arrive early, build it, and pack it all out. You never have to touch the floor.",
    img: "/img/event1.jpg",
    alt: "An SWB crew member racking rental skates while setting up the booth.",
  },
  {
    index: "05",
    title: "Staffed skate rental booth",
    desc: "Our crew works the booth all session — sizing, fitting, swapping, and keeping the line moving.",
    img: "/img/wheels.jpg",
    alt: "Blue SWB rental skates racked by size at the rental booth.",
  },
  {
    index: "06",
    title: "Youth and adult rental skates",
    desc: "A full run of sizes for kids and grown-ups. Guests are welcome to bring their own.",
    img: "/img/skate-detail-02.jpg",
    alt: "Rows of rental roller skates lined up on the shelf.",
  },
];

export default function WhatWeBring() {
  return (
    <section className={s.section} aria-labelledby="what-we-bring-title">
      <div className={s.head}>
        <Reveal>
          <h2 id="what-we-bring-title" className={s.title}>
            The whole rink, in a trailer
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={s.sub}>
            Everything on this page is included in the Corporate &amp; Community Skating Experience.
            All we need from you is an approved, flat, skate-ready surface.
          </p>
        </Reveal>
      </div>

      <div className={s.plates}>
        <Reveal>
          <div className={s.plate}>
            <p className={s.plateDim}>
              30<i>×</i>50
            </p>
            <p className={s.plateCount}>
              <Counter to={30} className={s.plateCountNum} /> skaters
            </p>
            <p className={s.plateNote}>
              The smaller floor. Good for tighter lots, campus quads and neighborhood events.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={s.plate}>
            <p className={s.plateDim}>
              40<i>×</i>60
            </p>
            <p className={s.plateCount}>
              <Counter to={60} className={s.plateCountNum} /> skaters
            </p>
            <p className={s.plateNote}>
              The big one. Built for festivals, large employee days and anything with a crowd.
            </p>
          </div>
        </Reveal>
      </div>

      <div className={s.railHead}>
        <p className={s.railLabel}>Included, every event</p>
        <p className={s.railHint} aria-hidden="true">
          Scroll →
        </p>
      </div>

      <ul className={`${s.rail} u-noscrollbar`}>
        {KIT.map((k) => (
          <li key={k.index} className={s.card}>
            <div className={s.cardMedia}>
              <Image
                src={k.img}
                alt={k.alt}
                fill
                sizes="(max-width: 1023px) 64vw, 360px"
                style={
                  "zoom" in k && k.zoom
                    ? { scale: k.zoom.scale, transformOrigin: k.zoom.origin }
                    : undefined
                }
              />
            </div>
            <div className={s.cardBody}>
              <span className={s.cardIndex}>{k.index}</span>
              <h3 className={s.cardTitle}>{k.title}</h3>
              <p className={s.cardDesc}>{k.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* The Works — the one upsell, given its own full-bleed band. */}
      <div className={s.works}>
        <Parallax speed={0.1} className={s.worksMedia}>
          <Image
            src="/img/lights-01.jpg"
            alt=""
            fill
            sizes="100vw"
          />
        </Parallax>
        <div className={s.worksScrim} aria-hidden="true" />
        <div className={s.worksBody}>
          <h3 className={s.worksTitle}>The Works</h3>
          <p className={s.worksText}>
            A DJ on the mic and event lighting over the floor. It turns a skate session into the
            part of the night people take video of. Quoted per event, based on scope and
            availability.
          </p>
          <p className={s.worksPriceRow}>
            <span className={s.worksPrice}>$400</span>
            <span className={s.worksPriceMeta}>Starting at · DJ + event lighting</span>
          </p>
        </div>
      </div>
    </section>
  );
}
