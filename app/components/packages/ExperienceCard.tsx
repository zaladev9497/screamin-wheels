import Image from "next/image";
import Link from "next/link";
import s from "./ExperienceCard.module.css";

export type Experience = {
  /** Used for the heading id, so the card is labelled by its own name. */
  id: string;
  name: string;
  price: string;
  forWho: string;
  included: readonly string[];
  /** One plain line under the list: floor sizes, or what the host provides. */
  note: string;
  href: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** object-position for the crop. */
    focus?: string;
  };
};

function Check() {
  return (
    <span className={s.check} aria-hidden="true">
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d="M2.5 7.4l2.9 2.9 6.1-6.6" />
      </svg>
    </span>
  );
}

export default function ExperienceCard({
  experience: e,
  preload = false,
}: {
  experience: Experience;
  preload?: boolean;
}) {
  const nameId = `${e.id}-name`;

  return (
    <article className={s.card} aria-labelledby={nameId}>
      <div className={s.media}>
        <Image
          src={e.image.src}
          alt={e.image.alt}
          width={e.image.width}
          height={e.image.height}
          sizes="(max-width: 899px) 92vw, 600px"
          className={s.img}
          style={e.image.focus ? { objectPosition: e.image.focus } : undefined}
          preload={preload}
        />
      </div>

      <h2 id={nameId} className={s.name}>
        {e.name}
      </h2>

      <p className={s.price}>
        Starting at <strong className={s.priceFig}>{e.price}</strong>
      </p>

      <p className={s.forWho}>{e.forWho}</p>

      <h3 className={s.listTitle}>What&apos;s included</h3>

      <div className={s.details}>
        <ul className={s.list}>
          {e.included.map((item) => (
            <li key={item} className={s.item}>
              <Check />
              {item}
            </li>
          ))}
        </ul>
        <p className={s.note}>{e.note}</p>
      </div>

      <div className={s.action}>
        <Link href={e.href} className={`btn btn--primary ${s.btn}`}>
          Request an Event Proposal
          <span className="sr-only"> for the {e.name}</span>
        </Link>
      </div>
    </article>
  );
}
