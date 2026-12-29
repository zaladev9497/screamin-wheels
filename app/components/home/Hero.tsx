import Image from "next/image";
import ProposalChoice from "@/app/components/ProposalChoice";
import s from "./Hero.module.css";

/* Home hero: one centered message, one line under it, the proposal buttons,
   then Carmen's aerial photo of the rink. The heading is plain text on
   purpose. No split-line animation, so the letters can never overlap. */
export default function Hero() {
  return (
    <section className={s.section} aria-labelledby="hero-title">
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

        <div className={s.photo}>
          <Image
            src="/img/hero.jpg"
            alt="The Screamin' Wheels & Blades roller rink seen from above, set up at an outdoor event with skaters on the yellow floor."
            width={600}
            height={600}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 767px) 92vw, 680px"
            className={s.img}
          />
        </div>
      </div>
    </section>
  );
}
