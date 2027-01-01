#!/usr/bin/env node
/**
 * Pull the newest @popupandroll posts into the site, with no Instagram login.
 *
 * Carmen's current Wix site already has Instagram connected: its Event
 * Gallery page lists her latest posts and stays up to date by itself. This
 * script reads that page, takes the newest posts (newest first), saves each
 * photo into public/img/instagram, and writes app/data/instagram.json, which
 * the Gallery page shows.
 *
 * Runs before every `npm run build:wix`, and on its own with
 * `npm run sync:instagram`. It never fails the build: if the page can't be
 * read, the last saved posts stay as they are.
 *
 * When this site replaces Carmen's old one, that Event Gallery page goes
 * away. Connect a Behold feed then (see InstagramFeed.tsx).
 */

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SOURCE = "https://www.screaminwheelsblades.com/event-gallery";
const COUNT = 5;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG_DIR = path.join(root, "public/img/instagram");
const DATA_FILE = path.join(root, "app/data/instagram.json");

const log = (...a) => console.log("[instagram]", ...a);

/** Caption -> short alt text: no hashtags, no emoji, at most ~140 chars. */
function altFrom(caption) {
  const text = caption
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/\p{Extended_Pictographic}|\u200d|\ufe0f/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "Instagram post from @popupandroll";
  return text.length > 140 ? `${text.slice(0, 137).trimEnd()}...` : text;
}

function readPosts(html) {
  const page = html
    .replace(/\\u002F/g, "/")
    .replace(/\\u0026/g, "&")
    .replace(/\\\//g, "/");
  const linkRe = /"link":"(https:\/\/www\.instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)\/?)","timestamp":"([^"]+)"/g;
  const posts = new Map();
  for (const m of page.matchAll(linkRe)) {
    const [, link, code, timestamp] = m;
    if (posts.has(code)) continue;
    const before = page.slice(Math.max(0, m.index - 12000), m.index);
    const obj = before.slice(before.lastIndexOf('{"type":"'));
    const type = obj.match(/^\{"type":"([a-z]+)"/)?.[1];
    const src = obj.match(/"src":"(https:[^"]+)"/)?.[1];
    const thumb = obj.match(/"thumbnail":"(https:[^"]+)"/)?.[1];
    const rawCaption = obj.match(/"description":"((?:[^"\\]|\\.)*)"/)?.[1] ?? "";
    let caption = "";
    try {
      caption = JSON.parse(`"${rawCaption}"`);
    } catch {
      caption = rawCaption;
    }
    const image = type === "video" ? thumb : src;
    if (!type || !image) continue;
    posts.set(code, {
      code,
      link,
      date: timestamp.slice(0, 10),
      timestamp,
      kind: type === "video" || link.includes("/reel/") ? "video" : type === "carousel" ? "set" : "photo",
      imageUrl: image.replace(/&amp;/g, "&"),
      alt: altFrom(caption),
    });
  }
  return [...posts.values()].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

async function main() {
  let html;
  try {
    const res = await fetch(SOURCE, {
      headers: { "user-agent": "Mozilla/5.0 (site build; Screamin' Wheels & Blades)" },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    html = await res.text();
  } catch (err) {
    log(`could not read ${SOURCE} (${err.message}); keeping the saved posts.`);
    return;
  }

  const latest = readPosts(html).slice(0, COUNT);
  if (latest.length === 0) {
    log("no posts found on the page (its layout may have changed); keeping the saved posts.");
    return;
  }

  await mkdir(IMG_DIR, { recursive: true });

  // Posts saved last time, so a photo that fails to download now (Instagram's
  // image links are sometimes slow or expired) keeps its earlier copy instead
  // of dropping out of the gallery.
  const before = await readFile(DATA_FILE, "utf8")
    .then((text) => JSON.parse(text))
    .catch(() => []);
  const savedBefore = new Map(before.map((p) => [p.link, p]));
  const onDisk = new Set(await readdir(IMG_DIR));

  const saved = [];
  for (const post of latest) {
    const file = `${post.code}.jpg`;
    try {
      const res = await fetch(post.imageUrl, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const info = await sharp(buf)
        .resize({ width: 1080, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(path.join(IMG_DIR, file));
      saved.push({
        link: post.link,
        image: `/img/instagram/${file}`,
        width: info.width,
        height: info.height,
        alt: post.alt,
        kind: post.kind,
        date: post.date,
      });
    } catch (err) {
      const earlier = savedBefore.get(post.link);
      if (earlier && onDisk.has(path.basename(earlier.image))) {
        saved.push(earlier);
        log(`kept the saved photo for ${post.link} (download failed: ${err.message})`);
      } else {
        log(`skipped ${post.link}: ${err.message}`);
      }
    }
  }

  if (saved.length === 0) {
    log("no photos could be downloaded; keeping the saved posts.");
    return;
  }

  // Unchanged? Leave the file alone so git stays quiet.
  const next = `${JSON.stringify(saved, null, 2)}\n`;
  const prev = await readFile(DATA_FILE, "utf8").catch(() => "");
  if (prev !== next) await writeFile(DATA_FILE, next);

  // Drop photos of posts that are no longer shown.
  const keep = new Set(saved.map((p) => path.basename(p.image)));
  for (const f of await readdir(IMG_DIR)) {
    if (!keep.has(f)) await rm(path.join(IMG_DIR, f));
  }

  log(`${prev === next ? "no new posts" : "updated"}: ${saved.map((p) => `${p.date} ${p.kind}`).join(", ")}`);
}

main().catch((err) => {
  log(`failed (${err.message}); keeping the saved posts.`);
});
