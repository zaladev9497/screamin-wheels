"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROPOSAL_OPTIONS } from "./ProposalChoice";
import styles from "./Navbar.module.css";

type NavItem = { href: string; label: string; index: string };

// Exactly the four tabs the design doc lists, in its order. There is no Home
// tab: the logo links home.
const LINKS: NavItem[] = [
  { href: "/packages", label: "Packages", index: "01" },
  { href: "/corporate", label: "Corporate & Community", index: "02" },
  { href: "/popup", label: "Pop-Up", index: "03" },
  { href: "/gallery", label: "Gallery", index: "04" },
];

const MENU_ID = "swb-primary-menu";
const PROPOSAL_MENU_ID = "swb-proposal-menu";

function isCurrent(pathname: string, href: string) {
  // The Wix static export serves flat files (/corporate.html), so normalise
  // the extension away before comparing against the canonical route. No-op
  // on Next.js hosting, where the pathname never carries one.
  const path = pathname.replace(/(?:\/index)?\.html$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

function ChevronIcon() {
  return (
    <svg
      className={styles.ctaIcon}
      width="11"
      height="7"
      viewBox="0 0 11 7"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1 1.25 5.5 5.75 10 1.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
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
      width="17"
      height="17"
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

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const proposalRef = useRef<HTMLLIElement | null>(null);
  const proposalButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  /* --- scroll: condense, hide-on-down / show-on-up, reading progress ------
     One rAF-throttled listener. Progress is written straight to a custom
     property so it never triggers a React render. */
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty(
        "--nav-progress",
        max > 0 ? String(Math.min(1, Math.max(0, y / max))) : "0",
      );

      setScrolled(y > 24);

      const delta = y - last;
      if (Math.abs(delta) > 8) {
        setHidden(delta > 0 && y > 300);
        last = y;
      }
      if (y <= 300) setHidden(false);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* --- close the overlay and the proposal menu whenever the route changes -
     Adjusted during render rather than in an effect, so the closed state
     lands in the same render as the new route (no extra cascading render). */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
    setProposalOpen(false);
  }

  /* --- close when the viewport crosses the mobile breakpoint ------------- */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
      else setProposalOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* --- proposal dropdown: close on outside press or Escape --------------- */
  useEffect(() => {
    if (!proposalOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!proposalRef.current?.contains(event.target as Node)) {
        setProposalOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setProposalOpen(false);
      proposalButtonRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [proposalOpen]);

  /* --- body scroll lock while the overlay is open ------------------------ */
  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const barWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (barWidth > 0) body.style.paddingRight = `${barWidth}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [open]);

  /* --- Escape to close + focus trap -------------------------------------- */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      const toggle = toggleRef.current;
      if (!panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const items = toggle ? [toggle, ...focusables] : focusables;
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !items.includes(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  /* --- move focus into the overlay once it has opened -------------------- */
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => firstLinkRef.current?.focus(), 140);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={styles.header}
        data-scrolled={scrolled}
        data-hidden={hidden && !open && !proposalOpen}
        data-open={open}
      >
        <nav aria-label="Primary" className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label="Screamin' Wheels and Blades — home">
            <Image
              src="/img/logo-dark.png"
              alt="Screamin' Wheels and Blades"
              width={400}
              height={140}
              priority
              className={styles.brandMark}
            />
            <span className={styles.brandTag} aria-hidden="true">
              <span>Mobile Roller Rink</span>
              <span>Charlotte, NC</span>
            </span>
          </Link>

          <ul className={styles.nav}>
            {LINKS.map((link) => {
              const current = isCurrent(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.link}
                    data-active={current}
                    aria-current={current ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {/* "Request an Event Proposal" with one option per event type,
                as the design doc asks. A disclosure, not an ARIA menu: two
                plain links that Tab reaches in order. */}
            <li
              ref={proposalRef}
              className={styles.proposal}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setProposalOpen(false);
                }
              }}
            >
              <button
                ref={proposalButtonRef}
                type="button"
                className={styles.cta}
                aria-expanded={proposalOpen}
                aria-controls={PROPOSAL_MENU_ID}
                onClick={() => setProposalOpen((value) => !value)}
              >
                <span className={styles.ctaLong}>Request an Event Proposal</span>
                <span className={styles.ctaShort}>Request a Proposal</span>
                <ChevronIcon />
              </button>

              <div
                id={PROPOSAL_MENU_ID}
                className={styles.proposalMenu}
                data-open={proposalOpen}
                inert={!proposalOpen}
              >
                <p className={styles.proposalLabel}>Choose your event</p>
                <ul className={styles.proposalList}>
                  {PROPOSAL_OPTIONS.map((option) => (
                    <li key={option.href}>
                      <Link
                        href={option.href}
                        className={styles.proposalOption}
                        onClick={() => setProposalOpen(false)}
                      >
                        <span className={styles.proposalName}>
                          {option.label}
                        </span>
                        <span className={styles.proposalPrice}>
                          From {option.price}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => (open ? closeMenu(false) : setOpen(true))}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className={`${styles.bar} ${styles.bar1}`} aria-hidden="true" />
            <span className={`${styles.bar} ${styles.bar2}`} aria-hidden="true" />
          </button>

          <span className={styles.progress} aria-hidden="true" />
        </nav>
      </header>

      <div
        id={MENU_ID}
        ref={panelRef}
        className={styles.overlay}
        data-open={open}
        data-lenis-prevent
        inert={!open}
      >
        <p className={styles.overlayEyebrow}>Menu</p>

        <ul className={styles.mList}>
          {LINKS.map((link, i) => {
            const current = isCurrent(pathname, link.href);
            return (
              <li key={link.href} className={styles.mItem}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  className={styles.mLink}
                  data-active={current}
                  aria-current={current ? "page" : undefined}
                  style={{ "--i": i } as React.CSSProperties}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.mIndex}>{link.index}</span>
                  <span className={styles.mLabel}>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.mFoot}>
          <p id="swb-mobile-proposal" className={styles.mCtaLabel}>
            Request an Event Proposal
          </p>
          <div
            className={styles.mCtas}
            role="group"
            aria-labelledby="swb-mobile-proposal"
          >
            {PROPOSAL_OPTIONS.map((option, i) => (
              <Link
                key={option.href}
                href={option.href}
                className={`btn ${i === 0 ? "btn--primary" : "btn--ghost"} ${styles.mCta}`}
                onClick={() => setOpen(false)}
              >
                {option.label}
              </Link>
            ))}
          </div>

          <div className={styles.mMeta}>
            <span className={styles.mMetaText}>
              Charlotte, NC — Serving the Carolinas
            </span>
            <div className={styles.mSocials}>
              <a
                href="https://www.instagram.com/popupandroll/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mSocial}
                aria-label="Screamin' Wheels and Blades on Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/screaminwheels.and.blades/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mSocial}
                aria-label="Screamin' Wheels and Blades on Facebook (opens in a new tab)"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
