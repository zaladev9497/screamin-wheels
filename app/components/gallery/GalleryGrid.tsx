"use client";

import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import Lightbox, { useLightbox, type LightboxItem } from "../Lightbox";
import s from "./GalleryGrid.module.css";

type GalleryItem = LightboxItem & {
  /** object-position for the square tile; the lightbox shows the whole frame. */
  focus?: string;
};

// Real SWB photos only. gallery1-4.jpg are client-supplied too, but show a
// motorcycle club (riders at a gas station, a "Carolina Dymes" jacket), not
// skating, so they stay out until Carmen says where they belong. Stock photos
// don't belong here either: this page presents every frame as one of hers.
// Add new event photos to this list; the grid and the lightbox both read it.
const items: GalleryItem[] = [
  {
    src: "/img/hero.jpg",
    alt: "Aerial view of the Screamin' Wheels & Blades rink set up on a lot: a yellow skating floor with fencing around it and skaters on it",
    width: 600,
    height: 600,
  },
  {
    src: "/img/event1.jpg",
    alt: "An attendant in a Pop Up and Roll shirt lining up rental skates at the booth",
    width: 800,
    height: 500,
    focus: "22% 50%",
  },
  {
    src: "/img/wheels.jpg",
    alt: "Blue rental skates with orange wheels lined up on the rack",
    width: 600,
    height: 600,
  },
  {
    src: "/img/gallery5.jpg",
    alt: "A smiling skater in a Pop Up and Roll shirt and roller skates at an indoor venue",
    width: 500,
    height: 500,
  },
];

export default function GalleryGrid() {
  const { index, open, close, goTo } = useLightbox();

  return (
    <>
      <ul className={s.grid}>
        {items.map((item, i) => (
          <Reveal key={item.src} as="li" className={s.cell} delay={i * 0.06} y={16}>
            <button
              type="button"
              className={s.tile}
              onClick={() => open(i)}
              aria-haspopup="dialog"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 1023px) 46vw, 460px"
                className={s.img}
                style={item.focus ? { objectPosition: item.focus } : undefined}
                preload={i < 2}
              />
              <span className="sr-only">, view larger</span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Lightbox
        items={items}
        index={index}
        onClose={close}
        onNavigate={goTo}
        label="Screamin' Wheels & Blades photos"
      />
    </>
  );
}
