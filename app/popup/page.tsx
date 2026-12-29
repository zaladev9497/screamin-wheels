import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import GhlForm from "@/app/components/GhlForm";
import styles from "./popup.module.css";

export const metadata: Metadata = {
  title: "Pop-Up Skate Experience",
  description:
    "Our staffed mobile skate rental booth, with skates for kids and adults, brought to your smooth, skate-ready space in Charlotte, NC. Great for birthdays, schools and block parties. Starting at $2,500.",
};

/* -----------------------------------------------------------------------------
   /popup — request page for the Pop-Up Skate Experience.
   Intro → "is it right for your event?" → proposal form → what's included.
   Kept short on purpose: a visitor should see in seconds whether it fits.
   -------------------------------------------------------------------------- */

const GREAT_FOR = [
  "Birthday parties",
  "School events",
  "Block parties",
  "Church and community days",
  "Smaller community events",
];

const SURFACES = [
  "Gym and hall floors",
  "Sealed concrete",
  "Tennis and sport courts",
  "Smooth, well-kept parking lots",
];

const INCLUDED = [
  {
    label: "Mobile skate rental booth",
    note: "Our booth sets up at your event and becomes the skate hub.",
  },
  {
    label: "Youth and adult skate rentals",
    note: "A full range of sizes for kids and grown-ups.",
  },
  {
    label: "Two skate rental attendants",
    note: "They size, fit and swap skates so the line keeps moving.",
  },
  {
    label: "Equipment transportation",
    note: "Everything arrives on our truck and leaves on it.",
  },
  {
    label: "Booth setup and breakdown",
    note: "We're ready before your guests arrive and packed up after.",
  },
];

export default function PopupPage() {
  return (
    <div className={styles.page}>
      {/* Intro: name, Carmen's callout, the price. */}
      <section className={styles.intro} aria-labelledby="popup-title">
        <div className={`container ${styles.introInner}`}>
          <h1 id="popup-title" className={styles.title}>
            Pop-Up Skate Experience
          </h1>
          <p className={styles.lead}>
            <strong>Bring the roll to your event!</strong> Our staffed skate
            rental booth turns your smooth, skate-ready space into a roller
            skating party.
          </p>
          <p className={styles.price}>
            Starting at <strong data-numeric>$2,500</strong> for{" "}
            <span className={styles.nowrap}>Charlotte-area events</span>
          </p>
        </div>
      </section>

      {/* Fit check: who it's for, and the one thing the host provides. */}
      <section className={styles.fit} aria-labelledby="popup-fit">
        <div className="container">
          <h2 id="popup-fit" className={styles.sectionTitle}>
            Is the Pop-Up right for your event?
          </h2>

          <div className={styles.fitGrid}>
            <div className={styles.fitCard}>
              <h3 className={styles.fitTitle}>It&apos;s great for</h3>
              <ul className={styles.checklist}>
                {GREAT_FOR.map((item) => (
                  <li key={item} className={styles.checkItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.fitCard}>
              <h3 className={styles.fitTitle}>You provide the space</h3>
              <p className={styles.fitText}>
                A smooth, flat, skate-ready surface, like:
              </p>
              <ul className={styles.checklist}>
                {SURFACES.map((item) => (
                  <li key={item} className={styles.checkItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className={styles.fitNote}>
            Want us to bring the rink floor too? That&apos;s our{" "}
            <Link href="/corporate" className={styles.inlineLink}>
              Corporate &amp; Community Skating Experience
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="proposal"
        className={styles.proposal}
        aria-labelledby="popup-form"
      >
        <div className={`container ${styles.proposalInner}`}>
          <GhlForm
            formId="WrAfDCPvnXHkc9ynqazJ"
            formName="SWB - pop-up skate request"
            height={820}
            heading="Request an Event Proposal"
            headingId="popup-form"
            intro="Tell us your date, your space and about how many skaters. Not sure your surface works? Ask us here and we'll help you check."
          />
        </div>
      </section>

      {/* What's included, then a way back up to the form. */}
      <section className={styles.included} aria-labelledby="popup-included">
        <div className="container">
          <Reveal>
            <h2 id="popup-included" className={styles.sectionTitle}>
              What&apos;s included
            </h2>
          </Reveal>

          <div className={styles.includedGrid}>
            <Reveal className={styles.includedMedia}>
              <Image
                src="/img/event1.jpg"
                alt="A Screamin' Wheels & Blades attendant in a Pop Up and Roll shirt setting out rental skates at the booth."
                width={800}
                height={500}
                sizes="(max-width: 900px) 100vw, 520px"
                className={styles.includedImg}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <ul className={styles.includedList}>
                {INCLUDED.map((item) => (
                  <li key={item.label} className={styles.checkItem}>
                    <span className={styles.checkLabel}>{item.label}</span>
                    <span className={styles.checkNote}>{item.note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className={styles.works}>
            <h3 className={styles.worksTitle}>Add The Works</h3>
            <p className={styles.worksText}>
              Want a DJ and event lighting too? Just mention it in your request.
            </p>
          </Reveal>

          <div className={styles.againWrap}>
            <Link href="#proposal" className="btn btn--primary">
              Request an Event Proposal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
