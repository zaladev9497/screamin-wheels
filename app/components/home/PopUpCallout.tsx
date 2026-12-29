import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./PopUpCallout.module.css";

/* The Pop-Up Skate Experience gets its own bold yellow section, so smaller
   events know there is something made for them too. The photo runs off the
   left edge of the screen; the words sit on the yellow. */
export default function PopUpCallout() {
  return (
    <section className={s.section} aria-labelledby="popup-callout-title">
      <div className={s.media}>
        <Image
          src="/img/skate-detail-02.jpg"
          alt="Rows of colorful rental roller skates in every size, ready at the skate booth."
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          className={s.img}
        />
      </div>

      <div className={s.copyWrap}>
        <Reveal className={s.copy}>
          <h2 id="popup-callout-title" className={s.title}>
            Smaller crowd? The Pop-Up Skate Experience covers the rest.
          </h2>
          <p className={s.text}>
            We bring the skate rental booth, skates in every size and two friendly attendants, and
            set up on your own smooth surface. It&apos;s a great fit for schools, churches, birthday
            parties and neighborhood events.
          </p>
          <Link href="/popup" className="btn btn--primary">
            See the Pop-Up Skate Experience
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
