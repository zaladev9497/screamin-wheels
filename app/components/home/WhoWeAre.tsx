import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import s from "./WhoWeAre.module.css";

/* Who we are: a small collage of real Screamin' Wheels photos beside the one
   claim that matters, said big, and a short, warm introduction. Carmen's full
   story lives in the Owner section further down. */
export default function WhoWeAre() {
  return (
    <section className={s.section} aria-labelledby="who-we-are-title">
      <div className={s.inner}>
        <Reveal className={s.collage} y={0}>
          <div className={s.photoMain}>
            <Image
              src="/img/skates-hires.jpg"
              alt="Blue rental roller skates with orange wheels lined up on the Screamin' Wheels & Blades rack."
              fill
              sizes="(max-width: 899px) 80vw, 520px"
              className={s.img}
            />
          </div>
          <div className={s.photoSmall}>
            <Image
              src="/img/gallery5.jpg"
              alt="A smiling skater in a Pop Up and Roll shirt and roller skates."
              fill
              sizes="(max-width: 899px) 45vw, 260px"
              className={s.img}
            />
          </div>
          <div className={s.badge} aria-hidden="true">
            <Image src="/img/wheel.png" alt="" width={568} height={369} sizes="120px" />
          </div>
        </Reveal>

        <Reveal className={s.copy} delay={0.08}>
          <h2 id="who-we-are-title" className={s.title}>
            Charlotte&apos;s first female, Black-owned mobile roller rink
          </h2>
          <p className={s.lede}>
            Screamin&apos; Wheels &amp; Blades brings a real roller rink to your event: the floor,
            the fencing, the skates and a friendly crew to run it. There&apos;s room for{" "}
            <strong>up to 60 skaters at a time</strong>, so everybody gets a turn.
          </p>
          <p className={s.text}>
            Our owner, Carmen Scott, spent her teenage weekends at the roller rink. Years later she
            went looking for one in Charlotte and found there were none left. So she built a rink
            that comes to you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
