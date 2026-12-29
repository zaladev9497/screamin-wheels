import type { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/app/components/gallery/GalleryGrid";
import s from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Screamin' Wheels & Blades, Charlotte's mobile roller rink, plus our Charlotte commercial.",
};

const VIDEO_URL = "https://www.youtube.com/watch?v=hrklwu5Kx9I";
const INSTAGRAM_URL = "https://www.instagram.com/popupandroll/";

export default function GalleryPage() {
  return (
    <>
      {/* Photos */}
      <section className={s.photos} aria-labelledby="gallery-title">
        <div className="container">
          <header className={s.head}>
            <h1 id="gallery-title" className={s.title}>
              See the rink in action
            </h1>
            <p className={s.lede}>
              Real photos from our events, from the rink floor to the skate booth.
            </p>
          </header>

          <GalleryGrid />
        </div>
      </section>

      {/* The commercial */}
      <section className={s.film} aria-labelledby="film-title">
        <div className="container">
          <h2 id="film-title" className={s.sectionTitle}>
            Watch our Charlotte commercial
          </h2>

          <a
            className={s.poster}
            href={VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/img/video-thumb.jpg"
              alt=""
              width={1280}
              height={720}
              sizes="(max-width: 1040px) 92vw, 960px"
              className={s.posterImg}
            />
            <span className={s.play} aria-hidden="true">
              <svg
                width="26"
                height="30"
                viewBox="0 0 16 18"
                fill="currentColor"
                focusable="false"
              >
                <path d="M1 1.2v15.6c0 .8.9 1.3 1.6.9l12.6-7.8c.6-.4.6-1.4 0-1.8L2.6.3C1.9-.1 1 .4 1 1.2z" />
              </svg>
            </span>
            <span className="sr-only">
              Play the Screamin&apos; Wheels &amp; Blades Charlotte commercial
              on YouTube (opens in a new tab)
            </span>
          </a>
        </div>
      </section>

      {/* Instagram */}
      <section className={s.social} aria-labelledby="social-title">
        <div className="container">
          <div className={s.socialInner}>
            <h2 id="social-title" className={s.sectionTitle}>
              See more on Instagram
            </h2>
            <p className={s.socialBody}>
              New photos from every event go up on our Instagram first.
            </p>
            <a
              className="btn btn--primary"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow @popupandroll
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
