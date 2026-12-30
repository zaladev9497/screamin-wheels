import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./Experiences.module.css";

/* The two experiences, straight under the hero, as two tall photo panels:
   the picture carries each one, the name and a line sit on it.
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
    focus: "50% 60%",
    alt: "A big outdoor community event at sunset, with people gathered around lit-up booths.",
  },
  {
    href: "/popup",
    name: "Pop-Up Skate Experience",
    text: "Our skate rental booth and friendly attendants, set up on your own smooth surface. Great for schools, churches, birthdays and smaller events.",
    img: "/img/booth-hires.jpg",
    width: 1800,
    height: 1013,
    focus: "30% 50%",
    alt: "A Screamin' Wheels & Blades team member in a Pop Up and Roll shirt stocking rental skates at the booth.",
  },
] as const;

export default function Experiences() {
  return (
    <section id="experiences" className={s.section} aria-labelledby="experiences-title">
      <div className={s.inner}>
        <Reveal>
          <h2 id="experiences-title" className={s.title}>
            Choose Your Skating Experience
          </h2>
        </Reveal>

        <ul className={s.grid}>
          {EXPERIENCES.map((x, i) => (
            <Reveal as="li" key={x.href} delay={i * 0.08} className={s.item}>
              <Link href={x.href} className={s.panel}>
                <Image
                  src={x.img}
                  alt={x.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className={s.img}
                  style={{ objectPosition: x.focus }}
                />
                <span className={s.shade} aria-hidden="true" />
                <span className={s.body}>
                  <span className={s.name}>{x.name}</span>
                  <span className={s.text}>{x.text}</span>
                  <span className={`btn ${i === 0 ? "btn--primary" : "btn--light"} ${s.btn}`}>
                    Learn More
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
