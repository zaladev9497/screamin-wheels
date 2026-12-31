import Image from "next/image";
import Link from "next/link";
import GhlForm from "./GhlForm";
import ProposalChoice from "./ProposalChoice";
import styles from "./Footer.module.css";

const EXPERIENCES = [
  { href: "/corporate", label: "Corporate & Community Skating Experience" },
  { href: "/popup", label: "Pop-Up Skate Experience" },
];

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
];

function InstagramIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Screamin' Wheels and Blades, home"
        >
          <Image
            src="/img/wheel.png"
            alt=""
            width={568}
            height={369}
            className={styles.wheel}
          />
          <Image
            src="/img/wordmark.png"
            alt="Screamin' Wheels and Blades"
            width={707}
            height={201}
            className={styles.wordmark}
          />
        </Link>
        <ProposalChoice
          id="footer-proposal"
          className={styles.proposal}
          hideLabel
        />
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <p className={styles.slogan}>
            We bring the rink, you bring the people.
          </p>
          <p className={styles.brandLine}>
            Charlotte&apos;s first female, Black-owned mobile roller rink.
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

        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages" className={styles.colTitle}>
            Pages
          </h2>
          <ul className={styles.colList}>
            {PAGES.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.colLink}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              {/* A static file, not a route: a plain <a> so the Wix export
                  leaves the href alone. Opens in the browser's PDF viewer. */}
              <a
                href="/docs/waiver.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.colLink}
                aria-label="Waiver (PDF, opens in a new tab)"
              >
                Waiver
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={styles.colTitle}>Get in Touch</h2>
          <ul className={styles.colList}>
            <li>
              <a href="tel:+17049075359" className={styles.colLink}>
                704-907-5359
              </a>
            </li>
            <li>
              <a
                href="mailto:swb7@screaminwheelsblades.com"
                className={`${styles.colLink} ${styles.email}`}
              >
                swb7@
                <wbr />
                screaminwheelsblades.com
              </a>
            </li>
            <li>
              <address className={styles.colText}>Charlotte, NC</address>
            </li>
          </ul>
        </div>
      </div>

      {/* Newsletter sign-up: GHL form "Website Newsletter Subscriptions".
          Its heading, field and button are styled in GHL's form builder. */}
      <section
        className={`container ${styles.newsletter}`}
        aria-label="Newsletter sign-up"
      >
        <GhlForm
          formId="RBB7Wvr1ujVhPHxOOGBD"
          formName="Website Newsletter Subscriptions"
          height={260}
          plain
          noScriptText="The newsletter sign-up needs JavaScript to load."
        />
      </section>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>&copy; {year} Screamin&apos; Wheels and Blades LLC</p>
        </div>
      </div>
    </footer>
  );
}
