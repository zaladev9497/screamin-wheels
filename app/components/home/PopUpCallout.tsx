import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./PopUpCallout.module.css";

/* The Pop-Up Skate Experience gets its own bold yellow section, so smaller
   events know there is something made for them too. */
export default function PopUpCallout() {
  return (
    <section className={s.section} aria-labelledby="popup-callout-title">
      <div className={s.inner}>
        <Reveal className={s.media} y={0}>
          <Image
            src="/img/wheels.jpg"
            alt="Rental roller skates lined up on the shelf at the Screamin' Wheels & Blades skate booth."
            width={600}
            height={600}
            sizes="(max-width: 899px) 92vw, 520px"
            className={s.img}
          />
        </Reveal>

        <Reveal className={s.copy}>
          <h2 id="popup-callout-title" className={s.title}>
            Smaller crowd? The Pop-Up Skate Experience covers the rest.
          </h2>
          <p className={s.text}>
            We bring the skate rental booth, skates in every size and two friendly attendants, and
            set up on your own smooth surface. It&apos;s a great fit for schools, churches, birthday
            parties and neighborhood events.
          </p>
          <Link href="/popup" className={`btn btn--primary ${s.btn}`}>
            See the Pop-Up Skate Experience
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
