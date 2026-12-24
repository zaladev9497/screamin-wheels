import Image from "next/image";
import Link from "next/link";
import { Magnetic, Marquee, Parallax, Reveal } from "@/app/components/motion";
import s from "./Hero.module.css";

const TICKER = [
  "Mobile roller rink",
  "30×50 · 30 skaters",
  "40×60 · 60 skaters",
  "Crowd-control fencing",
  "Staffed rental booth",
  "Setup + breakdown included",
  "Charlotte + 3-hour radius",
];

const ROUTES = [
  {
    href: "/corporate",
    index: "01",
    title: "Corporate & Community",
    desc: "Full rink, fencing and a staffed booth. For companies, parks & rec, universities and festivals.",
    price: "$6,900",
  },
  {
    href: "/popup",
    index: "02",
    title: "Pop-Up Skate Experience",
    desc: "The skate booth on its own, two attendants, your skate-ready surface.",
    price: "$2,500",
  },
] as const;

export default function Hero() {
  return (
    <section className={s.section} aria-labelledby="hero-title">
      <div className={s.grid}>
        <div className={s.copy}>
          <Reveal y={12}>
            <p className={s.kicker}>Charlotte, NC · Mobile roller rink</p>
          </Reveal>

          {/* Line-by-line mask reveal is done in CSS here rather than with
              <SplitText> so each line can carry its own treatment (the third
              line is outlined) and so the above-the-fold h1 needs no JS. */}
          <h1 id="hero-title" className={s.headline}>
            <span className={`${s.lineMask} ${s.line1}`}>
              <span className={s.line}>Premium</span>
            </span>
            <span className={`${s.lineMask} ${s.line2}`}>
              <span className={s.line}>Mobile Skating</span>
            </span>
            <span className={`${s.lineMask} ${s.line3}`}>
              <span className={s.line}>Experience</span>
            </span>
          </h1>

          <Reveal delay={0.3}>
            <p className={s.lede}>
              <b>We bring the rink. You bring the people.</b> Flooring, fencing, skates and the crew
              who runs it — delivered, set up and staffed for your event.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className={s.actions}>
              <Magnetic strength={0.4}>
                <Link href="/corporate" className="btn btn--primary">
                  Request an Event Proposal
                </Link>
              </Magnetic>
              <span className={s.note}>Two formats. Pick yours below.</span>
            </div>
          </Reveal>
        </div>

        <div className={s.media}>
          <Reveal y={32} delay={0.1}>
            <div className={s.frame}>
              <Parallax speed={0.12} className={s.frameInner}>
                <Image
                  src="/img/hero.jpg"
                  alt="Aerial view of the Screamin' Wheels & Blades mobile roller rink set up and full of skaters."
                  width={960}
                  height={1200}
                  priority
                  sizes="(max-width: 1023px) 100vw, 54vw"
                  className={s.img}
                />
              </Parallax>
              <div className={s.scrim} aria-hidden="true" />
              <p className={s.caption}>The rink, from above — Charlotte, NC</p>
            </div>
          </Reveal>
        </div>
      </div>

      <nav className={s.routes} aria-label="Choose your experience">
        {ROUTES.map((r, i) => (
          <Reveal key={r.href} delay={0.1 + i * 0.08}>
            <Link href={r.href} className={s.route}>
              <span className={s.routeIndex}>{r.index}</span>
              <span className={s.routeBody}>
                <span className={s.routeTitle}>
                  {r.title}
                  <span className={s.arrow} aria-hidden="true">
                    →
                  </span>
                </span>
                <span className={s.routeDesc}>{r.desc}</span>
              </span>
              <span className={s.routePrice}>
                <small>Starting at</small>
                {r.price}
              </span>
            </Link>
          </Reveal>
        ))}
      </nav>

      <div className={s.ticker} aria-hidden="true">
        <Marquee speed={52}>
          {TICKER.map((t) => (
            <span key={t} className={s.tickItem}>
              {t}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
