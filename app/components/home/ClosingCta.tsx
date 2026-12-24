import Image from "next/image";
import Link from "next/link";
import { Magnetic, Reveal } from "@/app/components/motion";
import s from "./ClosingCta.module.css";

export default function ClosingCta() {
  return (
    <section className={s.section} aria-labelledby="closing-title">
      <div className={s.wash} aria-hidden="true">
        <Image src="/img/texture-01.jpg" alt="" fill sizes="100vw" />
      </div>

      <div className={s.inner}>
        <Reveal y={10}>
          <p className={s.eyebrowRow}>Next step</p>
        </Reveal>
        <Reveal>
          <h2 id="closing-title" className={s.title}>
            Tell us about your event
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className={s.text}>
            Send us the date, the headcount and the surface you have. Carmen will get on a call with
            you and build the proposal around it — no template quotes.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className={s.actions}>
            <Magnetic strength={0.4}>
              <Link href="/corporate" className="btn btn--primary">
                Request an Event Proposal
              </Link>
            </Magnetic>
            <Link href="/popup" className={s.alt}>
              Or request the pop-up <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={s.meta}>
            <span>
              Corporate &amp; Community <b>from $6,900</b>
            </span>
            <span>
              Pop-Up <b>from $2,500</b>
            </span>
            <span>Charlotte + 3-hour radius</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
