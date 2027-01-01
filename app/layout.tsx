import type { Metadata, Viewport } from "next";
import "./globals.css";
import styles from "./layout.module.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatWidgetFit from "./components/ChatWidgetFit";
import Script from "next/script";
import { SmoothScroll } from "@/app/components/motion";

/* GHL chat widget, from GHL → Sites → Chat Widget → Get Code. The bot that
   answers it is set up in GHL → AI Agents → Conversation AI. */
const GHL_CHAT_WIDGET_ID = "6b352267555108f259e978c6";

const SITE_URL = "https://screaminwheelsblades.com";
const SITE_NAME = "Screamin' Wheels & Blades";
const DESCRIPTION =
  "Charlotte's first female, Black-owned mobile roller rink. We bring the floor, the fencing, the skates and the crew to corporate, campus and community events across the Carolinas. Corporate & Community Skating Experiences and Pop-Up Skate Experiences for Charlotte and beyond.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Screamin' Wheels & Blades — Mobile Roller Rink Events in Charlotte, NC",
    template: "%s — Screamin' Wheels & Blades",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Screamin' Wheels and Blades LLC" }],
  creator: "Screamin' Wheels and Blades LLC",
  publisher: "Screamin' Wheels and Blades LLC",
  keywords: [
    "mobile roller rink",
    "Charlotte NC events",
    "corporate event entertainment Charlotte",
    "pop-up skate experience",
    "community event roller skating",
    "Black-owned event company Charlotte",
    "roller rink rental Carolinas",
  ],
  category: "Events",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title:
      "Screamin' Wheels & Blades — Mobile Roller Rink Events in Charlotte, NC",
    description: DESCRIPTION,
    images: [
      {
        url: "/img/hero.jpg",
        width: 960,
        height: 1200,
        alt: "An aerial view of the Screamin' Wheels & Blades mobile roller rink mid-event.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Screamin' Wheels & Blades — Mobile Roller Rink, Charlotte NC",
    description:
      "We bring the rink. You bring the people. Premium mobile roller skating experiences for corporate, campus and community events across the Carolinas.",
    images: ["/img/hero.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/img/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#EA5823",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ backgroundColor: "#FFFFFF", colorScheme: "light" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@600;700;800;900&family=Figtree:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main" className={styles.skip}>
          Skip to content
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="main" className={styles.main}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id={GHL_CHAT_WIDGET_ID}
          strategy="lazyOnload"
        />
        <ChatWidgetFit />
      </body>
    </html>
  );
}
