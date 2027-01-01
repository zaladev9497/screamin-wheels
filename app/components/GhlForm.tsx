"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import styles from "./GhlForm.module.css";

/* -----------------------------------------------------------------------------
   Embedded GoHighLevel form.

   Required by the client design doc, which asks for an embedded GHL form on
   both the Corporate and Pop-Up request pages.

   The attributes below are copied verbatim from the snippet GHL's own
   "Integrate -> Embed Code" dialog produced for this account. Do not tidy
   them: form_embed.js reads them off the element, and several that look
   redundant (the empty data-*-value pairs) are read unconditionally.

   To re-check them: GHL -> Sites -> Forms -> open the form -> Integrate.

   Three things this component cannot do, by design:

   1. STYLING. The form renders inside an iframe on GHL's own origin, so none
      of this site's CSS reaches it. Fonts, colors, field and button styling
      are set in GHL's form builder. We control only the card around it -
      width, spacing, the heading above it, and the surface it sits on. That
      surface is --ghl-surface in GhlForm.module.css and must equal the form's
      own background in the builder, or a seam shows. See the note there.

   2. HEIGHT. form_embed.js measures the form and resizes the iframe over
      postMessage. `height` below is GHL's own measurement, used as a
      min-height so the page does not jump before the script runs. If the
      script fails to load, the form scrolls inside that box rather than
      being clipped.

   3. THE REDIRECT. Any post-submit redirect is configured in GHL and must
      target the PARENT window, not the iframe - otherwise the destination
      opens inside this box at form width. Verify on a real submission.

   After a submit that shows GHL's on-page message instead of redirecting
   (the under-$2,500 path), the iframe keeps the full form height and GHL
   centres the message in it, so a visitor who just clicked the button at
   the bottom sees an empty white box. GHL posts ["set-sticky-contacts", ...]
   to this page at the moment of submit (checked on a real submission,
   2027-01-01), so we use that to bring the middle of the box - where the
   message is - into view.

   One known failure mode: data-cookie-consent="true" with provider "auto"
   makes the embed look for a consent manager on this page. There isn't one.
   If the form renders blank on the live site, turn "Respect host site cookie
   consent" off in GHL's Integrate dialog and re-copy the snippet.
   -------------------------------------------------------------------------- */

const GHL_FORM_ORIGIN = "https://api.leadconnectorhq.com/widget/form";
const GHL_EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

type GhlFormProps = {
  /** The form's id in GHL. Each page embeds its own form; the form itself is
   *  what tells GHL which lead type this is, so there is no hidden field. */
  formId: string;
  /** Must match the form's name in GHL exactly - form_embed.js reports it. */
  formName: string;
  /** Height GHL measured for this form, in px. Reserved before the resize. */
  height: number;
  /** Visible heading at the top of the card. Rendered as an h2. */
  heading?: string;
  /** id for the heading, so the section can point aria-labelledby at it. */
  headingId?: string;
  /** One plain sentence under the heading. */
  intro?: string;
  /** No card: the form sits straight on the section's own background. Use it
   *  only for a form whose background in GHL is transparent (the footer
   *  newsletter form). */
  plain?: boolean;
  /** What a visitor without JavaScript reads instead of the form. */
  noScriptText?: string;
};

export default function GhlForm({
  formId,
  formName,
  height,
  heading,
  headingId,
  intro,
  plain = false,
  noScriptText = "This request form needs JavaScript to load.",
}: GhlFormProps) {
  const frameId = `inline-${formId}`;
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const frame = frameRef.current;
      if (!frame || e.source !== frame.contentWindow) return;
      if (!Array.isArray(e.data) || e.data[0] !== "set-sticky-contacts") return;

      // Give GHL a moment to swap the form for its message.
      window.setTimeout(() => {
        const box = frame.getBoundingClientRect();
        const middle = box.top + box.height / 2;
        if (middle > 0 && middle < window.innerHeight) return;
        window.scrollTo({
          top: window.scrollY + middle - window.innerHeight / 2,
          behavior: "auto",
        });
      }, 400);
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={plain ? styles.plain : styles.wrap}>
      {heading ? (
        <div className={styles.head}>
          <h2 id={headingId} className={styles.heading}>
            {heading}
          </h2>
          {intro ? <p className={styles.intro}>{intro}</p> : null}
        </div>
      ) : null}

      <iframe
        src={`${GHL_FORM_ORIGIN}/${formId}`}
        ref={frameRef}
        id={frameId}
        title={formName}
        className={styles.frame}
        style={{ minHeight: height }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={formName}
        data-height={height}
        data-layout-iframe-id={frameId}
        data-form-id={formId}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
      />

      {/* Next dedupes by src, so rendering this on both pages loads it once. */}
      <Script src={GHL_EMBED_SCRIPT} strategy="afterInteractive" />

      <noscript>
        <p className={styles.fallback}>
          {noScriptText} Email us at{" "}
          <a href="mailto:swb7@screaminwheelsblades.com">
            swb7@screaminwheelsblades.com
          </a>{" "}
          or call <a href="tel:+17049075359">(704) 907-5359</a> and we&apos;ll
          take your details that way.
        </p>
      </noscript>
    </div>
  );
}
