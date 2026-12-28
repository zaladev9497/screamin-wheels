"use client";

import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import Lightbox, { useLightbox, type LightboxItem } from "../Lightbox";
import s from "./GalleryGrid.module.css";

/** Crop shape for the tile. `lead` is the full-width opening frame. */
type Crop = "lead" | "square" | "portrait" | "landscape";

type GalleryItem = LightboxItem & {
  crop: Crop;
  /** object-position for the tile crop; the lightbox always shows the whole frame. */
  focus?: string;
};

// Real SWB photos only, captioned with what is actually in each frame.
// The design doc asks to reuse the client's photos, and the grid presents
// every frame as one of their events, so stock imagery does not belong here.
// gallery1-4.jpg are client-supplied too, but show a motorcycle club (riders
// at a gas station, a "Carolina Dymes" jacket), not skating, so they are left
// out until Carmen says where they belong.
//
// IG: the design doc also wants an Instagram feed here. Meta retired the
// Instagram Basic Display API (Dec 2024), and the Wix static export has no
// server to hold a Graph API token, so the feed has to come from a third-party
// embed widget placed on the gallery page. Grid, hover state, keyboard
// activation and the lightbox all read from this one list.
const items: GalleryItem[] = [
  {
    src: "/img/hero.jpg",
    alt: "Aerial drone view of the SWB mobile roller rink set up on a lot, with skaters on the yellow floor and fencing around it",
    width: 600,
    height: 600,
    caption: "The full setup, seen from above.",
    tag: "The rink",
    crop: "lead",
  },
  {
    src: "/img/event1.jpg",
    alt: "A crew member in a Pop Up and Roll shirt racking rental skates at the SWB booth",
    width: 800,
    height: 500,
    caption: "Racking the rental skates at the booth.",
    tag: "The booth",
    // Square, so the three frames under the lead fill one even row. The
    // crew member stands at the left edge, so the crop is held to the left.
    crop: "square",
    focus: "12% 50%",
  },
  {
    src: "/img/wheels.jpg",
    alt: "A row of blue SWB rental skates with orange wheels, lined up on the rack",
    width: 600,
    height: 600,
    caption: "Rental skates, racked by size.",
    tag: "Detail",
    crop: "square",
  },
  {
    src: "/img/gallery5.jpg",
    alt: "A skater in an SWB Pop Up and Roll t-shirt, wearing roller skates at an indoor venue",
    width: 500,
    height: 500,
    caption: "Pop Up and Roll, indoors.",
    tag: "Pop-Up",
    crop: "square",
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
        style={item.focus ? { objectPosition: item.focus } : undefined}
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
