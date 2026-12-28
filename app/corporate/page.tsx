import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Counter,
  Magnetic,
  Parallax,
  Reveal,
  SplitText,
  Stagger,
} from "@/app/components/motion";
import GhlForm from "@/app/components/GhlForm";
import styles from "./corporate.module.css";

export const metadata: Metadata = {
  title: "Corporate & Community Skating Experience",
  description:
    "A professionally staffed mobile roller rink brought to your site in Charlotte and across the Carolinas. Flooring, fencing, transport, setup, breakdown and skates for every age. Starting at $6,900.",
};

/* -----------------------------------------------------------------------------
   /corporate — the premium package.
   Art direction: a dossier. Ruled, indexed, left-weighted, mono metadata,
   tall columns of photography bleeding off the right edge. It should read
   like a production company's capability document, not a landing page.
   -------------------------------------------------------------------------- */

const BUILD = [
  {
    label: "Mobile roller rink flooring",
    note: "The skating surface itself — trucked in, levelled and laid on your site.",
  },
  {
    label: "Crowd-control fencing",
    note: "A defined perimeter, so skaters, spectators and everyone else stay where they should.",
  },
  {
    label: "Equipment transportation",
    note: "Rink, fencing, booth and skates. On our trucks, on our schedule.",
  },
  {
    label: "Rink setup and breakdown",
    note: "Our crew builds it before doors and clears the site after. Your team lifts nothing.",
  },
  {
    label: "Staffed skate rental booth",
    note: "Attendants sizing, fitting and swapping skates for the length of the session.",
  },
  {
    label: "Youth and adult rental skates",
    note: "Sizes for kids through grown-ups, included. Nobody has to bring their own.",
  },
];

const AUDIENCE = [
  {
    who: "Corporate and employee events",
    why: "Something your people actually talk about on Monday.",
  },
  {
    who: "Parks & Recreation and municipalities",
    why: "Programming that works for a whole community, not one age bracket.",
  },
  {
    who: "Universities and colleges",
    why: "Orientation, homecoming, spring weekend — capacity without booking a venue.",
  },
  {
    who: "Large HOAs and community events",
    why: "One afternoon that gets neighbours out of their houses and talking.",
  },
  {
    who: "Nonprofits and sponsored festivals",
    why: "A sponsor-friendly draw that photographs well and keeps people on site.",
  },
];

