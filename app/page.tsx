import type { Metadata } from "next";
import Hero from "./components/home/Hero";
import WhoWeAre from "./components/home/WhoWeAre";
import WhoWeServe from "./components/home/WhoWeServe";
import WhatWeBring from "./components/home/WhatWeBring";
import Owner from "./components/home/Owner";
import Reviews from "./components/home/Reviews";
import Faqs from "./components/home/Faqs";
import ClosingCta from "./components/home/ClosingCta";
import BrandActivations from "./components/home/BrandActivations";

export const metadata: Metadata = {
  // The root layout's title template skips a page in its own segment, so the
  // home page names the brand itself.
  title: "Premium Mobile Skating Experience — Screamin' Wheels & Blades",
  description:
    "Charlotte's first female, Black-owned mobile roller rink. We bring the floor, the fencing, the skates and the crew to corporate, parks & rec, university, HOA and festival events. Corporate & Community from $6,900; Pop-Up Skate from $2,500.",
  alternates: { canonical: "/" },
};

export default function Home() {
  // Section order is fixed by the client brief: hero, who we are, who we
  // serve, what we bring, the owner, reviews, FAQs, then the brand-activations
  // slot (which renders nothing until Carmen's photos and film arrive).
  // <main id="main"> comes from app/layout.tsx, so this page is a fragment.
  return (
    <>
      <Hero />
      <WhoWeAre />
      <WhoWeServe />
      <WhatWeBring />
      <Owner />
      <Reviews />
      <Faqs />
      <ClosingCta />
      <BrandActivations />
    </>
  );
}
