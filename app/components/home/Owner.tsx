import Image from "next/image";
import { Parallax, Reveal } from "@/app/components/motion";
import s from "./Owner.module.css";

export default function Owner() {
  return (
    <section className={s.section} aria-labelledby="owner-title">
      <div className={s.grid}>
        <div className={s.portraitCol}>
          <Reveal y={28}>
            <div className={s.portrait}>
              <Parallax speed={0.08} className={s.portraitInner}>
                <Image
                  src="/img/carmen.jpg"
                  alt="Carmen Scott, founder and owner of Screamin' Wheels & Blades."
                  width={500}
                  height={670}
                  sizes="(max-width: 899px) 100vw, 44vw"
                />
              </Parallax>
              <div className={s.portraitScrim} aria-hidden="true" />
              <p className={s.credit}>Carmen Scott · Charlotte, NC</p>
            </div>
          </Reveal>
          <p className={s.rail} aria-hidden="true">
            Charlotte&apos;s first
          </p>
        </div>

        <div className={s.copy}>
          <Reveal y={10}>
            <p className={s.eyebrowRow}>
              <span>04</span> / About the owner
            </p>
          </Reveal>
          <Reveal>
            <h2 id="owner-title" className={s.name}>
              Carmen
              <br />
              Scott
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={s.role}>Founder &amp; Owner</p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className={s.story}>
              <p>
                Carmen started skating as a teenager, spending every weekend at the local rink with
                her friends. It was where you went. It was the whole plan.
              </p>
              <p>
                Years later the rinks had closed, and she kept noticing the same thing: Charlotte
                teenagers with nowhere to go. So she went looking for a rink to take them to. There
                wasn&apos;t one. She started planning a brick-and-mortar.
              </p>
              <p>
                Then the pandemic hit, and the plan flipped. If people couldn&apos;t come to a rink,
                the rink would come to them. Screamin&apos; Wheels &amp; Blades has been rolling
                into parking lots, parks and campuses ever since — Charlotte&apos;s first female,
                Black-owned mobile roller rink.
              </p>
              <p className={s.pull}>
                &ldquo;I couldn&apos;t find a rink for them. So I built one that travels.&rdquo;
              </p>
              <p className={s.sign}>— Carmen</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
