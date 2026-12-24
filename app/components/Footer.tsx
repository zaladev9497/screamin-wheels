import Image from "next/image";
import Link from "next/link";
import { Marquee, Reveal } from "@/app/components/motion";
import styles from "./Footer.module.css";

const EXPERIENCES = [
  { href: "/corporate", label: "Corporate & Community" },
  { href: "/popup", label: "Pop-Up Skate" },
  { href: "/packages", label: "Compare Packages" },
];

const COMPANY = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
];

const TICKER = [
  "Mobile Roller Rink",
  "Charlotte, NC",
  "Corporate & Community",
  "Pop-Up Skate",
  "Serving the Carolinas",
  "Est. Charlotte",
];

function Star() {
  return (
    <svg
      className={styles.tickerStar}
      width="9"
      height="9"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 0v10M0 5h10M1.5 1.5l7 7M8.5 1.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14.8 21.5v-8.2h2.8l.5-3.3h-3.3V7.9c0-.95.3-1.6 1.7-1.6h1.8V3.35A24 24 0 0 0 15.6 3.2c-2.6 0-4.4 1.6-4.4 4.5V10H8.4v3.3h2.8v8.2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      {/* ------------------------------------------------ closing CTA band */}
      <section className={styles.band} aria-labelledby="footer-cta-title">
        <div className={`container ${styles.bandInner}`}>
          <div>
            <Reveal>
              <p className={`eyebrow ${styles.bandEyebrow}`}>
                Book the 2027 season
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="footer-cta-title" className={styles.bandTitle}>
                We bring the rink.
                <br />
                <em>You bring the people.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className={styles.bandCopy}>
                Tell us the date, the space and roughly how many skaters.
                Carmen and the crew will come back with a proposal built
                around your event — not a rate sheet.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className={styles.bandActions}>
                <Link href="/corporate" className="btn btn--primary">
                  Request an Event Proposal
                </Link>
                <Link href="/packages" className="btn btn--ghost">
                  Compare the two packages
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={18}>
            <div className={styles.rail}>
              <div className={styles.railRow}>
                <span className={styles.railLabel}>
                  Corporate &amp; Community
                </span>
                <span className={styles.railPrice} data-numeric>
                  $6,900
                </span>
              </div>
              <div className={styles.railRow}>
                <span className={styles.railLabel}>Pop-Up Skate</span>
                <span className={styles.railPrice} data-numeric>
                  $2,500
                </span>
              </div>
              <p className={styles.railNote}>
                Starting prices — every event is quoted on its own
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- ticker */}
      <div className={styles.ticker} aria-hidden="true">
        <Marquee speed={34}>
          <span className={styles.tickerTrack}>
            {TICKER.map((item) => (
              <span key={item} className={styles.tickerItem}>
                {item}
                <Star />
              </span>
            ))}
          </span>
        </Marquee>
      </div>

      {/* ------------------------------------------------------- footer */}
      <footer className={styles.footer}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.brand}>
            <Image
              src="/img/logo-dark.png"
              alt="Screamin' Wheels and Blades"
              width={400}
              height={140}
              className={styles.brandMark}
            />
            <p className={styles.brandLine}>
              <strong>
                Charlotte&apos;s first female, Black-owned mobile roller rink.
              </strong>{" "}
              We roll the floor in, staff the booth, and hand out the skates —
              you get an event people talk about all year.
            </p>
            <div className={styles.socials}>
              <a
                href="https://www.instagram.com/popupandroll/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                aria-label="Screamin' Wheels and Blades on Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/screaminwheels.and.blades/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                aria-label="Screamin' Wheels and Blades on Facebook (opens in a new tab)"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <nav aria-labelledby="footer-experiences">
            <h2 id="footer-experiences" className={styles.colTitle}>
              Experiences
            </h2>
            <ul className={styles.colList}>
              {EXPERIENCES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.colLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className={styles.colTitle}>
              Company
            </h2>
            <ul className={styles.colList}>
              {COMPANY.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.colLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colTitle}>Contact</h2>
            <ul className={styles.colList}>
              <li>
                <Link href="/corporate" className={styles.colLink}>
                  Request a Proposal
                </Link>
              </li>
              <li>
                <address className={styles.colMeta}>Charlotte, NC</address>
              </li>
              <li>
                <span className={styles.colMetaMono}>
                  screaminwheelsblades.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bigmark} aria-hidden="true">
          <svg
            className={`${styles.bigmarkSvg} ${styles.bigmarkWide}`}
            viewBox="0 0 1200 96"
            preserveAspectRatio="xMinYMax meet"
            focusable="false"
          >
            <text
              className={styles.bigmarkText}
              x="0"
              y="100"
              textLength="1200"
              lengthAdjust="spacing"
            >
              SCREAMIN&apos; WHEELS &amp; BLADES
            </text>
          </svg>

          <svg
            className={`${styles.bigmarkSvg} ${styles.bigmarkStack}`}
            viewBox="0 0 600 288"
            preserveAspectRatio="xMinYMax meet"
            focusable="false"
          >
            <text
              className={styles.bigmarkText}
              x="0"
              y="100"
              textLength="600"
              lengthAdjust="spacing"
            >
              SCREAMIN&apos;
            </text>
            <text
              className={styles.bigmarkText}
              x="0"
              y="200"
              textLength="600"
              lengthAdjust="spacing"
            >
              WHEELS &amp;
            </text>
            <text
              className={styles.bigmarkText}
              x="0"
              y="300"
              textLength="600"
              lengthAdjust="spacing"
            >
              BLADES
            </text>
          </svg>
        </div>

        <div className={styles.bottom}>
          <div className={`container ${styles.bottomInner}`}>
            <span>&copy; 2027 Screamin&apos; Wheels and Blades LLC</span>
            <span>Charlotte, NC &bull; Serving the Carolinas</span>
          </div>
        </div>
      </footer>
    </>
  );
}
