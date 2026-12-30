import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/app/components/motion";
import s from "./ClosingCta.module.css";

/* The last ask on the home page: Carmen's own "Ready to rent the rink?"
   lettering, her line from her current site, and one button. The button goes
   straight to the proposal form on the Corporate page (the experience we lead
   with), so the visitor lands on a form, not another page to read. */
export default function ClosingCta() {
  return (
    <section className={s.section} aria-labelledby="closing-title">
      <Reveal className={s.inner} y={16}>
        <h2 id="closing-title" className={s.title}>
          <Image
            src="/img/ready-to-rent-white.png"
            alt="Ready to rent the rink?"
            width={1528}
            height={105}
            sizes="(max-width: 767px) 90vw, 820px"
            className={s.titleArt}
          />
        </h2>
        <p className={s.text}>We&rsquo;ll bring the fun to you.</p>
        <Link href="/corporate#proposal" className={`btn btn--light ${s.btn}`}>
          Tell Us About Your Event
        </Link>
      </Reveal>
    </section>
  );
}
