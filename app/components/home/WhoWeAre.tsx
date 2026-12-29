import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import s from "./WhoWeAre.module.css";

/* Who we are: the one claim that matters, said big, then a short, warm
   introduction. Carmen's full story lives in the Owner section further down. */
export default function WhoWeAre() {
  return (
    <section className={s.section} aria-labelledby="who-we-are-title">
      <div className={s.inner}>
        <Reveal y={0}>
          <Image
            src="/img/wheel.png"
            alt=""
            width={568}
            height={369}
            sizes="160px"
            className={s.wheel}
          />
        </Reveal>

        <Reveal>
          <h2 id="who-we-are-title" className={s.title}>
            Charlotte&apos;s first female, Black-owned mobile roller rink
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={s.copy}>
            <p className={s.lede}>
              Screamin&apos; Wheels &amp; Blades brings a real roller rink to your event: the floor,
              the fencing, the skates and a friendly crew to run it. There&apos;s room for{" "}
              <strong>up to 60 skaters at a time</strong>, so everybody gets a turn.
            </p>
            <p className={s.text}>
              Our owner, Carmen Scott, spent her teenage weekends at the roller rink. Years later
              she went looking for one in Charlotte and found there were none left. So she built a
              rink that comes to you.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
