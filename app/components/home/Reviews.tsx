import Image from "next/image";
import { Reveal } from "@/app/components/motion";
import s from "./Reviews.module.css";

function Star() {
  return (
    <svg className={s.star} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 1.6l3.09 6.9 7.41.72-5.6 5.02 1.63 7.36L12 17.86l-6.53 3.74 1.63-7.36L1.5 9.22l7.41-.72L12 1.6z" />
    </svg>
  );
}

function Stars({ label }: { label: string }) {
  return (
    <div className={s.stars} role="img" aria-label={label}>
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
    </div>
  );
}

const SLOTS = [
  { index: "Review 02", text: "Reserved. Carmen is collecting this one now." },
  { index: "Review 03", text: "Reserved for a 2027 client." },
];

export default function Reviews() {
  return (
    <section className={s.section} aria-labelledby="reviews-title">
      <div className={s.head}>
        <p className={s.eyebrowRow} id="reviews-title">
          <span>05</span> / Reviews
        </p>
        <p className={s.headMeta}>Six years with the same client</p>
      </div>

      <div className={s.main}>
        <span className={s.mark} aria-hidden="true">
          &ldquo;
        </span>

        <div className={s.quoteCol}>
          <Reveal y={10}>
            <Stars label="Rated 5 out of 5 stars" />
          </Reveal>

          <Reveal delay={0.08}>
            <blockquote className={s.quote}>
              <p>
                It&apos;s always a pleasure working with Screamin&apos; Wheels &amp; Blades. Over
                six years of partnering with Applesauce Group, I&apos;ve come to appreciate how much
                care Carmen and her team bring to every interaction.
              </p>
              <p>
                They communicate clearly, follow through, and take the time to understand what
                we&apos;re trying to create and who we&apos;re creating it for. On event day, when
                everybody&apos;s being pulled in different directions, Carmen and her team stay
                patient, flexible, and genuinely kind. They bring that same warmth to our staff, our
                volunteers, and the families who come out to enjoy themselves.
              </p>
              <p>
                When we call Screamin&apos; Wheels &amp; Blades, I know we&apos;ll be in good hands,
                and I know we&apos;ll enjoy working together.
                <span className={s.lastLine}>That&apos;s why we keep calling.</span>
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.14}>
            <address className={s.attribution}>
              <span className={s.attrName}>Winston Robinson</span>
              <span className={s.attrRole}>
                Founder &amp; Executive Director, Applesauce Group
              </span>
              <span className={s.attrTenure}>A client for six years</span>
            </address>
          </Reveal>
        </div>

        <div className={s.side}>
          <Reveal y={20}>
            <div className={s.sideMedia}>
              <Image
                src="/img/crowd-02.jpg"
                alt="Guests celebrating together at one of Carmen's events."
                fill
                sizes="(max-width: 959px) 92vw, 34vw"
              />
            </div>
          </Reveal>

          {SLOTS.map((slot, i) => (
            <Reveal key={slot.index} delay={0.08 + i * 0.07}>
              <div className={s.slot}>
                <span className={s.slotIndex}>{slot.index}</span>
                <div className={s.slotStars} aria-hidden="true">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </div>
                <p className={s.slotText}>{slot.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
