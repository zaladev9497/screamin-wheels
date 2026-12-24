import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Reveal,
  Stagger,
  SplitText,
  Parallax,
  Magnetic,
  Counter,
  Marquee,
} from "@/app/components/motion";
import SpecSheet from "@/app/components/packages/SpecSheet";
import s from "./packages.module.css";

export const metadata: Metadata = {
  title: "Packages — Screamin' Wheels & Blades",
  description:
    "Two mobile roller rink packages for Charlotte events: the Pop-Up Skate Experience from $2,500 and the Corporate & Community Skating Experience from $6,900.",
};

/* The client's existing Rain Clause copy, moved to this page verbatim.
   Do not reword — it is contractual language. */
const RAIN_CLAUSE = [
  "If rain comes after setup is finished, no refunds are issued.",
  "If the client reschedules after setup, the client pays setup and crew labor for both the original and new dates.",
  "If the client postpones before setup starts due to forecast rain, a rain date may be set at no extra cost.",
  "The company may delay, pause, or cancel for unsafe weather (rain, lightning, high winds, extreme temperatures), with no refund or fee reduction.",
  "The company is not liable for losses or extra costs from weather-related delays, cancellations, or rescheduling.",
];

const REQUIREMENTS = [
  {
    n: "01",
    title: "You provide the location",
    body: "An approved event location, cleared for the date. We will walk the surface with you before anything is confirmed.",
  },
  {
    n: "02",
    title: "Pricing is Charlotte-based",
    body: "Both starting prices are set for Charlotte-area events.",
  },
  {
    n: "03",
    title: "Outside Charlotte, add travel",
    body: "Additional transportation and service fees apply outside Charlotte. We quote them openly, up front.",
  },
];

