"use client";

import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import Lightbox, { useLightbox, type LightboxItem } from "../Lightbox";
import s from "./GalleryGrid.module.css";

/** Crop shape for the tile. `lead` is the full-width opening frame. */
type Crop = "lead" | "square" | "portrait" | "landscape";

type GalleryItem = LightboxItem & { crop: Crop };

// IG: replace this array with the Instagram Basic Display feed.
// Fetch `GET /me/media?fields=id,media_url,thumbnail_url,caption,permalink,media_type`
// server-side, then map each node to a GalleryItem:
//   src = media_url (or thumbnail_url for VIDEO), alt + caption = node.caption,
//   width/height from the media metadata, tag = "Instagram",
//   crop = width > height ? "landscape" : width < height ? "portrait" : "square".
// Everything below this array renders the feed unchanged — grid, hover state,
// keyboard activation and the lightbox all read from this one list.
const items: GalleryItem[] = [
  {
    src: "/img/hero.jpg",
    alt: "Aerial drone view of the full SWB mobile roller rink set up outdoors with skaters on the floor",
    width: 960,
    height: 1200,
    caption: "The full setup, seen from above.",
    tag: "The rink",
    crop: "lead",
  },
  {
    src: "/img/event1.jpg",
    alt: "SWB rink on site with the floor laid and crowd-control fencing in place",
    width: 800,
    height: 500,
    caption: "Floor down, fencing up, doors about to open.",
    tag: "On site",
    crop: "landscape",
  },
  {
    src: "/img/gallery1.jpg",
    alt: "Skaters taking their first lap around the mobile rink",
    width: 500,
    height: 500,
    caption: "First lap of the session.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/skate-detail-01.jpg",
    alt: "Close-up of a roller skate in low warm light",
    width: 1800,
    height: 1200,
    caption: "Every pair gets checked before it goes out.",
    tag: "Detail",
    crop: "portrait",
  },
  {
    src: "/img/crowd-01.jpg",
    alt: "People laughing together at a warm-lit evening social event",
    width: 1800,
    height: 1202,
    caption: "Nobody checks their phone on skates.",
    tag: "The room",
    crop: "landscape",
  },
  {
    src: "/img/wheels.jpg",
    alt: "Roller skate wheels lit up on the rink surface",
    width: 600,
    height: 600,
    caption: "Wheels under the lights.",
    tag: "Detail",
    crop: "square",
  },
  {
    src: "/img/gallery2.jpg",
    alt: "Youth and adult skaters sharing the same rink floor",
    width: 500,
    height: 500,
    caption: "Youth and adults on the same floor.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/motion-01.jpg",
    alt: "Skater at speed, captured with motion blur",
    width: 1600,
    height: 2000,
    caption: "Full speed down the straight.",
    tag: "Motion",
    crop: "portrait",
  },
  {
    src: "/img/event2.jpg",
    alt: "The staffed skate rental booth with a line of guests waiting",
    width: 600,
    height: 600,
    caption: "Booth open and the line already moving.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/lights-01.jpg",
    alt: "Event lighting and DJ setup glowing warm against a dark venue",
    width: 1800,
    height: 1200,
    caption: "Add The Works and a parking lot turns into a room.",
    tag: "The Works",
    crop: "landscape",
  },
  {
    src: "/img/gallery3.jpg",
    alt: "A guest finding their balance on skates for the first time",
    width: 500,
    height: 500,
    caption: "Somebody's first time on eight wheels.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/skate-detail-02.jpg",
    alt: "Rows of rental skates racked and sized, ready for an event",
    width: 1600,
    height: 1066,
    caption: "Sized youth through adult, racked and ready.",
    tag: "Detail",
    crop: "portrait",
  },
  {
    src: "/img/crowd-02.jpg",
    alt: "A group celebrating together at an outdoor evening gathering",
    width: 1800,
    height: 1200,
    caption: "The part of the night people talk about after.",
    tag: "The room",
    crop: "landscape",
  },
  {
    src: "/img/gallery4.jpg",
    alt: "Charlotte guests out skating together on a weekend afternoon",
    width: 500,
    height: 500,
    caption: "Charlotte, out on a Saturday.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/corporate-01.jpg",
    alt: "Colleagues talking and relaxing at a company gathering outdoors",
    width: 1800,
    height: 1220,
    caption: "Teams that actually talk to each other.",
    tag: "Corporate",
    crop: "landscape",
  },
  {
    src: "/img/gallery5.jpg",
    alt: "The last group of skaters on the floor before the rink comes down",
    width: 500,
    height: 500,
    caption: "Last skate before breakdown.",
    tag: "On site",
    crop: "square",
  },
  {
    src: "/img/venue-01.jpg",
    alt: "A wide, flat, open outdoor lot of the kind that can host the rink",
    width: 1800,
    height: 1200,
    caption: "Give us a flat, open surface. We bring the rest.",
    tag: "Venue",
    crop: "landscape",
  },
];

function pad(n: number) {
  return n < 10 ? `0${n}` : String(n);
}

type TileProps = {
  item: GalleryItem;
  index: number;
  onOpen: (index: number) => void;
  sizes: string;
  priority?: boolean;
};

function Tile({ item, index, onOpen, sizes, priority }: TileProps) {
  return (
    <button
      type="button"
      className={`${s.tile} ${s[item.crop]}`}
      onClick={() => onOpen(index)}
      aria-label={`Open photo ${index + 1}: ${item.caption}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={sizes}
        className={s.img}
        priority={priority}
      />
      <span className={s.scrim} aria-hidden="true" />
      <span className={s.num} aria-hidden="true">
        {pad(index + 1)}
      </span>
      <span className={s.meta} aria-hidden="true">
        <span className={s.metaTag}>{item.tag}</span>
        <span className={s.metaCap}>{item.caption}</span>
      </span>
      <span className={s.corner} aria-hidden="true">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          focusable="false"
        >
          <path d="M1 12L12 1M4 1h8v8" />
        </svg>
      </span>
    </button>
  );
}

export default function GalleryGrid() {
  const { index, open, close, goTo } = useLightbox();

  const lead = items[0];
  const rest = items.slice(1);

  return (
    <div className={s.root}>
      <Reveal className={s.leadWrap} y={18}>
        <Tile
          item={lead}
          index={0}
          onOpen={open}
          sizes="(max-width: 1380px) 100vw, 1320px"
          priority
        />
      </Reveal>

      <div className={s.columns}>
        {rest.map((item, i) => (
          <Reveal
            key={item.src}
            className={s.cell}
            delay={(i % 3) * 0.06}
            y={18}
          >
            <Tile
              item={item}
              index={i + 1}
              onOpen={open}
              sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
            />
          </Reveal>
        ))}
      </div>

      <Lightbox
        items={items}
        index={index}
        onClose={close}
        onNavigate={goTo}
        label={"Screamin' Wheels & Blades gallery"}
      />
    </div>
  );
}
