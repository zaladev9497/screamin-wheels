import { Reveal } from "@/app/components/motion";
import s from "./Reviews.module.css";

type Review = {
  quote: string;
  name: string;
  /** The reviewer's title at their business, shown before the business name. */
  role?: string;
  business: string;
  location?: string;
};

/* Real client reviews only. Every card renders in exactly the same format:
   stars, the review, the reviewer, their title and business, their location.
   Winston's review is the full text from the design doc.

   TODO: Carmen's pending review — add the second real review here when she
   sends it (quote, name, business, location).
   TODO: Carmen's pending review — add the third real review here when she
   sends it (quote, name, business, location).
   TODO: confirm Applesauce Group's city with Carmen and add it as `location`. */
const REVIEWS: Review[] = [
  {
    quote:
      "It’s always a pleasure working with Screamin’ Wheels & Blades. Over six years of partnering with Applesauce Group, I’ve come to appreciate how much care Carmen and her team bring to every interaction. They communicate clearly, follow through, and take the time to understand what we’re trying to create and who we’re creating it for. On event day, when everybody’s being pulled in different directions, Carmen and her team stay patient, flexible, and genuinely kind. They bring that same warmth to our staff, our volunteers, and the families who come out to enjoy themselves. When we call Screamin’ Wheels & Blades, I know we’ll be in good hands, and I know we’ll enjoy working together. That’s why we keep calling.",
    name: "Winston Robinson",
    role: "Founder & Executive Director",
    business: "Applesauce Group",
  },
];

function Stars() {
  return (
    <div className={s.stars} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className={s.star} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 1.6l3.09 6.9 7.41.72-5.6 5.02 1.63 7.36L12 17.86l-6.53 3.74 1.63-7.36L1.5 9.22l7.41-.72L12 1.6z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className={s.section} aria-labelledby="reviews-title">
      <div className={s.inner}>
        <h2 id="reviews-title" className={s.title}>
          What Our Clients Say
        </h2>

        <ul className={s.grid} data-count={REVIEWS.length}>
          {REVIEWS.map((r, i) => (
            <Reveal as="li" key={r.name} className={s.item} delay={i * 0.08} y={16}>
              <figure className={s.card}>
                <Stars />
                <blockquote className={s.quote}>
                  <p>&ldquo;{r.quote}&rdquo;</p>
                </blockquote>
                <figcaption className={s.by}>
                  <span className={s.name}>{r.name}</span>
                  <span className={s.business}>
                    {r.role ? `${r.role}, ${r.business}` : r.business}
                  </span>
                  {r.location ? <span className={s.business}>{r.location}</span> : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