export default function PackagesPage() {
  return (
    <main>
      {/* --------------------------------------------------- masthead -- */}
      <section className={s.masthead}>
        <div className="container">
          <div className={s.mastheadGrid}>
            <div className={s.mastheadMain}>
              <p className="eyebrow">Packages</p>
              <SplitText
                as="h1"
                text="Two ways to put a rink on the ground."
                className={s.title}
              />
              <Reveal delay={0.15}>
                <p className={s.lede}>
                  One brings the floor, the fencing and the whole rink. One
                  brings the booth and the skates to a surface you already have.
                  Both arrive staffed, transported, set up and broken down by
                  us.
                </p>
              </Reveal>
            </div>

            <Parallax speed={0.16} className={s.mastheadMedia}>
              <Image
                src="/img/venue-01.jpg"
                alt=""
                width={1800}
                height={1200}
                sizes="(max-width: 899px) 92vw, 36vw"
                className={s.mastheadImg}
                priority
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ the two tiers -- */}
      <section className={s.tiers} aria-labelledby="tiers-title">
        <div className="container">
          <h2 id="tiers-title" className="sr-only">
            The two packages
          </h2>

          <div className={s.pair}>
            {/* ---- Pop-Up ---- */}
            <Reveal className={s.pkgWrap}>
              <article className={s.pkg}>
                <div className={s.pkgMedia}>
                  <Image
                    src="/img/skate-detail-02.jpg"
                    alt="Rows of rental skates ready to go out from the mobile booth"
                    width={1600}
                    height={1066}
                    sizes="(max-width: 899px) 92vw, 38vw"
                    className={s.pkgImg}
                  />
                </div>

                <div className={s.pkgBody}>
                  <p className={s.pkgIndex}>Package 01</p>
                  <h3 className={s.pkgName}>
                    Pop-Up Skate
                    <br />
                    Experience
                  </h3>
                  <p className={s.pkgLede}>
                    You already have a skate-ready surface. We roll in with the
                    booth, the skates and the people who fit them.
                  </p>

                  <p className={s.price}>
                    <span className={s.priceFrom}>Starting at</span>
                    <span className={s.priceFig}>$2,500</span>
                  </p>

                  <p className={s.pkgCount}>
                    <Counter to={5} /> <span>inclusions</span>
                  </p>

                  <div className={s.pkgActions}>
                    <Link className="btn btn--ghost" href="/popup">
                      See the Pop-Up
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* ---- Corporate & Community (premium) ---- */}
            <Reveal className={s.pkgWrap} delay={0.1}>
              <article className={`${s.pkg} ${s.pkgHi}`}>
                <div className={`${s.pkgMedia} ${s.pkgMediaHi}`}>
                  <Image
                    src="/img/hero.jpg"
                    alt="Aerial view of the full SWB mobile roller rink with fencing and skaters"
                    width={960}
                    height={1200}
                    sizes="(max-width: 899px) 92vw, 52vw"
                    className={s.pkgImg}
                  />
                  <span className={s.pkgFlag}>The full rink</span>
                </div>

                <div className={s.pkgBody}>
                  <p className={s.pkgIndex}>Package 02</p>
                  <h3 className={`${s.pkgName} ${s.pkgNameHi}`}>
                    Corporate &amp; Community
                    <br />
                    Skating Experience
                  </h3>
                  <p className={s.pkgLede}>
                    The whole thing. Floor, fencing, booth, skates and crew —
                    dropped onto a lot, a lawn or a closed street and taken away
                    the same night.
                  </p>

                  <p className={`${s.price} ${s.priceHi}`}>
                    <span className={s.priceFrom}>Starting at</span>
                    <span className={s.priceFig}>$6,900</span>
                  </p>

                  <p className={s.pkgCount}>
                    <Counter to={6} /> <span>inclusions</span>
                  </p>

                  <div className={s.pkgActions}>
                    <Magnetic strength={0.25}>
                      <Link className="btn btn--primary" href="/corporate">
                        Request an Event Proposal
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- spec sheet -- */}
      <section className={s.spec} aria-labelledby="spec-title">
        <div className="container">
          <div className={s.specHead}>
            <div>
              <p className="eyebrow">Line by line</p>
              <h2 id="spec-title" className={s.specTitle}>
                What you get, and what you don&apos;t.
              </h2>
            </div>
            <p className={s.specNote}>
              Same list, both packages. Nothing hidden in a footnote — if it
              isn&apos;t marked, we don&apos;t bring it.
            </p>
          </div>

          <Reveal y={16}>
            <SpecSheet />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ The Works -- */}
      <section className={s.works} aria-labelledby="works-title">
        <Marquee speed={32} className={s.worksMarquee}>
          <span className={s.worksTicker}>
            The Works — DJ entertainment — Event lighting — Available with both
            packages —&nbsp;
          </span>
        </Marquee>

        <div className="container">
          <div className={s.worksGrid}>
            <Reveal className={s.worksMedia}>
              <Image
                src="/img/lights-01.jpg"
                alt="Event lighting and DJ setup glowing warm against a dark venue"
                width={1800}
                height={1200}
                sizes="(max-width: 899px) 92vw, 46vw"
                className={s.worksImg}
              />
            </Reveal>

            <Reveal delay={0.1} className={s.worksText}>
              <p className="eyebrow">Add-on</p>
              <h2 id="works-title" className={s.worksTitle}>
                The Works
              </h2>
              <p className={s.worksBody}>
                DJ entertainment and event lighting. It is the difference
                between a rink in a parking lot and a room people do not want to
                leave. Available with both packages, quoted per event.
              </p>
              <p className={`${s.price} ${s.priceInline}`}>
                <span className={s.priceFrom}>Starting at</span>
                <span className={s.priceFig}>$400</span>
              </p>
              <p className={s.worksMeta}>Quoted per event on scope</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- requirements -- */}
      <section className={s.req} aria-labelledby="req-title">
        <div className="container">
          <div className={s.reqHead}>
            <p className="eyebrow">Booking requirements</p>
            <h2 id="req-title" className={s.reqTitle}>
              Three things to know before you book.
            </h2>
          </div>

          <Stagger gap={0.1} className={s.reqList}>
            {REQUIREMENTS.map((r) => (
              <Reveal key={r.n} className={s.reqItem}>
                <p className={s.reqNum}>{r.n}</p>
                <h3 className={s.reqItemTitle}>{r.title}</h3>
                <p className={s.reqBody}>{r.body}</p>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------------------------------------------------- rain clause -- */}
      <section className={s.rain} aria-labelledby="rain-title">
        <div className="container">
          <div className={s.rainGrid}>
            <div className={s.rainHead}>
              <span className={s.rainIcon} aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  focusable="false"
                >
                  <path d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25" />
                  <line x1="8" y1="16" x2="8.01" y2="21" />
                  <line x1="12" y1="18" x2="12.01" y2="23" />
                  <line x1="16" y1="16" x2="16.01" y2="21" />
                </svg>
              </span>
              <h2 id="rain-title" className={s.rainTitle}>
                Rain Clause &amp; Weather Liability
              </h2>
              <p className={s.rainNote}>
                Outdoor events carry weather risk. These are the terms, stated
                plainly, so there is nothing to argue about on the day.
              </p>
            </div>

            <ol className={s.rainList}>
              {RAIN_CLAUSE.map((line, i) => (
                <li className={s.rainItem} key={line}>
                  <span className={s.rainNum} aria-hidden="true">
                    {`0${i + 1}`}
                  </span>
                  <span className={s.rainText}>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ CTA -- */}
      <section className={s.cta}>
        <div className="container">
          <div className={s.ctaInner}>
            <h2 className={s.ctaTitle}>
              Tell us the date and the surface. We&apos;ll tell you what it
              takes.
            </h2>
            <div className={s.ctaActions}>
              <Magnetic strength={0.25}>
                <Link className="btn btn--primary" href="/corporate">
                  Request an Event Proposal
                </Link>
              </Magnetic>
              <Link className="btn btn--ghost" href="/gallery">
                See past events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
