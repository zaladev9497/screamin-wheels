import Image from "next/image";
import { Counter, Parallax, Reveal, Stagger } from "@/app/components/motion";
// Note: <Stagger.Item> is not reachable from a server component (statics on a
// client-reference proxy come back undefined), so the sequence uses the
// <Reveal> children the Stagger contract also accepts.
import s from "./WhoWeAre.module.css";

const FIGURES = [
  { to: 1, suffix: "st", label: "Female, Black-owned mobile roller rink in Charlotte" },
  { to: 60, label: "Skaters on the floor at the same time" },
  { to: 3, suffix: "hr", label: "Drive radius we serve, Charlotte outward" },
  { to: 6, suffix: "yr", label: "Longest-running client, still booking" },
];

export default function WhoWeAre() {
  return (
    <section className={s.section} aria-labelledby="who-we-are-title">
      <div className={s.inner}>
        <div className={s.labelCol}>
          <Reveal y={10}>
            <p className={s.label} id="who-we-are-title">
              <span>01</span> / Who we are
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className={s.statement}>
              We&apos;re <s>not a rental company</s>. We&apos;re an{" "}
              <em>event experience provider</em>. We haul it in, build the floor, lace up your
              guests and run the session — <em>you don&apos;t touch a thing</em>. Then your people
              spend the next week talking about it.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className={s.claim}>
              <p className={s.claimText}>Charlotte&apos;s first female, Black-owned mobile rink</p>
              <p className={s.claimMeta}>
                Still the only one around here that brings the whole thing — flooring, fencing,
                skates and crew — and leaves your lot the way we found it.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Stagger className={s.figures} gap={0.09}>
        {FIGURES.map((f) => (
          <Reveal key={f.label}>
            <div className={s.figure}>
              <Counter to={f.to} suffix={f.suffix} className={s.figureNum} />
              <span className={s.figureLabel}>{f.label}</span>
            </div>
          </Reveal>
        ))}
      </Stagger>

      <div className={s.band}>
        <Parallax speed={0.14} className={s.bandInner}>
          <Image
            src="/img/crowd-01.jpg"
            alt="Guests laughing together at an outdoor skating event."
            fill
            sizes="100vw"
            className={s.bandImg}
          />
        </Parallax>
        <div className={s.bandScrim} aria-hidden="true" />
        <p className={s.bandCaption}>Give people something to do, and they stay</p>
      </div>
    </section>
  );
}