export default function CorporatePage() {
  return (
    <main className={styles.page}>
      {/* ================================================================
          HERO — asymmetric. Type left, a tall drone column right.
          ============================================================= */}
      <section
        className={styles.hero}
        aria-label="Corporate and Community Skating Experience"
      >
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroType}>
            {/* Title and tagline are Carmen's 2027 one-pager, verbatim. */}
            <SplitText
              as="h1"
              className={styles.title}
              text="Corporate & Community Skating Experience"
            />

            <Reveal delay={0.12}>
              <p className={styles.tagline}>
                Premium mobile roller skating events
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className={styles.lede}>
                <b>We build the rink where your people already are.</b> A
                professionally staffed mobile roller rink, delivered to your
                parking lot, quad, park or plaza. We bring the floor, the
                fencing, the booth and the skates. You bring the people.
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className={styles.heroCtas}>
                <Magnetic strength={0.25}>
                  <Link href="#proposal" className="btn btn--primary">
                    Request an Event Proposal
                  </Link>
                </Magnetic>
                <Link href="#build" className={styles.textLink}>
                  What&apos;s included
                  <span aria-hidden="true">↓</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <dl className={styles.dossier}>
                <div>
                  <dt>Format</dt>
                  <dd>2, 4 or 6 hours</dd>
                </div>
                <div>
                  <dt>Service area</dt>
                  <dd>Charlotte + 3-hour radius</dd>
                </div>
                <div>
                  <dt>Typical cadence</dt>
                  <dd>Twice a year — spring &amp; fall</dd>
                </div>
                <div className={styles.dossierPrice}>
                  <dt>Starting at</dt>
                  <dd data-numeric>$6,900</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className={styles.heroMedia}>
            <Parallax speed={0.12} className={styles.heroFigure}>
              <Image
                src="/img/hero.jpg"
                alt="Aerial view of a Screamin' Wheels and Blades mobile roller rink set up outdoors, skaters circling inside the fenced perimeter."
                width={600}
                height={600}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className={styles.heroImg}
              />
            </Parallax>
            <p className={styles.heroCaption}>
              <span aria-hidden="true">Fig. 01 — </span>
              Full rink build, Charlotte NC
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          STATEMENT — Carmen's own line, set as editorial display type.
          ============================================================= */}
      <section className={styles.statement} aria-labelledby="corp-statement">
        <div className={`container ${styles.statementInner}`}>
          <Reveal>
            <h2 id="corp-statement" className={styles.statementQuote}>
              It&apos;s a <em>VIBE</em>! We bring the excitement to YOU!
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={styles.statementSide}>
            <p>
              Bring people together with a professionally staffed mobile roller
              rink. Designed for memorable corporate and community events. Not
              a rental, not a drop-off — a crewed experience that runs from the
              moment doors open until the last pair of skates comes back to the
              booth.
            </p>
            <p className={styles.statementSig}>
              Carmen Scott — Founder, Screamin&apos; Wheels &amp; Blades
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          BUILD — what's included. Indexed rows on hairlines, not chips.
          ============================================================= */}
      <section id="build" className={styles.build} aria-labelledby="corp-build">
        <div className={`container ${styles.buildInner}`}>
          <div className={styles.buildHead}>
            <Reveal className={styles.buildIntro}>
              <h2 id="corp-build" className={styles.sectionTitle}>
                Everything that comes off the truck
              </h2>
              <p className={styles.sectionLede}>
                Six line items, and no reduced version of them. The rink that
                arrives for a 250-person employee day is the same rink that
                arrives for a city festival.
              </p>
            </Reveal>

            <Reveal delay={0.12} className={styles.buildAside}>
              <Image
                src="/img/skate-detail-02.jpg"
                alt="Rows of rental skates lined up by size, ready at the booth."
                width={1600}
                height={1067}
                sizes="(max-width: 1024px) 100vw, 30vw"
                className={styles.buildAsideImg}
              />
              <p className={styles.buildAsideCap}>
                Youth and adult sizes, included in every build.
              </p>
            </Reveal>
          </div>

          <Stagger className={styles.buildList} gap={0.06}>
            {BUILD.map((item, i) => (
              <Reveal key={item.label}>
                <div className={styles.buildRow}>
                  <span className={styles.buildNum} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.buildLabel}>{item.label}</h3>
                  <p className={styles.buildNote}>{item.note}</p>
                </div>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ================================================================
          PROOF — full-bleed photograph, counters, one short testimonial.
          ============================================================= */}
      <section className={styles.proof} aria-labelledby="corp-proof">
        <div className={styles.proofMedia} aria-hidden="true">
          <Image
            src="/img/crowd-01.jpg"
            alt=""
            width={1600}
            height={1067}
            sizes="100vw"
            className={styles.proofImg}
          />
        </div>

        <div className={`container ${styles.proofInner}`}>
          <h2 id="corp-proof" className="sr-only">
            Why organizations rebook
          </h2>

          <Stagger className={styles.stats} gap={0.08}>
            <Reveal>
              <div className={styles.stat}>
                <span className={styles.statFig} data-numeric>
                  <Counter to={6} suffix=" yrs" />
                </span>
                <span className={styles.statLabel}>
                  Longest running organizational partnership
                </span>
              </div>
            </Reveal>
            <Reveal>
              <div className={styles.stat}>
                <span className={styles.statFig} data-numeric>
                  1st
                </span>
                <span className={styles.statLabel}>
                  Female, Black-owned mobile roller rink in Charlotte
                </span>
              </div>
            </Reveal>
            <Reveal>
              <div className={styles.stat}>
                <span className={styles.statFig} data-numeric>
                  <Counter to={3} suffix=" hr" />
                </span>
                <span className={styles.statLabel}>
                  Drive radius served from Charlotte
                </span>
              </div>
            </Reveal>
          </Stagger>

          <Reveal delay={0.1}>
            <figure className={styles.quote}>
              <blockquote>
                They communicate clearly, follow through, and take the time to
                understand what we&apos;re trying to create and who we&apos;re
                creating it for. &hellip; When we call Screamin&apos; Wheels
                &amp; Blades, I know we&apos;ll be in good hands, and I know
                we&apos;ll enjoy working together. That&apos;s why we keep
                calling.
              </blockquote>
              <figcaption>
                Winston Robinson
                <span>Founder &amp; Executive Director, Applesauce Group</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          AUDIENCE — a roster, with a reason per line.
          ============================================================= */}
      <section className={styles.audience} aria-labelledby="corp-audience">
        <div className={`container ${styles.audienceInner}`}>
          <div className={styles.audienceList}>
            <Reveal>
              <h2 id="corp-audience" className={styles.sectionTitle}>
                Who books this
              </h2>
            </Reveal>

            <Stagger className={styles.roster} gap={0.06}>
              {AUDIENCE.map((row, i) => (
                <Reveal key={row.who}>
                  <div className={styles.rosterRow}>
                    <span className={styles.rosterNum} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className={styles.rosterText}>
                      <h3 className={styles.rosterWho}>{row.who}</h3>
                      <p className={styles.rosterWhy}>{row.why}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.14} className={styles.audienceMedia}>
            <Parallax speed={0.09}>
              <Image
                src="/img/corporate-01.jpg"
                alt="Adults at an outdoor company gathering, talking and laughing in the late afternoon light."
                width={1600}
                height={1067}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className={styles.audienceImg}
              />
            </Parallax>
            <p className={styles.audienceNote}>
              Most organizations that book us come back — usually spring and
              fall, often the same week each year.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          THE WORKS — optional upgrade.
          ============================================================= */}
      <section className={styles.works} aria-labelledby="corp-works">
        <div className={styles.worksWash} aria-hidden="true">
          <Image
            src="/img/lights-01.jpg"
            alt=""
            width={1600}
            height={1067}
            sizes="100vw"
            className={styles.worksImg}
          />
        </div>
        <div className={`container ${styles.worksInner}`}>
          <Reveal className={styles.worksHead}>
            <h2 id="corp-works" className={styles.worksTitle}>
              The Works
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={styles.worksBody}>
            <p>
              DJ entertainment and event lighting, run by people who know how a
              rink session is paced. It takes an afternoon activity and holds
              the crowd through to dark.
            </p>
            <p className={styles.worksPrice}>
              <span>Starting at</span>
              <strong data-numeric>$400</strong>
              <span>quoted on event scope and availability</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          INVESTMENT — the price as display typography.
          ============================================================= */}
      <section className={styles.price} aria-labelledby="corp-price">
        <div className={`container ${styles.priceInner}`}>
          <div className={styles.priceFigure}>
            <Reveal y={16}>
              <p className={styles.priceFrom}>Experiences starting at</p>
              <p className={styles.priceNum} data-numeric>
                $6,900
              </p>
              <p className={styles.priceUnit}>
                Charlotte-area events · 2 to 6 hours · everything above included
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className={styles.priceTerms}>
            <h2 id="corp-price" className={styles.priceTermsTitle}>
              Before you request
            </h2>
            <ul>
              <li>
                <span className={styles.termKey}>Location</span>
                You provide an approved, suitable event location. We help you
                assess it on the call.
              </li>
              <li>
                <span className={styles.termKey}>Pricing basis</span>
                Pricing is based on Charlotte-area events.
              </li>
              <li>
                <span className={styles.termKey}>Travel</span>
                Additional transportation and service fees apply outside
                Charlotte.
              </li>
              <li>
                <span className={styles.termKey}>Final figure</span>
                Hours, site and headcount move the number. We talk it through on
                a call rather than emailing you a quote.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          FORM
          ============================================================= */}
      <section id="proposal" className={styles.form} aria-labelledby="corp-form">
        <div className={`container ${styles.formInner}`}>
          <div className={styles.formMark} aria-hidden="true">
            <Image
              src="/img/skate-detail-01.jpg"
              alt=""
              width={1600}
              height={1067}
              sizes="(max-width: 1024px) 100vw, 28vw"
              className={styles.formMarkImg}
            />
          </div>
          <div className={styles.formBody}>
            <h2 id="corp-form" className="sr-only">
              Request an event proposal
            </h2>
            <GhlForm
              formId="LupQolT9UtVgBCUIe0jC"
              formName="SWB - corporate event proposal"
              height={820}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
