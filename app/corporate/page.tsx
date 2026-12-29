import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import GhlForm from "@/app/components/GhlForm";
import styles from "./corporate.module.css";

export const metadata: Metadata = {
  title: "Corporate & Community Skating Experience",
  description:
    "A fully staffed mobile roller rink for company events, campuses and community festivals in Charlotte, NC. We bring the floor, fencing, skates and crew. Starting at $6,900. Request an event proposal.",
};

/* -----------------------------------------------------------------------------
   /corporate — request page for the Corporate & Community Skating Experience.
   Built to convert: a short intro, then the proposal form straight away, then
   the details for anyone who wants to read before they ask.
   -------------------------------------------------------------------------- */

const INCLUDED = [
  {
    label: "Mobile roller rink flooring",
    note: "A real skating floor, laid out right on your site.",
  },
  {
    label: "Crowd-control fencing",
    note: "Keeps skaters on the floor and onlookers safely outside it.",
  },
  {
    label: "Equipment transportation",
    note: "We haul everything in and take it all home again.",
  },
  {
    label: "Rink setup and breakdown",
    note: "Our crew builds it before guests arrive and clears it after.",
  },
  {
    label: "Staffed skate rental booth",
    note: "Our team sizes and hands out skates for the whole event.",
  },
  {
    label: "Youth and adult rental skates",
    note: "Sizes for kids and grown-ups, so nobody needs their own.",
  },
];

const AUDIENCE = [
  "Corporate and employee events",
  "Parks & Recreation and city events",
  "Colleges and universities",
  "HOAs and neighborhoods",
  "Nonprofits and festivals",
];

export default function CorporatePage() {
  return (
    <div className={styles.page}>
      {/* Intro: the name, the promise, the price. Then straight to the form. */}
      <section className={styles.intro} aria-labelledby="corp-title">
        <div className={`container ${styles.introInner}`}>
          <h1 id="corp-title" className={styles.title}>
            Corporate &amp; Community Skating Experience
          </h1>
          <p className={styles.lead}>
            <strong>We bring the rink, you bring the people.</strong> A fully
            staffed mobile roller rink for company days, campus events and
            community festivals.
          </p>
          <p className={styles.price}>
            Starting at <strong data-numeric>$6,900</strong> for{" "}
            <span className={styles.nowrap}>Charlotte-area events</span>
          </p>
        </div>
      </section>

      <section
        id="proposal"
        className={styles.proposal}
        aria-labelledby="corp-form"
      >
        <div className={`container ${styles.proposalInner}`}>
          <GhlForm
            formId="LupQolT9UtVgBCUIe0jC"
            formName="SWB - corporate event proposal"
            height={820}
            heading="Request an Event Proposal"
            headingId="corp-form"
            intro="Tell us your date, your location and about how many people are coming. We'll put together a proposal for your event."
          />
        </div>
      </section>

      {/* What's included */}
      <section className={styles.included} aria-labelledby="corp-included">
        <div className="container">
          <Reveal>
            <h2 id="corp-included" className={styles.sectionTitle}>
              Everything we bring
            </h2>
          </Reveal>

          <div className={styles.includedGrid}>
            <Reveal className={styles.includedMedia}>
              <Image
                src="/img/hero.jpg"
                alt="Aerial view of a Screamin' Wheels & Blades rink set up in a parking lot, with fencing around the floor and the skate booth alongside."
                width={600}
                height={600}
                sizes="(max-width: 900px) 100vw, 480px"
                className={styles.includedImg}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <ul className={styles.checklist}>
                {INCLUDED.map((item) => (
                  <li key={item.label} className={styles.checkItem}>
                    <span className={styles.checkLabel}>{item.label}</span>
                    <span className={styles.checkNote}>{item.note}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.sizes}>
                Two floor sizes: 30 ft &times; 50 ft for about 30 skaters at a
                time, or 40 ft &times; 60 ft for about 60.
              </p>
            </Reveal>
          </div>

          <Reveal className={styles.works}>
            <h3 className={styles.worksTitle}>Add The Works</h3>
            <p className={styles.worksText}>
              A DJ and event lighting to keep the energy up from the first lap
              to the last. Starting at <strong data-numeric>$400</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who books it, one client in their own words, and a way back up. */}
      <section className={styles.audience} aria-labelledby="corp-audience">
        <div className={`container ${styles.audienceInner}`}>
          <Reveal>
            <h2 id="corp-audience" className={styles.sectionTitle}>
              Who books the rink
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className={styles.pills}>
              {AUDIENCE.map((who) => (
                <li key={who} className={styles.pill}>
                  {who}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className={styles.quote}>
              <blockquote className={styles.quoteText}>
                &ldquo;When we call Screamin&apos; Wheels &amp; Blades, I know
                we&apos;ll be in good hands, and I know we&apos;ll enjoy working
                together. That&apos;s why we keep calling.&rdquo;
              </blockquote>
              <figcaption className={styles.quoteBy}>
                <strong>Winston Robinson</strong>
                <span>Founder &amp; Executive Director, Applesauce Group</span>
              </figcaption>
            </figure>
          </Reveal>

          <Link href="#proposal" className={`btn btn--primary ${styles.again}`}>
            Request an Event Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}
