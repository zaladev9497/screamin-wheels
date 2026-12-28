import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Magnetic,
  Marquee,
  Parallax,
  Reveal,
  SplitText,
  Stagger,
} from "@/app/components/motion";
import GhlForm from "@/app/components/GhlForm";
import styles from "./popup.module.css";

export const metadata: Metadata = {
  title: "Pop-Up Skate Experience | Screamin' Wheels & Blades",
  description:
    "Our mobile skate rental booth, two attendants and skates for every age, brought to your skate-ready surface in Charlotte. Booth only — no rink flooring. Starting at $2,500.",
};

/* -----------------------------------------------------------------------------
   /popup — the booth-only package.
   Art direction: lighter and kinetic. Soft radii, overlapping tiles, a ticker,
   a flame-washed surface-check panel, tags instead of rules. Same brand as
   /corporate, warmer temperature and faster rhythm.

   The surface requirement is the loudest thing on the page on purpose — it is
   the single biggest source of mismatched expectations for this package.
   -------------------------------------------------------------------------- */

const KIT = [
  {
    label: "Mobile skate rental booth",
    note: "Our booth rolls in, sets up and becomes the hub of your event.",
  },
  {
    label: "Youth and adult skate rentals",
    note: "A full size run, so nobody gets turned away at the counter.",
  },
  {
    label: "Two skate rental attendants",
    note: "Sizing, fitting, swapping and keeping the line moving — all session.",
  },
  {
    label: "Equipment transportation",
    note: "Everything arrives on our truck and leaves on it.",
  },
  {
    label: "Booth setup and breakdown",
    note: "In before your guests, out after them. You don't lift a thing.",
  },
];

const WORKS = [
  "Smooth poured concrete",
  "A sealed gym or hall floor",
  "Well-kept asphalt lots",
  "Sport and tennis courts",
  "Covered pavilions with a hard floor",
];

const DOESNT = [
  "Grass, dirt or mulch",
  "Gravel or loose chip seal",
  "Cracked or crumbling asphalt",
  "Carpet or turf",
  "Anything on a noticeable slope",
];

const FOR = [
  "Large birthday celebrations",
  "Churches and small nonprofits",
  "Community associations",
  "Schools and youth organizations",
  "Private celebrations",
];

const TICKER = [
  "Bring the roll to your event",
  "Booth only — no rink flooring",
  "Youth + adult skates",
  "Two attendants on site",
  "Setup and breakdown included",
];

