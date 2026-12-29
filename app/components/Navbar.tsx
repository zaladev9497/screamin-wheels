"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROPOSAL_OPTIONS } from "./ProposalChoice";
import styles from "./Navbar.module.css";

type NavItem = { href: string; label: string };

// The four pages, in the design doc's order. There is no Home tab: the logo
// links home.
const LINKS: NavItem[] = [
  { href: "/packages", label: "Packages" },
  { href: "/corporate", label: "Corporate & Community" },
  { href: "/popup", label: "Pop-Up" },
  { href: "/gallery", label: "Gallery" },
];

const MENU_ID = "swb-primary-menu";
const PROPOSAL_MENU_ID = "swb-proposal-menu";

function isCurrent(pathname: string, href: string) {
  // The Wix static export serves flat files (/corporate.html), so normalise
  // the extension away before comparing against the canonical route.
  const path = pathname.replace(/(?:\/index)?\.html$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

function ChevronIcon() {
  return (
    <svg
      className={styles.chevron}
      width="14"
      height="9"
      viewBox="0 0 14 9"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1.5 1.5 7 7l5.5-5.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const proposalRef = useRef<HTMLDivElement | null>(null);
  const proposalButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  /* --- the bar is always there; once the page moves it just gains a soft
     shadow so it separates from the content scrolling underneath. -------- */
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  /* --- close the menu and the proposal dropdown whenever the route changes.
     Adjusted during render so the closed state lands with the new route. */
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
    setProposalOpen(false);
  }

  /* --- close the mobile menu if the window grows past the breakpoint ----- */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1200px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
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

  /* --- lock the page behind the open mobile menu ------------------------- */
  useEffect(() => {
    if (!open) return;
    // Locking <html> as well as <body> also pauses the smooth-scroll
    // library, which watches the root's overflow.
    const root = document.documentElement;
    const { body } = document;
    const prevRootOverflow = root.style.overflow;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const barWidth = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (barWidth > 0) body.style.paddingRight = `${barWidth}px`;

    return () => {
      root.style.overflow = prevRootOverflow;
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [open]);

  /* --- mobile menu: Escape closes, Tab stays inside ---------------------- */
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

  /* --- move focus to the first link once the menu has opened ------------- */
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => firstLinkRef.current?.focus(), 120);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled}
        data-open={open}
      >
        <div className={`container ${styles.inner}`}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="Screamin' Wheels and Blades, home"
          >
            <Image
              src="/img/wheel.png"
              alt=""
              width={568}
              height={369}
              priority
              className={styles.wheel}
            />
            <Image
              src="/img/wordmark.png"
              alt="Screamin' Wheels and Blades"
              width={707}
              height={201}
              priority
              className={styles.wordmark}
            />
          </Link>

          <nav aria-label="Main" className={styles.nav}>
            <ul className={styles.links}>
              {LINKS.map((link) => {
                const current = isCurrent(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={styles.link}
                      aria-current={current ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* One button, two plain links underneath. A disclosure rather
              than an ARIA menu, so Tab simply walks through the options. */}
          <div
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
              className={`btn btn--primary ${styles.cta}`}
              aria-expanded={proposalOpen}
              aria-controls={PROPOSAL_MENU_ID}
              onClick={() => setProposalOpen((value) => !value)}
            >
              Request an Event Proposal
              <ChevronIcon />
            </button>

            <div
              id={PROPOSAL_MENU_ID}
              className={styles.dropdown}
              data-open={proposalOpen}
              inert={!proposalOpen}
            >
              <ul className={styles.dropdownList}>
                {PROPOSAL_OPTIONS.map((option, i) => (
                  <li key={option.href}>
                    <Link
                      href={option.href}
                      className={styles.dropdownLink}
                      data-primary={i === 0}
                      onClick={() => setProposalOpen(false)}
                    >
                      {option.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => (open ? closeMenu(false) : setOpen(true))}
          >
            <span className={styles.toggleBars} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.toggleText}>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      <div
        id={MENU_ID}
        ref={panelRef}
        className={styles.panel}
        data-open={open}
        data-lenis-prevent
        inert={!open}
      >
        <nav aria-label="Main" className={styles.panelInner}>
          <ul className={styles.mList}>
            <li>
              <Link
                ref={firstLinkRef}
                href="/"
                className={styles.mLink}
                aria-current={pathname === "/" ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>
            {LINKS.map((link) => {
              const current = isCurrent(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.mLink}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={styles.mProposal}
            role="group"
            aria-labelledby="swb-mobile-proposal"
          >
            <p id="swb-mobile-proposal" className={styles.mProposalTitle}>
              Request an Event Proposal
            </p>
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

          <div className={styles.mContact}>
            <a href="tel:+17049075359" className={styles.mPhone}>
              Call 704-907-5359
            </a>
            <div className={styles.mSocials}>
              <a
                href="https://www.instagram.com/popupandroll/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mSocial}
                aria-label="Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/screaminwheels.and.blades/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mSocial}
                aria-label="Facebook (opens in a new tab)"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
