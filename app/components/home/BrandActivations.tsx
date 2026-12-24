/* =============================================================================
   BRAND ACTIVATIONS / COMMERCIAL SPOT — BUILT BUT HIDDEN.

   The client brief asks for a brand-activations section plus a slot for a
   future AI commercial video, and says the photos and video are coming from
   Carmen later: "The section stays hidden until then." So this component
   renders nothing at all — no empty band, no placeholder, no layout shift.

   The layout and styles are finished and waiting in BrandActivations.module.css
   (.section / .head / .eyebrowRow / .title / .player / .grid / .card /
   .caption). TO SWITCH IT ON when the assets land:

     1. Put the film in /public/video/ and its poster in /public/img/.
     2. Uncomment the imports and the block below, fill in VIDEO_SRC,
        POSTER_SRC and the ACTIVATIONS entries, and delete `return null`.
     3. Nothing else moves: <BrandActivations /> is already mounted in
        app/page.tsx after the FAQs, where the brief puts it.
   ========================================================================== */

// import Image from "next/image";
// import { Reveal } from "@/app/components/motion";
// import s from "./BrandActivations.module.css";

export default function BrandActivations() {
  return null;

  // --- finished markup, waiting on assets ---------------------------------
  //
  // const VIDEO_SRC = "/video/swb-spot.mp4";
  // const POSTER_SRC = "/img/video-thumb.jpg";
  // const ACTIVATIONS: { brand: string; event: string; year: string; img: string }[] = [];
  //
  // return (
  //   <section className={s.section} aria-labelledby="activations-title">
  //     <div className={s.head}>
  //       <p className={s.eyebrowRow}><span>07</span> / Brand activations</p>
  //       <h2 id="activations-title" className={s.title}>Built for brands</h2>
  //     </div>
  //     <figure className={s.player}>
  //       <video src={VIDEO_SRC} poster={POSTER_SRC} controls playsInline preload="none" />
  //     </figure>
  //     <ul className={s.grid}>
  //       {ACTIVATIONS.map((a) => (
  //         <li key={a.brand} className={s.card}>
  //           <Reveal>
  //             <Image src={a.img} alt="" fill sizes="(max-width: 899px) 92vw, 30vw" />
  //             <p className={s.caption}>{a.brand} · {a.event} · {a.year}</p>
  //           </Reveal>
  //         </li>
  //       ))}
  //     </ul>
  //   </section>
  // );
}
