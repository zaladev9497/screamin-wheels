import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText, Parallax, Magnetic } from "@/app/components/motion";
import GalleryGrid from "@/app/components/gallery/GalleryGrid";
import s from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Event Gallery — Screamin' Wheels & Blades",
  description:
    "Photos from Screamin' Wheels & Blades mobile roller rink events across Charlotte and the Carolinas, plus the Charlotte commercial spot.",
};

const INDEX = [
  { k: "Where", v: "Charlotte & the Carolinas" },
  { k: "Who books it", v: "Corporate, parks & rec, universities, festivals" },
  { k: "What you see", v: "The rink, the crowd, the details" },
];

export default function GalleryPage() {
  return (
    <main>
      {/* ---------------------------------------------------- masthead -- */}
      <section className={s.masthead}>
        <div className="container">
          <div className={s.mastheadGrid}>
            <div className={s.mastheadMain}>
              <p className="eyebrow">Event Gallery</p>
              <SplitText
                as="h1"
                text="What it looks like when the rink lands."
                className={s.title}
              />
              <Reveal delay={0.15}>
                <p className={s.lede}>
                  We bring the rink. You bring the people. Everything below
                  happened on a parking lot, a park lawn or a closed street
                  somewhere in the Carolinas.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.25} className={s.indexWrap}>
              <dl className={s.index}>
                {INDEX.map((row) => (
                  <div className={s.indexRow} key={row.k}>
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- video moment -- */}
      <section className={s.film} aria-labelledby="film-title">
        <div className="container">
          <div className={s.filmGrid}>
            <Reveal className={s.filmMedia}>
              <a
                className={s.poster}
                href="https://www.youtube.com/watch?v=hrklwu5Kx9I"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/img/video-thumb.jpg"
                  alt="Still frame from the Screamin' Wheels & Blades Charlotte commercial"
                  width={1280}
                  height={720}
                  sizes="(max-width: 899px) 92vw, 54vw"
                  className={s.posterImg}
                  priority
                />
                <span className={s.posterScrim} aria-hidden="true" />
                <span className={s.play} aria-hidden="true">
                  <svg
                    width="16"
                    height="18"
                    viewBox="0 0 16 18"
                    fill="currentColor"
                    focusable="false"
                  >
                    <path d="M0 0l16 9-16 9z" />
                  </svg>
                </span>
                <span className={s.posterLabel}>
                  Watch the spot on YouTube
                </span>
              </a>
            </Reveal>

            <div className={s.filmText}>
              <Reveal>
                <p className="eyebrow">Featured</p>
                <h2 id="film-title" className={s.filmTitle}>
                  The Charlotte spot
                </h2>
                <p className={s.filmBody}>
                  What an event actually looks and sounds like — the floor
                  going down, the booth filling up, and a crowd that forgets it
                  came for a work thing.
                </p>
                <p className={s.filmMeta}>
                  <span>Commercial</span>
                  <span aria-hidden="true">/</span>
                  <span>Charlotte, NC</span>
                </p>
              </Reveal>

              <Parallax speed={0.14} className={s.filmDetail}>
                <Image
                  src="/img/skate-detail-01.jpg"
                  alt=""
                  width={1800}
                  height={1200}
                  sizes="(max-width: 899px) 44vw, 22vw"
                  className={s.filmDetailImg}
                />
              </Parallax>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- grid -- */}
      <section className={s.gridSection} aria-labelledby="frames-title">
        <div className="container">
          <div className={s.gridHead}>
            <h2 id="frames-title" className={s.gridTitle}>
              The archive
            </h2>
            <p className={s.gridNote}>
              Select any frame to open it full size. Arrow keys move through the
              set, Escape closes it.
            </p>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* ---------------------------------------------------- instagram -- */}
      <section className={s.social} aria-labelledby="social-title">
        <div className="container">
          <div className={s.socialGrid}>
            <Reveal className={s.socialText}>
              <p className="eyebrow">Keep up</p>
              <h2 id="social-title" className={s.handle}>
                @popupandroll
              </h2>
              <p className={s.socialBody}>
                New photos land on Instagram first — the booth going up early in
                the morning, the floor going down, the last lap before
                breakdown.
              </p>
              <div className={s.socialActions}>
                <Magnetic strength={0.25}>
                  <a
                    className="btn btn--primary"
                    href="https://www.instagram.com/popupandroll/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Follow @popupandroll
                  </a>
                </Magnetic>
                <Link className="btn btn--ghost" href="/packages">
                  See the packages
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className={s.socialMedia}>
              <Image
                src="/img/crowd-02.jpg"
                alt=""
                width={1800}
                height={1200}
                sizes="(max-width: 899px) 92vw, 40vw"
                className={s.socialImg}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
