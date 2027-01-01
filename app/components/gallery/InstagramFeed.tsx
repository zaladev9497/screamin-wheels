"use client";

/* eslint-disable @next/next/no-img-element --
   Instagram photos come from Behold's image CDN at runtime. The Wix build is
   a static export with no image optimizer, so next/image would add nothing
   here; a plain <img> with srcset does the same job. */

import { useEffect, useState } from "react";
import clsx from "clsx";
import { INSTAGRAM_POSTS } from "@/app/data/instagram";
import s from "./InstagramFeed.module.css";

/**
 * Latest @popupandroll posts, shown as a mosaic on the Gallery page.
 *
 * By default the posts come from app/data/instagram.ts: photos saved into the
 * site plus links to the posts, with no Instagram login. scripts/
 * sync-instagram.mjs refreshes that list from Carmen's current Wix site on
 * every `npm run build:wix`, so it is only as new as the last deploy.
 *
 * Optional, for posts that update by themselves: a Behold.so JSON feed
 * (https://behold.so). Behold holds the Instagram login and keeps the access
 * token fresh, so nothing secret lives in this site. To switch it on:
 *
 *   1. @popupandroll must be an Instagram Business or Creator account.
 *   2. Carmen connects it at behold.so and creates a JSON feed.
 *   3. Put the feed URL in .env.local before building:
 *        NEXT_PUBLIC_BEHOLD_FEED_URL=https://feeds.behold.so/xxxxxxxx
 *   4. In Behold's feed settings, allow the site's domains (or leave the
 *      domain list empty), or the browser request is refused.
 *
 * The page fetches the feed in the browser, so new posts show up without a
 * rebuild. Until it loads, or if it fails, the saved list is shown, so the
 * grid is never empty or broken.
 */

const FEED_URL = process.env.NEXT_PUBLIC_BEHOLD_FEED_URL ?? "";
const INSTAGRAM_URL = "https://www.instagram.com/popupandroll/";
const HANDLE = "@popupandroll";

/* One large post plus four small ones fills the mosaic on every screen. */
const POST_COUNT = 5;

type Size = { mediaUrl: string; width: number; height: number };

type Post = {
  id: string;
  permalink: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  isReel?: boolean;
  mediaUrl?: string | null;
  thumbnailUrl?: string;
  sizes?: Partial<Record<"small" | "medium" | "large" | "full", Size>>;
  altText?: string;
  prunedCaption?: string;
  colorPalette?: { dominant?: string };
};

type Tile = {
  key: string;
  link: string;
  src: string;
  srcSet?: string;
  alt: string;
  kind: "photo" | "video" | "set";
  tint?: string;
};

const SAVED_TILES: Tile[] = INSTAGRAM_POSTS.slice(0, POST_COUNT).map((p) => ({
  key: p.link,
  link: p.link,
  src: p.image,
  alt: p.alt,
  kind: p.kind,
}));

function tileFromFeed(post: Post): Tile | null {
  const { src, srcSet } = imageFor(post);
  if (!src || !post.permalink) return null;
  return {
    key: post.id,
    link: post.permalink,
    src,
    srcSet,
    alt: altFor(post),
    kind: post.mediaType === "VIDEO" ? "video" : post.mediaType === "CAROUSEL_ALBUM" ? "set" : "photo",
    tint: post.colorPalette?.dominant,
  };
}

function imageFor(post: Post) {
  const sz = post.sizes ?? {};
  const list = [sz.small, sz.medium, sz.large, sz.full].filter(
    (x): x is Size => Boolean(x?.mediaUrl),
  );
  const fallback =
    post.mediaType === "VIDEO" ? post.thumbnailUrl : (post.mediaUrl ?? undefined);
  const src = sz.medium?.mediaUrl ?? list[0]?.mediaUrl ?? fallback;
  const srcSet = list.length ? list.map((x) => `${x.mediaUrl} ${x.width}w`).join(", ") : undefined;
  return { src, srcSet };
}

function altFor(post: Post) {
  if (post.altText) return post.altText;
  const caption = post.prunedCaption?.trim();
  if (caption) return caption.length > 140 ? `${caption.slice(0, 137).trimEnd()}...` : caption;
  return `Instagram post from ${HANDLE}`;
}

const KIND_LABEL = { photo: "Photo", video: "Video", set: "Photo set" } as const;

export default function InstagramFeed() {
  const [tiles, setTiles] = useState<Tile[]>(SAVED_TILES);

  useEffect(() => {
    if (!FEED_URL) return;
    const ctrl = new AbortController();
    fetch(FEED_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { posts?: Post[] }) => {
        const live = (data.posts ?? [])
          .map(tileFromFeed)
          .filter((x): x is Tile => x !== null)
          .slice(0, POST_COUNT);
        if (live.length) setTiles(live);
      })
      .catch(() => {
        // Network error, a blocked domain or a disconnected account:
        // keep showing the saved posts.
      });
    return () => ctrl.abort();
  }, []);

  const hasPosts = tiles.length > 0;

  return (
    <section className={s.section} aria-labelledby="social-title">
      <div className="container">
        <div className={s.head}>
          <h2 id="social-title" className={s.title}>
            {hasPosts ? "Follow Along on Instagram" : "See More on Instagram"}
          </h2>
          <p className={s.body}>New photos from every event go up on our Instagram first.</p>
        </div>

        {hasPosts && (
          <ul className={clsx(s.grid, tiles.length < POST_COUNT && s.gridShort)}>
            {tiles.map((tile, i) => (
              <li key={tile.key} className={clsx(s.cell, i === 0 && s.feature)}>
                <a
                  className={s.tile}
                  href={tile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={tile.tint ? { backgroundColor: `rgb(${tile.tint})` } : undefined}
                >
                  <img
                    className={s.img}
                    src={tile.src}
                    srcSet={tile.srcSet}
                    sizes={
                      tile.srcSet
                        ? i === 0
                          ? "(max-width: 767px) 92vw, 560px"
                          : "(max-width: 767px) 46vw, 280px"
                        : undefined
                    }
                    alt={tile.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  {tile.kind !== "photo" && (
                    <span className={s.kind} aria-hidden="true">
                      {tile.kind === "video" ? <PlayIcon /> : <StackIcon />}
                    </span>
                  )}
                  <span className="sr-only">
                    {`${KIND_LABEL[tile.kind]} on Instagram (opens in a new tab)`}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className={s.cta}>
          <a
            className="btn btn--primary"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow {HANDLE}
          </a>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 16 18" fill="currentColor" focusable="false">
      <path d="M1 1.2v15.6c0 .8.9 1.3 1.6.9l12.6-7.8c.6-.4.6-1.4 0-1.8L2.6.3C1.9-.1 1 .4 1 1.2z" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" focusable="false">
      <rect x="7" y="7" width="14" height="14" rx="3" />
      <path d="M17 3H6a3 3 0 0 0-3 3v11" strokeLinecap="round" />
    </svg>
  );
}
