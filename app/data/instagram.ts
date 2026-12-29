/**
 * The newest @popupandroll posts shown on the Gallery page, newest first.
 *
 * instagram.json is written by scripts/sync-instagram.mjs, which runs before
 * every `npm run build:wix` (or on its own: `npm run sync:instagram`). It
 * reads the latest posts from the Instagram feed on Carmen's current Wix
 * site, so no Instagram login is needed here. Don't edit the JSON by hand;
 * the next sync overwrites it.
 *
 * If a Behold.so feed is connected later (see InstagramFeed.tsx), the live
 * feed replaces this list in the browser.
 */

import posts from "./instagram.json";

export type InstagramPost = {
  link: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  kind: "photo" | "video" | "set";
  /** Date posted, YYYY-MM-DD. */
  date: string;
};

export const INSTAGRAM_POSTS = posts as InstagramPost[];