export default function PopupPage() {
  return (
    <main className={styles.page}>
      {/* ================================================================
          HERO — stacked, overlapping, warm.
          ============================================================= */}
      <section className={styles.hero} aria-label="Pop-Up Skate Experience">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroType}>
            {/* Title, tagline, callout and intro are Carmen's 2027 one-pager,
                verbatim. */}
            <SplitText
              as="h1"
              className={styles.title}
              text="Pop-Up Skate Experience"
            />

            <Reveal delay={0.12}>
              <p className={styles.tagline}>
                Mobile skate rental booth · No rink flooring
              </p>
              <p className={styles.callout}>Bring the Roll to Your Event!</p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className={styles.lede}>
                Transform your existing skate-ready venue into an exciting
                roller-skating experience with our fully staffed mobile skate
                rental booth.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className={styles.heroCtas}>
                <Magnetic strength={0.28}>
                  <Link href="#proposal" className="btn btn--primary">
                    Request an Event Proposal
                  </Link>
                </Magnetic>
                <Link href="#surface" className={styles.surfaceLink}>
                  Will my surface work?
                </Link>
              </div>
            </Reveal>
          </div>

          <div className={styles.heroStack}>
            <Parallax speed={0.1} className={styles.heroMain}>
              <Image
                src="/img/motion-01.jpg"
                alt="A skater mid-stride, wheels blurred with speed."
                width={1600}
                height={1067}
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className={styles.heroMainImg}
              />
            </Parallax>

            <Parallax speed={-0.06} className={styles.heroInset}>
              <Image
                src="/img/wheels.jpg"
                alt="Close-up of a pair of rental skates from the booth."
                width={600}
                height={600}
                sizes="(max-width: 1024px) 40vw, 18vw"
                className={styles.heroInsetImg}
              />
            </Parallax>

            <div className={styles.priceTag}>
              <span>From</span>
              <strong data-numeric>$2,500</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          TICKER
          ============================================================= */}
      <div className={styles.ticker}>
        <Marquee
          speed={46}
          gap={0}
          fade
          label="What the Pop-Up Skate Experience includes"
        >
          {TICKER.map((line) => (
            <span key={line} className={styles.tickerItem}>
              {line}
              <span className={styles.tickerMark} aria-hidden="true">
                ✳
              </span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ================================================================
          SURFACE — the one requirement. Loudest block on the page.
          ============================================================= */}
      <section
        id="surface"
        className={styles.surface}
        aria-labelledby="popup-surface"
      >
        <div className={styles.surfaceWash} aria-hidden="true">
          <Image
            src="/img/venue-01.jpg"
            alt=""
            width={1600}
            height={1067}
            sizes="100vw"
            className={styles.surfaceWashImg}
          />
        </div>

        <div className={`container ${styles.surfaceInner}`}>
          <Reveal className={styles.surfaceHead}>
            <p className={styles.surfaceFlag}>Read this first</p>
            <h2 id="popup-surface" className={styles.surfaceTitle}>
              The one thing we don&apos;t bring is the floor.
            </h2>
            <p className={styles.surfaceLede}>
              This package is the booth, not the rink. You provide a suitable,
              skate-ready surface — something smooth, hard, flat and in good
              repair. Get that right and everything else is on us.
            </p>
          </Reveal>

          <div className={styles.surfaceCols}>
            <Reveal delay={0.08} className={styles.surfaceColYes}>
              <h3>
                <span className={styles.surfaceColMark} aria-hidden="true">
                  ✓
                </span>
                Skate-ready
              </h3>
              <ul>
                {WORKS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16} className={styles.surfaceColNo}>
              <h3>
                <span className={styles.surfaceColMark} aria-hidden="true">
                  ✕
                </span>
                Not skate-ready
              </h3>
              <ul>
                {DOESNT.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className={styles.surfaceOut}>
              <p>
                Not sure which one you have? Say so in your request and
                we&apos;ll tell you straight.
              </p>
              <p className={styles.surfaceOutAlt}>
                No suitable surface at all?{" "}
                <Link href="/corporate" className={styles.surfaceOutLink}>
                  We bring our own rink flooring with the Corporate &amp;
                  Community Experience
                  <span aria-hidden="true"> →</span>
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          KIT — what rolls up. Staggered tiles, deliberately uneven.
          ============================================================= */}
      <section className={styles.kit} aria-labelledby="popup-kit">
        <div className={`container ${styles.kitInner}`}>
          <Reveal className={styles.kitHead}>
            <h2 id="popup-kit" className={styles.kitTitle}>
              Five things arrive. Nothing else is asked of you.
            </h2>
          </Reveal>

          <Stagger className={styles.kitGrid} gap={0.07}>
            {KIT.map((item, i) => (
              <Reveal key={item.label}>
                <article className={styles.tile}>
                  <span className={styles.tileNum} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.tileLabel}>{item.label}</h3>
                  <p className={styles.tileNote}>{item.note}</p>
                </article>
              </Reveal>
            ))}

            <Reveal>
              <figure className={styles.tilePhoto}>
                <Image
                  src="/img/skate-detail-01.jpg"
                  alt="A single roller skate photographed close up in low, warm light."
                  width={1600}
                  height={1067}
                  sizes="(max-width: 760px) 100vw, 40vw"
                  className={styles.tilePhotoImg}
                />
                <figcaption>
                  Booth only — the rink floor stays on the other truck.
                </figcaption>
              </figure>
            </Reveal>
          </Stagger>
        </div>
      </section>

      {/* ================================================================
          WHO IT'S FOR — tags, not a grid of cards.
          ============================================================= */}
      <section className={styles.who} aria-labelledby="popup-who">
        <div className={`container ${styles.whoInner}`}>
          <Reveal className={styles.whoMedia}>
            <Image
              src="/img/crowd-02.jpg"
              alt="A group of friends and family celebrating together outdoors."
              width={1600}
              height={1067}
              sizes="(max-width: 980px) 100vw, 44vw"
              className={styles.whoImg}
            />
          </Reveal>

          <div className={styles.whoText}>
            <Reveal>
              <h2 id="popup-who" className={styles.whoTitle}>
                Mostly one-offs. Always memorable.
              </h2>
              <p className={styles.whoLede}>
                The pop-up is built for the day you only get once — a
                sixteenth, a church family day, the block party people still
                bring up next summer.
              </p>
            </Reveal>

            <Stagger className={styles.tags} gap={0.05}>
              {FOR.map((tag, i) => (
                <Reveal key={tag}>
                  <span className={styles.tag}>
                    <span className={styles.tagIndex} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {tag}
                  </span>
                </Reveal>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ================================================================
          PRICE — display typography, composed against a photo edge.
          ============================================================= */}
      <section className={styles.price} aria-labelledby="popup-price">
        <div className={`container ${styles.priceInner}`}>
          <div className={styles.priceBlock}>
            <Reveal y={14}>
              <p className={styles.priceFrom}>Experiences starting at</p>
              <p className={styles.priceNum} data-numeric>
                $2,500
              </p>
              <p className={styles.priceLine}>
                A mobile rental booth experience for your existing venue.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className={styles.priceTerms}>
            <h2 id="popup-price" className={styles.priceTermsTitle}>
              Booking requirements
            </h2>
            <ul>
              <li>You provide a suitable, skate-ready surface.</li>
              <li>Pricing is based on Charlotte-area events.</li>
              <li>
                Additional transportation and service fees apply outside
                Charlotte.
              </li>
              <li>
                Hours, headcount and location shift the final figure — we talk
                it through on a short call.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          FORM
          ============================================================= */}
      <section
        id="proposal"
        className={styles.form}
        aria-labelledby="popup-form"
      >
        <div className={`container ${styles.formInner}`}>
          <h2 id="popup-form" className="sr-only">
            Request an event proposal
          </h2>
          <div className={styles.formCard}>
            <GhlForm
              formId="WrAfDCPvnXHkc9ynqazJ"
              formName="SWB - pop-up skate request"
              height={820}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
