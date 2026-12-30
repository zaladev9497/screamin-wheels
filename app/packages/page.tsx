import type { Metadata } from "next";
import { Reveal } from "@/app/components/motion";
import ExperienceCard, {
  type Experience,
} from "@/app/components/packages/ExperienceCard";
import s from "./packages.module.css";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Two mobile roller rink experiences for Charlotte events: the Corporate & Community Skating Experience from $6,900 and the Pop-Up Skate Experience from $2,500. Add The Works (DJ + event lighting) from $400.",
};

/* Corporate & Community is the one we want people to look at first, so it is
   always first in the source and on the left. Inclusions are the client's,
   word for word — don't add to them. */
const EXPERIENCES: readonly Experience[] = [
  {
    id: "corporate",
    name: "Corporate & Community Skating Experience",
    price: "$6,900",
    forWho:
      "A full roller rink for company outings, campus events, festivals and community days.",
    included: [
      "Mobile roller rink flooring",
      "Crowd-control fencing",
      "Equipment transportation",
      "Rink setup and breakdown",
      "Staffed skate rental booth",
      "Youth and adult rental skates",
    ],
    // Non-breaking spaces keep each size on one line.
    note: "Two floor sizes: 30\u00a0ft\u00a0×\u00a050\u00a0ft (about 30 skaters at a time) or 40\u00a0ft\u00a0×\u00a060\u00a0ft (about 60 skaters at a time).",
    href: "/corporate#proposal",
    image: {
      src: "/img/hero.jpg",
      alt: "Aerial view of the Screamin' Wheels & Blades rink at an event: a yellow skating floor with fencing around it and skaters on it",
      width: 600,
      height: 600,
      focus: "50% 54%",
    },
  },
  {
    id: "popup",
    name: "Pop-Up Skate Experience",
    price: "$2,500",
    forWho:
      "Already have a smooth floor? We bring the skates and the rental booth, and your guests are rolling.",
    included: [
      "Mobile skate rental booth",
      "Youth and adult skate rentals",
      "Two skate rental attendants",
      "Equipment transportation",
      "Booth setup and breakdown",
    ],
    note: "Runs on your own smooth, skate\u2011ready surface.",
    href: "/popup#proposal",
    image: {
      src: "/img/event1.jpg",
      alt: "A Screamin' Wheels & Blades attendant in a Pop Up and Roll shirt lining up rental skates at the booth",
      width: 800,
      height: 500,
      focus: "30% 50%",
    },
  },
];

const GOOD_TO_KNOW = [
  {
    title: "You Pick the Place",
    body: "You provide an approved event location for the date.",
  },
  {
    title: "Prices Are for Charlotte",
    body: "Starting prices are for events in the Charlotte area.",
  },
  {
    title: "Outside Charlotte",
    body: "We travel. Additional transportation and service fees apply outside Charlotte.",
  },
];

/* The client's existing Rain Clause & Weather Liability, copied word for word
   from screaminwheelsblades.com/packagespricing (checked 2026-12-28).
   Do not reword or "fix" it, including the intro's missing "the": it is
   contractual language. */
const RAIN_CLAUSE_INTRO =
  "In consideration of the potential for inclement weather, following terms shall apply:";

const RAIN_CLAUSE = [
  {
    title: "Rain Occurring After Setup",
    text: "If event setup has been completed and rain occurs, no refunds shall be issued.",
  },
  {
    title: "Rescheduling Due to Rain After Setup",
    text: "If the Client requests a rescheduled date after setup has been completed, the Client shall be responsible for payment of all setup and crew labor costs associated with both the original and the rescheduled event dates.",
  },
  {
    title: "Rescheduling Due to Anticipated Rain Prior to Setup",
    text: "If the Client elects to postpone the event prior to the commencement of setup due to anticipated rain, a mutually agreed upon rain date may be scheduled at no additional cost to the Client.",
  },
  {
    title: "Weather-Related Safety",
    text: "Screamin' Wheels and Blades reserves the right to delay, pause, or suspend activities at any time if weather conditions are deemed unsafe, including but not limited to: rain, lightning, high winds, or extreme temperatures. Such delays or suspensions shall not entitle the Client to a refund or reduction in fees.",
  },
  {
    title: "Liability Disclaimer",
    text: "Screamin' Wheels and Blades shall not be held liable for any loss, damage, or additional costs incurred by the Client or event attendees due to weather-related delays, cancellations, or rescheduling.",
  },
];

export default function PackagesPage() {
  return (
    <>
      {/* The two experiences, side by side, with the add-on right under. */}
      <section className={s.experiences} aria-labelledby="packages-title">
        <div className="container">
          <header className={s.head}>
            <h1 id="packages-title" className={s.title}>
              Our Two Skating Experiences
            </h1>
            <p className={s.lede}>
              Pick the one that fits your event. Here&apos;s exactly what each
              one includes.
            </p>
          </header>

          <div className={s.pair}>
            {EXPERIENCES.map((experience, i) => (
              <Reveal
                key={experience.id}
                className={s.cell}
                delay={i * 0.08}
                y={16}
              >
                <ExperienceCard experience={experience} preload={i === 0} />
              </Reveal>
            ))}
          </div>

          <Reveal y={16}>
            <aside className={s.works} aria-labelledby="works-title">
              <h2 id="works-title" className={s.worksTitle}>
                Add The Works
              </h2>
              <p className={s.worksBody}>
                A DJ and event lighting to turn your skate session into a
                party. Add it to either experience when you request your
                proposal.
              </p>
              <p className={s.worksPrice}>
                Starting at <strong className={s.worksFig}>$400</strong>
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Practical notes. */}
      <section className={s.know} aria-labelledby="know-title">
        <div className="container">
          <h2 id="know-title" className={s.sectionTitle}>
            Good to Know Before You Book
          </h2>

          <ul className={s.knowList}>
            {GOOD_TO_KNOW.map((point) => (
              <li key={point.title} className={s.knowItem}>
                <h3 className={s.knowTitle}>{point.title}</h3>
                <p className={s.knowBody}>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The rain clause. The Home FAQ links to #rain-title. */}
      <section className={s.rain} aria-labelledby="rain-title">
        <div className="container">
          <div className={s.rainInner}>
            <h2 id="rain-title" className={s.sectionTitle}>
              Rain Clause &amp; Weather Liability
            </h2>
            <p className={s.rainIntro}>{RAIN_CLAUSE_INTRO}</p>

            <ol className={s.rainList}>
              {RAIN_CLAUSE.map((term) => (
                <li className={s.rainItem} key={term.title}>
                  <h3 className={s.rainTerm}>{term.title}</h3>
                  <p className={s.rainText}>{term.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
