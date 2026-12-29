import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import s from "./Owner.module.css";

/* Carmen's story, told in her own words from the About page on her current
   site — trimmed for length, nothing added. */
export default function Owner() {
  return (
    <section className={s.section} aria-labelledby="owner-title">
      <div className={s.inner}>
        <Reveal>
          <h2 id="owner-title" className={s.title}>
            <Image
              src="/img/meet-the-owner.png"
              alt="Meet the owner"
              width={1704}
              height={776}
              sizes="(max-width: 767px) 260px, 340px"
              className={s.titleArt}
            />
          </h2>
        </Reveal>

        <div className={s.body}>
          <Reveal className={s.portraitWrap} y={20}>
            <div className={s.portrait}>
              <Image
                src="/img/carmen.jpg"
                alt="Carmen Scott, smiling, in a red top."
                width={500}
                height={670}
                sizes="(max-width: 767px) 260px, 340px"
              />
            </div>
          </Reveal>

          <Reveal className={s.copy} delay={0.08}>
            <h3 className={s.name}>Carmen Scott</h3>
            <p className={s.role}>Founder &amp; Owner</p>
            <div className={s.story}>
              <p>
                I started skating as a teenager. I&rsquo;d go to the roller rink every weekend to
                meet my friends. I wasn&rsquo;t a dancer skater and I could barely skate backwards,
                but I loved it.
              </p>
              <p>
                Years later, I&rsquo;d see teenagers hanging around the mall and the movie theater
                getting into trouble, and I thought about how much fun we had skating. I went
                looking for a rink in Charlotte and there wasn&rsquo;t one.
              </p>
              <p>
                My first thought was a brick-and-mortar rink. Then the pandemic hit, and
                that&rsquo;s when the idea for a pop-up skating rink was born.
              </p>
              <p className={s.close}>And here we are!</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
