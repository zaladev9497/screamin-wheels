import Image from "next/image";
import ProposalChoice from "@/app/components/ProposalChoice";
import s from "./Hero.module.css";

/* Home hero: Carmen's aerial photo of the rink fills the section behind a
   dark overlay. Justin's round 2: the header is "Premium Mobile Skating
   Experience" again, "We bring the rink, you bring the people." is the line
   under it, then "Request an Event Proposal" and the two proposal buttons. The heading is plain text on purpose (no
   split-line animation), so the letters can never overlap. */
export default function Hero() {
  return (
    <section className={s.section} aria-labelledby="hero-title">
      <div className={s.bg}>
        <Image
          src="/img/hero-aerial.jpg"
          alt="The Screamin' Wheels & Blades roller rink seen from above, set up at an outdoor event with skaters on the yellow floor."
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className={s.img}
        />
        <div className={s.overlay} aria-hidden="true" />
      </div>

      <div className={s.inner}>
        <h1 id="hero-title" className={s.title}>
          <span className={s.line}>Premium Mobile</span>{" "}
          <span className={s.line}>
            <span className={s.mark}>Skating Experience</span>
          </span>
        </h1>

        <p className={s.lede}>We bring the rink, you bring the people.</p>

        <div className={s.cta}>
          <ProposalChoice id="hero-proposal" />
        </div>
      </div>
    </section>
  );
}
