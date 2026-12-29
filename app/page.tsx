import type { Metadata } from "next";
import Hero from "./components/home/Hero";
import Experiences from "./components/home/Experiences";
import WhoWeAre from "./components/home/WhoWeAre";
import WhoWeServe from "./components/home/WhoWeServe";
import PopUpCallout from "./components/home/PopUpCallout";
import WhatWeBring from "./components/home/WhatWeBring";
import Owner from "./components/home/Owner";
import Reviews from "./components/home/Reviews";
import Faqs from "./components/home/Faqs";
import ClosingCta from "./components/home/ClosingCta";
import BrandActivations from "./components/home/BrandActivations";

export const metadata: Metadata = {
  // The root layout's title template skips a page in its own segment, so the
  // home page names the brand itself.
  title: "Mobile Roller Rink Rentals in Charlotte, NC — Screamin' Wheels & Blades",
  description:
    "We bring the rink, you bring the people. Charlotte's first female, Black-owned mobile roller rink brings the floor, the fencing, the skates and a friendly crew to company events, parks & rec, campuses, schools and community celebrations.",
  alternates: { canonical: "/" },
};

export default function Home() {
  // Order follows Justin's Loom review: hero, the two experiences
  // (Corporate & Community first), then straight into the six features of
  // the experience (Loom 7:12-7:35: "these six here... pull these up" in
  // place of the off-center block that sat under the experiences), then who
  // we are, who we serve, the Pop-Up callout, the owner, reviews, FAQs and
  // the closing CTA.
  // <main id="main"> comes from app/layout.tsx, so this page is a fragment.
  return (
    <>
      <Hero />
      <Experiences />
      <WhatWeBring />
      <WhoWeAre />
      <WhoWeServe />
      <PopUpCallout />
      <Owner />
      <Reviews />
      <Faqs />
      <ClosingCta />
      <BrandActivations />
    </>
  );
}
