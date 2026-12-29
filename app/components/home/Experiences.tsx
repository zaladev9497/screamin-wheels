import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./Experiences.module.css";

/* The two experiences, straight under the hero.
   Corporate & Community always comes first, on the left. No prices here:
   the home page is features and benefits, the Packages page has the numbers. */
const EXPERIENCES = [
  {
    href: "/corporate",
    name: "Corporate & Community Skating Experience",
    text: "Our full mobile roller rink, built on your site and run by our crew. Made for company events, parks and rec, campuses and big community days.",
    img: "/img/crowd-02.jpg",
    width: 1800,
    height: 1200,
    alt: "A big outdoor community event at sunset, with people gathered around lit-up booths.",
  },
  {
    href: "/popup",
    name: "Pop-Up Skate Experience",
    text: "Our skate rental booth and friendly attendants, set up on your own smooth surface. Great for schools, churches, birthdays and smaller events.",
    img: "/img/event1.jpg",
    width: 800,
    height: 500,
    alt: "A Screamin' Wheels & Blades team member stocking rental skates at the pop-up skate booth.",
  },
] as const;

export default function Experiences() {
  return (
    <section id="experiences" className={s.section} aria-labelledby="experiences-title">
      <div className={s.inner}>
        <Reveal>
          <h2 id="experiences-title" className={s.title}>
            Choose your skating experience
          </h2>
        </Reveal>

        <ul className={s.grid}>
          {EXPERIENCES.map((x, i) => (
            <Reveal as="li" key={x.href} delay={i * 0.08} className={s.item}>
              <article className={s.card}>
                <div className={s.media}>
                  <Image
                    src={x.img}
                    alt={x.alt}
                    width={x.width}
                    height={x.height}
                    sizes="(max-width: 767px) 92vw, 600px"
                    className={s.img}
                  />
                </div>
                <div className={s.body}>
                  <h3 className={s.name}>{x.name}</h3>
                  <p className={s.text}>{x.text}</p>
                  <Link
                    href={x.href}
                    className={`btn ${i === 0 ? "btn--primary" : "btn--ghost"} ${s.link}`}
                  >
                    Learn more<span className="sr-only"> about the {x.name}</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
