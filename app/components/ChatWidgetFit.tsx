"use client";

import { useEffect } from "react";

/*
 * Fits GHL's chat bubble to this site.
 *
 * The widget draws itself inside a shadow root and pins its bubble with an
 * inline `right: 20px; bottom: 20px`, so page CSS can't reach it. This adds
 * a small stylesheet to that shadow root instead:
 *
 * - On phones the 58px bubble shrinks to 48px and moves closer to the corner,
 *   so it stops covering the menu and form buttons. Its pop-up greeting is
 *   hidden there too; the bubble still opens the chat.
 * - Where Wix shows its "Built on Wix Headless" badge in the same corner, the
 *   bubble sits just above the badge instead of on top of it.
 *
 * Hiding the bubble while the mobile menu is open lives in globals.css.
 * Class names come from GHL's widget (checked 2027-01-01); if GHL renames
 * them, the bubble simply goes back to its default size.
 */

const STYLE_ID = "swb-chat-fit";

/* .lc_text-widget holds the open chat window and .lc_text-widget--bubble the
   round button; both get the same lift so the window stays above the button. */
const CSS = `
:host {
  --chat-widget-height: min(83vh, calc(100vh - 110px - var(--swb-chat-lift, 0px))) !important;
}
.lc_text-widget,
.lc_text-widget--bubble {
  bottom: calc(20px + var(--swb-chat-lift, 0px)) !important;
}
@media (max-width: 767px) {
  :host {
    --chat-widget-height: min(83vh, calc(100vh - 90px - var(--swb-chat-lift, 0px))) !important;
  }
  .lc_text-widget {
    right: 14px !important;
    bottom: calc(14px + var(--swb-chat-lift, 0px)) !important;
    padding-bottom: 58px !important;
  }
  .lc_text-widget--bubble {
    width: 48px !important;
    height: 48px !important;
    right: 14px !important;
    bottom: calc(14px + var(--swb-chat-lift, 0px)) !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  }
  .lc_text-widget--bubble .icon {
    line-height: 48px !important;
    font-size: 24px !important;
  }
  .lc_text-widget--bubble svg {
    width: 21px !important;
    height: 21px !important;
  }
  .lc_text-widget--prompt {
    display: none !important;
  }
}
`;

/* Gap between the Wix badge and the bubble. */
const BADGE_GAP = 8;

export default function ChatWidgetFit() {
  useEffect(() => {
    function fit() {
      const host = document.querySelector<HTMLElement>("chat-widget");
      const root = host?.shadowRoot;
      if (!host || !root) return false;

      if (!root.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS;
        root.appendChild(style);
      }

      // Lift the bubble above Wix's badge when the badge is in the right-hand
      // corner. The bubble's own bottom margin is added back by the CSS.
      let lift = 0;
      const badge = document.getElementById("wixheadless-banner-container");
      if (badge) {
        const box = badge.getBoundingClientRect();
        const inCorner = box.height > 0 && box.right > window.innerWidth - 100;
        if (inCorner) {
          const margin = window.innerWidth <= 767 ? 14 : 20;
          lift = Math.max(0, window.innerHeight - box.top + BADGE_GAP - margin);
        }
      }
      host.style.setProperty("--swb-chat-lift", `${Math.round(lift)}px`);
      return true;
    }

    // Visitors can close the Wix badge (it is then removed from the page), so
    // watch the badge, its container and the body's direct children, and
    // drop the bubble back down when it goes.
    const watcher = new MutationObserver(() => fit());
    let watched: Element | null = null;
    function watchBadge() {
      const badge = document.getElementById("wixheadless-banner-container");
      if (!badge || badge === watched) return;
      watched = badge;
      watcher.disconnect();
      watcher.observe(document.body, { childList: true });
      if (badge.parentElement) watcher.observe(badge.parentElement, { childList: true });
      watcher.observe(badge, { attributes: true });
    }

    // The widget and the Wix badge both load late, so keep checking for a
    // while, and again whenever the page is resized.
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      const ready = fit();
      watchBadge();
      if ((ready && tries >= 10) || tries >= 60) window.clearInterval(timer);
    }, 1000);
    window.addEventListener("resize", fit);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", fit);
      watcher.disconnect();
    };
  }, []);

  return null;
}
