import Image from "next/image";
import ProposalChoice from "@/app/components/ProposalChoice";
import s from "./Hero.module.css";

/* Home hero: Carmen's aerial photo of the rink fills the section behind a
   dark overlay, with one centered message, one line under it and the two
   proposal buttons on top. The heading is plain text on purpose (no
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
          <span className={s.line}>We bring the rink,</span>{" "}
          <span className={s.line}>
            <span className={s.mark}>you bring the people.</span>
          </span>
        </h1>

        <p className={s.lede}>
          A real roller rink, set up and staffed at your event anywhere in the Charlotte area.
        </p>

        <div className={s.cta}>
          <ProposalChoice id="hero-proposal" />
        </div>
      </div>
    </section>
  );
}
