/* =============================================================================
   BRAND ACTIVATIONS / COMMERCIAL SPOT — BUILT BUT HIDDEN.

   The client brief asks for a brand-activations section plus a slot for a
   future commercial video, and says the photos and video are coming from
   Carmen later: "The section stays hidden until then." So this component
   renders nothing at all — no empty band, no placeholder, no layout shift.

   The light-theme layout is finished and waiting in
   BrandActivations.module.css (.section / .inner / .title / .player / .grid /
   .card). One centered heading, the film, then a row of photos — no labels or
   captions. TO SWITCH IT ON when the assets land:

     1. Put the film in /public/video/ and its poster in /public/img/.
     2. Uncomment the imports and the block below, fill in VIDEO_SRC,
        POSTER_SRC and the ACTIVATIONS entries (write real alt text for each
        photo), and delete `return null`.
     3. Nothing else moves: <BrandActivations /> is already mounted in
        app/page.tsx at the end of the home page.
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
  // const ACTIVATIONS: { img: string; alt: string }[] = [];
  //
  // return (
  //   <section className={s.section} aria-labelledby="activations-title">
  //     <div className={s.inner}>
  //       <h2 id="activations-title" className={s.title}>Skating for brands</h2>
  //       <Reveal y={16}>
  //         <figure className={s.player}>
  //           <video src={VIDEO_SRC} poster={POSTER_SRC} controls playsInline preload="none" />
  //         </figure>
  //       </Reveal>
  //       <ul className={s.grid}>
  //         {ACTIVATIONS.map((a, i) => (
  //           <Reveal as="li" key={a.img} className={s.card} delay={i * 0.06} y={16}>
  //             <Image src={a.img} alt={a.alt} fill sizes="(max-width: 899px) 92vw, 30vw" />
  //           </Reveal>
  //         ))}
  //       </ul>
  //     </div>
  //   </section>
  // );
}
