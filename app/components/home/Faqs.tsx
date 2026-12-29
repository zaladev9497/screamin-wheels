import Link from "next/link";
import FaqItem from "@/app/components/FaqItem";
import s from "./Faqs.module.css";

const EMAIL = "swb7@screaminwheelsblades.com";

export default function Faqs() {
  return (
    <section className={s.section} aria-labelledby="faqs-title">
      <div className={s.inner}>
        <h2 id="faqs-title" className={s.title}>
          Frequently Asked Questions
        </h2>

        <div className={s.list}>
          <FaqItem question="How many people can the rink hold?" defaultOpen>
            <p>
              We have two floor sizes. The 30&nbsp;×&nbsp;50&nbsp;ft floor fits about 30 skaters at a time, and
              the 40&nbsp;×&nbsp;60&nbsp;ft floor fits about 60. Tell us how many guests you&rsquo;re expecting and
              we&rsquo;ll help you pick the right one.
            </p>
          </FaqItem>

          <FaqItem question="Where can you set up the rink?">
            <p>
              Anywhere flat and level. Parking lots, gym floors and smooth concrete all work. Send
              us a few photos or the address and we&rsquo;ll confirm your spot before you book.
            </p>
          </FaqItem>

          <FaqItem question="Do you work with companies and organizations?">
            <p>
              That&rsquo;s most of what we do. Employee appreciation days, family days, parks and
              recreation events, campus events and festivals. The bigger the crowd, the better.
            </p>
          </FaqItem>

          <FaqItem question="Do you do private parties?">
            <p>
              Yes. As long as there&rsquo;s a flat surface for the floor, we&rsquo;ll be there. If you
              already have a smooth place to skate, our Pop-Up Skate Experience brings the skates
              and our crew without the rink floor.
            </p>
          </FaqItem>

          <FaqItem question="Do you travel outside Charlotte?">
            <p>
              Yes. We&rsquo;re based in Charlotte and travel up to about three hours away, including
              Raleigh, Greensboro, Winston-Salem, Columbia and Greenville. Travel fees apply for
              events outside Charlotte.
            </p>
          </FaqItem>

          <FaqItem question="Can guests bring their own skates?">
            <p>
              Of course. We also bring youth and adult rental skates, and our crew runs the skate
              booth for the whole event.
            </p>
          </FaqItem>

          <FaqItem question="What happens if it rains?">
            {/* Plain-language summary. It must agree with the Rain Clause on /packages. */}
            <p>
              If rain is in the forecast and you postpone before we start setting up, we&rsquo;ll
              agree on a new date together at no extra cost. Once the rink is set up, there are no
              refunds for rain, and moving the date after setup means paying for setup and crew
              for both days. If the weather turns unsafe, like lightning, high winds or extreme
              heat or cold, we may pause or stop skating.{" "}
              <Link href="/packages#rain-title">Read our full rain policy</Link>.
            </p>
          </FaqItem>

          <FaqItem question="How far ahead should we book?">
            <p>
              The earlier the better. Spring and fall fill up first. Send us a proposal request and
              Carmen will set up a call with you to lock in your date.
            </p>
          </FaqItem>
        </div>

        <div className={s.contact}>
          <p className={s.contactText}>Still have a question?</p>
          <a className={`btn btn--ghost ${s.contactBtn}`} href={`mailto:${EMAIL}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={s.mailIcon}>
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M3.8 6.5l8.2 6.2 8.2-6.2" />
            </svg>
            Email Carmen
          </a>
        </div>
      </div>
    </section>
  );
}
